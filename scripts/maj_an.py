#!/usr/bin/env python3
"""Politique+ : mise à jour automatique depuis l'open data de l'Assemblée nationale.

Télécharge les jeux officiels (data.assemblee-nationale.fr, Licence Ouverte) :
  - Scrutins.json.zip  : tous les scrutins publics de la législature
  - AMO10 ...json.zip  : députés en exercice, mandats et organes (groupes)
  - Agenda.json.zip    : réunions et séances (ordre du jour)
et écrit live.js, chargé par index.html après data.js et datan.js :
  - les votes marquants récents absents de data.js (votes sur l'ensemble d'un texte,
    scrutins solennels, motions de censure), au même format que PP.scrutins ;
  - le vote individuel de chaque député actuel (aligné sur datan.js) pour l'hémicycle ;
  - l'ordre du jour de la séance publique des 7 prochains jours ;
  - « le vote de l'actu » : le dernier vote marquant, proposé au vote des visiteurs.

Aucune dépendance : Python 3.9+ standard. Usage :
  python3 scripts/maj_an.py                 # télécharge et écrit live.js
  python3 scripts/maj_an.py --local DIR     # utilise DIR/Scrutins.json.zip, DIR/AMO10.json.zip, DIR/Agenda.json.zip
Le fichier n'est réécrit que si les données ont changé (code de sortie 0 dans les deux cas).
"""
import argparse, datetime as dt, hashlib, io, json, os, re, sys, unicodedata, urllib.request, zipfile

LEG = os.environ.get("AN_LEGISLATURE", "17")
BASE = "https://data.assemblee-nationale.fr/static/openData/repository/" + LEG
URLS = {
    "Scrutins.json.zip": BASE + "/loi/scrutins/Scrutins.json.zip",
    "AMO10.json.zip": BASE + "/amo/deputes_actifs_mandats_actifs_organes/AMO10_deputes_actifs_mandats_actifs_organes.json.zip",
    "Agenda.json.zip": BASE + "/vp/reunions/Agenda.json.zip",
}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DAYS_BACK = int(os.environ.get("AN_DAYS_BACK", "120"))
MAX_VOTES = int(os.environ.get("AN_MAX_VOTES", "40"))
MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]

# Abréviations officielles des groupes (libelleAbrev) -> codes utilisés par l'app (data.js / Datan)
GROUP_CODES = [("RN", "RN"), ("EPR", "EPR"), ("ENS", "EPR"), ("LFI", "LFI"), ("SOC", "SOC"), ("DR", "DR"), ("LR", "DR"),
               ("ECO", "ECOS"), ("DEM", "DEM"), ("HOR", "HOR"), ("LIOT", "LIOT"), ("GDR", "GDR"), ("UDR", "UDR"), ("NI", "NI")]

THEMES = [  # premier motif trouvé dans le titre -> thème (mêmes libellés que data.js)
    ("Institutions", r"motion de censure|constitution|r[eè]glement de l'assembl|scrutin proportionnel|mode de scrutin|d[ée]claration du gouvernement"),
    ("Budget", r"loi de finances|programmation des finances|r[eè]glement du budget|approbation des comptes"),
    ("Santé", r"s[ée]curit[ée] sociale|sant[ée]|m[ée]dic|h[ôo]pital|soins|fin de vie|aide [àa] mourir|d[ée]serts? m[ée]dica"),
    ("Retraites", r"retraite"),
    ("Énergie", r"[ée]nergi|nucl[ée]aire|[ée]lectricit|carburant|hydrog[eè]ne|[ée]olien"),
    ("Écologie", r"environnement|climat|biodiversit|pesticide|agricult|eau |for[eê]t|[ée]colog|pollution|zones? [àa] faibles [ée]missions"),
    ("Immigration", r"immigration|[ée]tranger|asile|nationalit|droit du sol|r[ée]tention"),
    ("Sécurité", r"s[ée]curit[ée] int[ée]rieure|police|gendarm|narcotrafic|terror|p[ée]nal|prison|d[ée]linquan|justice des mineurs"),
    ("Travail", r"travail|emploi|ch[ôo]mage|salari|smic|apprenti|entreprise"),
    ("Logement", r"logement|loyer|locati|habitat|copropri"),
    ("Fiscalité", r"imp[ôo]t|taxe|fiscal|tva|patrimoine"),
    ("Pouvoir d'achat", r"pouvoir d'achat|prix|consommat|revalorisation"),
    ("École", r"[ée]cole|[ée]ducation|enseignement|[ée]l[eè]ves|universit"),
    ("Europe", r"europ[ée]en|union europ"),
    ("International", r"accord|convention|trait[ée]|ukraine|isra[eë]l|palestin|d[ée]fense|militaire|arm[ée]es"),
    ("Droits des femmes", r"femmes|violences conjugales|[ée]galit[ée] (femmes|professionnelle)|ivg|avortement"),
    ("Laïcité", r"la[iï]cit|religi|voile|s[ée]paratism"),
    ("Collectivités", r"collectivit|commune|maire|d[ée]partement|r[ée]gion|outre-mer|corse|nouvelle-cal[ée]donie|mayotte"),
]


def log(*a):
    print(*a, file=sys.stderr)


def fetch(name, local):
    if local:
        with open(os.path.join(local, name), "rb") as f:
            return zipfile.ZipFile(io.BytesIO(f.read()))
    url = URLS[name]
    log("Téléchargement", url)
    req = urllib.request.Request(url, headers={"User-Agent": "politique-plus-maj/1.0"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return zipfile.ZipFile(io.BytesIO(r.read()))


def lst(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def norm(t):
    t = unicodedata.normalize("NFD", t or "").encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z]", "", t)


def fr_date(d):
    return f"{'1er' if d.day == 1 else d.day} {MOIS[d.month - 1]} {d.year}"


def iter_json(zf, prefix=""):
    for n in zf.namelist():
        if n.endswith(".json") and prefix in n:
            try:
                yield n, json.loads(zf.read(n))
            except Exception as e:  # fichier corrompu : on l'ignore
                log("Ignoré", n, e)


def read_app_data():
    """Identifiants des scrutins déjà présents (data.js) et noms des députés (datan.js, dans l'ordre)."""
    ids = set()
    with open(os.path.join(ROOT, "data.js"), encoding="utf-8") as f:
        ids |= set(re.findall(r'\bid:\s*"v(\d+)"', f.read()))
    names = []
    p = os.path.join(ROOT, "datan.js")
    if os.path.exists(p):
        s = open(p, encoding="utf-8").read()
        j = s[s.index("window.PP.datan=") + 16:]
        dat = json.JSONDecoder().raw_decode(j)[0]
        names = [d[0] for d in dat["deps"]]
    return ids, names


def load_amo(zf):
    groups, actors = {}, {}
    for n, d in iter_json(zf):
        if "organe" in d:
            o = d["organe"]
            if o.get("codeType") == "GP":
                ab = norm(o.get("libelleAbrev") or o.get("libelleAbrege") or "").upper()
                code = next((c for k, c in GROUP_CODES if ab.startswith(k)), None)
                groups[o["uid"]] = code or ab
        elif "acteur" in d:
            a = d["acteur"]
            uid = a["uid"]["#text"] if isinstance(a.get("uid"), dict) else a.get("uid")
            idt = a.get("etatCivil", {}).get("ident", {})
            actors[uid] = f"{idt.get('prenom', '')} {idt.get('nom', '')}".strip()
    return groups, actors


def short_title(t):
    t = re.sub(r"\s+", " ", t or "").strip().rstrip(".")
    t = re.sub(r"^l'ensemble (du |de la |de l'|des )", "", t, flags=re.I)
    t = re.sub(r"^la motion de censure d[ée]pos[ée]e en application de l'article 49,? alin[ée]a 3,? de la Constitution", "Motion de censure (49.3)", t, flags=re.I)
    t = re.sub(r"^la motion de censure d[ée]pos[ée]e en application de l'article 49,? alin[ée]a 2,? de la Constitution", "Motion de censure (49.2)", t, flags=re.I)
    t = t[:1].upper() + t[1:]
    return t if len(t) <= 150 else t[:147].rsplit(" ", 1)[0] + "…"


def theme_of(t):
    low = (t or "").lower()
    for name, rx in THEMES:
        if re.search(rx, low):
            return name
    return "Autres textes"


def is_marquant(s):
    t = (s.get("titre") or "").lower()
    code = (s.get("typeVote") or {}).get("codeTypeVote", "")
    return code in ("SPS", "MOC") or t.startswith("l'ensemble") or "motion de censure" in t or "déclaration du gouvernement" in t


POS = {"pour": "P", "contre": "C", "abstention": "A", "abstentions": "A", "nonvotant": "N", "nonvotants": "N"}


def build_votes(zf, known, groups, actors, dep_names):
    today = dt.date.today()
    since = today - dt.timedelta(days=DAYS_BACK)
    name_idx = {norm(n): i for i, n in enumerate(dep_names)}
    out = []
    for n, d in iter_json(zf):
        s = d.get("scrutin", d)
        try:
            day = dt.date.fromisoformat(s["dateScrutin"][:10])
        except Exception:
            continue
        num = str(s.get("numero"))
        if day < since or num in known or not is_marquant(s):
            continue
        syn = s.get("syntheseVote", {}).get("decompte", {})
        tot = [int(syn.get("pour") or 0), int(syn.get("abstentions") or 0), int(syn.get("contre") or 0)]
        g, dv = {}, {}
        for gr in lst(s.get("ventilationVotes", {}).get("organe", {}).get("groupes", {}).get("groupe")):
            code = groups.get(gr.get("organeRef"))
            v = gr.get("vote", {})
            dc = v.get("decompteVoix", {})
            pm = POS.get(norm(v.get("positionMajoritaire")), "N")
            if code and code != "NI":
                g[code] = [pm, int(dc.get("pour") or 0), int(dc.get("abstentions") or 0), int(dc.get("contre") or 0)]
            nom = v.get("decompteNominatif") or {}
            for key, letter in (("pours", "P"), ("contres", "C"), ("abstentions", "A"), ("nonVotants", "N")):
                for vt in lst((nom.get(key) or {}).get("votant")):
                    nm = actors.get(vt.get("acteurRef"))
                    if nm and norm(nm) in name_idx:
                        dv[name_idx[norm(nm)]] = letter
        titre = s.get("titre") or (s.get("objet") or {}).get("libelle") or ""
        adopte = "adopt" in norm((s.get("sort") or {}).get("code"))
        dem = ((s.get("demandeur") or {}).get("texte") or "").strip()
        out.append({
            "id": "v" + num, "n": int(num), "iso": day.isoformat(), "date": fr_date(day),
            "res": "Adopté" if adopte else "Rejeté", "tot": tot, "theme": theme_of(titre),
            "title": short_title(titre),
            "what": titre[:1].upper() + titre[1:].strip() + (f" Scrutin demandé par : {dem}." if dem else ""),
            "type": (s.get("typeVote") or {}).get("libelleTypeVote", ""),
            "u": f"https://www.assemblee-nationale.fr/dyn/{LEG}/scrutins/{num}",
            "g": g, "dv": "".join(dv.get(i, "-") for i in range(len(dep_names))) if dep_names else "",
        })
    out.sort(key=lambda x: -x["n"])
    return out[:MAX_VOTES]


AVENIR_JOURS = 28  # horizon des votes importants annoncés (questions du jour anticipées, scripts/jour.py)
VOTE_RE = re.compile(r"(vote solennel|vote par scrutin public|explications de vote|vote sur la motion de censure|vote sur l'ensemble)", re.I)
DISC_RE = re.compile(r"^(?:éventuellement, )?(discussion|lecture des conclusions)\b.*\b(projet|proposition) de loi\b", re.I)  # pas « Suite de la discussion »


def build_agenda(zf):
    today = dt.date.today()
    end = today + dt.timedelta(days=AVENIR_JOURS)
    days = {}
    for n, d in iter_json(zf):
        r = d.get("reunion")
        if not r or r.get("@xsi:type") != "seance_type":
            continue
        if norm((r.get("cycleDeVie") or {}).get("etat")) in ("supprime", "annule"):
            continue
        ts = r.get("timeStampDebut") or ""
        try:
            day = dt.date.fromisoformat(ts[:10])
        except Exception:
            continue
        if not (today <= day <= end):
            continue
        pts = []
        for p in lst(((r.get("ODJ") or {}).get("pointsODJ") or {}).get("pointODJ")):
            if norm((p.get("cycleDeVie") or {}).get("etat")) in ("supprime", "annule"):
                continue
            o = re.sub(r"\s+", " ", p.get("objet") or "").strip()
            if o and o not in pts:
                pts.append(o)
        if not pts:
            continue
        days.setdefault(day.isoformat(), []).append({"h": ts[11:16], "pts": pts})
    out, avenir, seen = [], [], set()
    for k in sorted(days):
        day = dt.date.fromisoformat(k)
        seances = sorted(days[k], key=lambda x: x["h"])
        if day <= today + dt.timedelta(days=7):
            out.append({"iso": k, "label": f"{JOURS[day.weekday()]} {fr_date(day)}", "seances": seances})
        for s in seances:
            for t in s["pts"]:
                kind = "censure" if re.search(r"motion de censure", t, re.I) else "vote" if VOTE_RE.search(t) else "disc" if DISC_RE.search(t) else None
                if kind and (k, t) not in seen:
                    seen.add((k, t))
                    avenir.append({"iso": k, "h": s["h"], "t": t, "k": kind})
    return out, avenir


MERGE_JS = r"""
(function () {
  var P = window.PP, L = P && P.live; if (!L) return;
  var have = {}; (P.scrutins || []).forEach(function (s) { have[s.id] = 1; });
  var fresh = [];
  L.scrutins.forEach(function (s) {
    if (have[s.id]) return;
    var sc = {id: s.id, theme: s.theme, date: s.date, res: s.res, tot: s.tot, title: s.title, what: s.what,
      cons: "Vote arrivé automatiquement depuis les données officielles de l’Assemblée nationale : il n’a pas encore été décrypté par la rédaction.",
      u: s.u, g: s.g, auto: true, srcl: "Assemblée nationale · open data (" + (s.type || "scrutin public") + ")"};
    Object.keys(P.groups || {}).forEach(function (k) { if (!sc.g[k]) sc.g[k] = ["-", 0, 0, 0]; });
    P.scrutins.push(sc); fresh.push(s);
  });
  L.fresh = fresh.map(function (s) { return s.id; });
  /* Votes individuels : ajoutés à datan.js (chargé à la demande) pour l'hémicycle et les fiches députés. */
  P.liveDatan = function () {
    var DT = P.datan; if (!DT || DT._live) return; DT._live = 1;
    fresh.forEach(function (s) {
      if (!s.dv || s.dv.length !== DT.deps.length || DT.vids.indexOf(s.id.slice(1)) >= 0) return;
      var j = DT.vids.length; DT.vids.push(s.id.slice(1));
      DT.deps.forEach(function (d, i) { var v = d[13] || ''; while (v.length < j) v += '-'; d[13] = v + s.dv[i]; });
    });
  };
})();
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--local", help="dossier contenant les 3 zips (tests)")
    ap.add_argument("--out", default=os.path.join(ROOT, "live.js"))
    a = ap.parse_args()

    known, dep_names = read_app_data()
    groups, actors = load_amo(fetch("AMO10.json.zip", a.local))
    log(f"{len(groups)} groupes, {len(actors)} députés en exercice, {len(dep_names)} députés dans datan.js")
    votes = build_votes(fetch("Scrutins.json.zip", a.local), known, groups, actors, dep_names)
    matched = max((sum(c != "-" for c in v["dv"]) for v in votes), default=0)
    log(f"{len(votes)} votes marquants nouveaux (max {matched} députés appariés sur un vote)")
    try:
        agenda, avenir = build_agenda(fetch("Agenda.json.zip", a.local))
    except Exception as e:  # l'agenda ne doit pas bloquer les votes
        log("Agenda indisponible :", e)
        agenda, avenir = [], []
    log(f"{len(agenda)} jours de séance cette semaine, {len(avenir)} votes ou textes importants annoncés sur {AVENIR_JOURS} jours")

    # « Le vote de l'actu » : le vote marquant le plus récent, en préférant un vote sur l'ensemble d'un texte ou solennel
    une = next((v["id"] for v in votes if "solennel" in v["type"] or not v["title"].startswith("Motion")), votes[0]["id"] if votes else None)
    data = {"leg": LEG, "scrutins": votes, "agenda": agenda, "avenir": avenir, "une": une,
            "src": "data.assemblee-nationale.fr (Licence Ouverte)"}
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    h = hashlib.sha1(body.encode()).hexdigest()[:12]
    if os.path.exists(a.out) and f"/*h:{h}*/" in open(a.out, encoding="utf-8").read(400):
        log("Aucun changement, live.js conservé.")
        return
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    js = (f"/*h:{h}*/\n/* Généré automatiquement par scripts/maj_an.py le {now} depuis l'open data de l'Assemblée nationale. Ne pas éditer à la main. */\n"
          f"window.PP=window.PP||{{}};\nwindow.PP.live={body};\nwindow.PP.live.maj=\"{now}\";\n{MERGE_JS}")
    with open(a.out, "w", encoding="utf-8") as f:
        f.write(js)
    log("Écrit", a.out, f"({len(js) // 1024} Ko)")


if __name__ == "__main__":
    main()
