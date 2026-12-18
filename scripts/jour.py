#!/usr/bin/env python3
"""Question du jour à la façon de Pol : une question par jour, liée à l'actualité de l'Assemblée.

1. Si aucune question n'existe encore pour aujourd'hui (ou pour demain après 18 h, heure de Paris),
   en fabrique une à partir du dernier vote marquant de l'Assemblée (live.js, écrit par maj_an.py)
   et l'enregistre dans jour/AAAA-MM-JJ.json (« auto »).
2. Compile tous les fichiers jour/*.json dans jour-data.js (window.PP.jour, clé = date ISO).

Priorité pour une même date : jour/AAAA-MM-JJ.pol.json (question de Pol saisie à la main)
> jour/AAAA-MM-JJ.json (rédaction ou automatique). Sans fichier, l'app garde la rotation du catalogue.

Python 3.9+ standard, aucune dépendance. Usage : python3 scripts/jour.py [--no-auto]
"""
import datetime as dt
import glob
import json
import os
import re
import sys
from zoneinfo import ZoneInfo

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    from maj_an import theme_of  # mêmes thèmes que les votes de l'Assemblée
except Exception:  # pragma: no cover
    theme_of = lambda t: "Assemblée"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JDIR = os.path.join(ROOT, "jour")
OUT = os.path.join(ROOT, "jour-data.js")
PARIS = ZoneInfo("Europe/Paris")
MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]


def fr_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d.day} {MOIS[d.month - 1]} {d.year}"


def load_live():
    try:
        with open(os.path.join(ROOT, "live.js"), encoding="utf-8") as f:
            for line in f:
                if line.startswith("window.PP.live="):
                    return json.loads(line[len("window.PP.live="):].rstrip().rstrip(";"))
    except FileNotFoundError:
        pass
    return None


def read_all():
    out = {}
    for p in sorted(glob.glob(os.path.join(JDIR, "*.json"))):
        name = os.path.basename(p)
        m = re.match(r"(\d{4}-\d{2}-\d{2})(\.pol)?\.json$", name)
        if not m:
            continue
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
        d["date"] = m.group(1)
        out.setdefault(m.group(1), {})["pol" if m.group(2) else "base"] = d
    return out


# --- fabrication d'une question à partir d'un intitulé de l'Assemblée ---
PART = {"interdisant": "interdire", "autorisant": "autoriser", "créant": "créer", "renforçant": "renforcer",
        "instaurant": "instaurer", "modifiant": "modifier", "ratifiant": "ratifier", "prorogeant": "proroger"}


def full_title(v):
    w = (v.get("what") or "").split(" Scrutin demandé par")[0].strip().rstrip(".")
    w = re.sub(r"^L'ensemble (de la |du |de l'|des )", lambda m: {"de la ": "la ", "du ": "le ", "de l'": "l'", "des ": "les "}[m.group(1)], w)
    t = w if len(w) > len(v["title"].rstrip("…")) else v["title"]
    return t[0].upper() + t[1:]


def question(title):
    t = re.sub(r"\s*\((première|deuxième|nouvelle) lecture\)|\s*\(texte de la commission mixte paritaire\)|\s*\(lecture définitive\)|\s*\(article 34-1.*?\)", "", title).strip()
    m = re.match(r"(?:La |Le )?(?:proposition|projet) de (?:loi(?: organique| constitutionnelle)?|résolution) (.+)$", t, re.I)
    if not m:
        return f"Êtes-vous favorable à ce texte : « {t} » ?"
    rest = m.group(1)
    for pre, rep in (("visant à ", "Faut-il, selon vous, "), ("tendant à ", "Faut-il, selon vous, "), ("pour ", "Faut-il, selon vous, ")):
        if rest.startswith(pre) and re.match(r"(mieux |)\w+(er|ir|re)\b", rest[len(pre):]):
            return rep + re.sub(r" et à (?=\w+(er|ir|re)\b)", " et ", rest[len(pre):]) + " ?"
    w = rest.split(" ", 1)
    if w[0] in PART and len(w) > 1:
        return f"Faut-il, selon vous, {PART[w[0]]} {w[1]} ?"
    for pre, rep in (("visant au ", "au "), ("visant aux ", "aux "), ("visant à la ", "à la "), ("visant à l'", "à l'"),
                     ("visant la ", "à la "), ("visant le ", "au "), ("visant les ", "aux "), ("visant l'", "à l'")):
        if rest.startswith(pre):
            return "Êtes-vous favorable " + rep + rest[len(pre):] + " ?"
    return "Êtes-vous favorable " + ("au " if re.match(r"(le )?projet", t, re.I) else "à la ") + re.sub(r"^(La |Le )", "", t)[0].lower() + re.sub(r"^(La |Le )", "", t)[1:] + " ?"


GROUP_ORDER = ["RN", "LFI", "SOC", "EPR", "HOR", "DR", "ECOS", "GDR", "DEM", "LIOT", "UDR"]


def make_auto(target, live, used):
    lo = (dt.date.fromisoformat(target) - dt.timedelta(days=4)).isoformat()
    pool = [v for v in live.get("scrutins", []) if lo <= v["iso"] < target and v["id"] not in used]
    if not pool:
        return None
    last = max(v["iso"] for v in pool)
    day = [v for v in pool if v["iso"] == last]
    texts = [v for v in day if "censure" not in v["type"]]
    sol = [v for v in texts if "solennel" in v["type"]]
    if sol or texts:
        v = (sol or texts)[0]
        t = full_title(v)
        p, c, a = (v.get("tot") or [0, 0, 0]) + [0, 0, 0][len(v.get("tot") or []):]
        lecture = re.search(r"\((première lecture|deuxième lecture|nouvelle lecture|lecture définitive|texte de la commission mixte paritaire)\)", t)
        ctx = (f"Le {fr_date(v['iso'])}, l'Assemblée nationale s'est prononcée sur {t[0].lower() + t[1:]}"
               f", lors d'un {v['type']}. Le texte a été {v['res'].lower()} par {p} voix pour, {c} contre et {a} abstentions."
               + (" Il s'agissait d'un texte issu d'un accord entre députés et sénateurs : il est en passe d'être définitivement adopté." if lecture and "mixte" in lecture.group(1) else "")
               + (" Le texte poursuit maintenant sa navette au Sénat." if lecture and lecture.group(1) == "première lecture" and v["res"] == "Adopté" else "")
               + " Et vous, qu'auriez-vous voté ? Votez, puis découvrez ce qu'ont voté les groupes des candidats.")
        return {"id": "j" + target.replace("-", ""), "origin": "auto", "theme": v["theme"] if v["theme"] != "Autres textes" else "Assemblée",
                "q": question(t), "ctx": ctx, "an": [v["id"]], "voices": []}
    # Journée de motions de censure : une seule question
    ids = [v["id"] for v in day]
    best = max(day, key=lambda v: (v.get("tot") or [0])[0])
    n = len(day)
    ctx = (f"Le {fr_date(last)}, l'Assemblée a examiné {n} motion{'s' if n > 1 else ''} de censure déposée{'s' if n > 1 else ''} après un recours au 49.3 "
           f"(adoption d'un texte sans vote). Pour renverser le gouvernement, une motion doit réunir la majorité absolue des députés (289 voix si l'Assemblée est au complet). "
           f"La plus soutenue a recueilli {(best.get('tot') or [0])[0]} voix : le gouvernement reste en place et le texte est considéré comme adopté.")
    return {"id": "j" + target.replace("-", ""), "origin": "auto", "theme": "Institutions",
            "q": "Fallait-il, selon vous, censurer le gouvernement ?", "ctx": ctx, "an": ids, "voices": []}


# --- anticipation : les votes importants annoncés à l'ordre du jour (live.avenir, écrit par maj_an.py) ---
def clean_title(t):
    t = re.sub(r"\s*\(n[°o]s?[^)]*\)", "", t)
    t = re.sub(r",\s*(?:adopté|modifié|rejeté)e?s?\s+(?:par|en)\b[^,]*(,|$)", lambda m: "" if m.group(1) == "" else "", t)
    t = re.sub(r",\s*en (?:première|deuxième|2e|nouvelle) lecture\s*,", "", t)
    t = re.sub(r",?\s*après engagement de la procédure accélérée\s*,?", " ", t).replace("  ", " ")
    t = re.sub(r",?\s+en (première|deuxième|nouvelle) lecture$|,?\s+en lecture définitive$", "", t)
    return t.strip().rstrip(".")


def agenda_title(p):
    t = p["t"]
    if p["k"] == "censure":
        return "motion de censure"
    m = re.search(r"\bsur (?:l'ensemble (?:de |du |des )?)?((?:le |la |les |du |de la )?(?:projet|proposition)s? de (?:loi|résolution).*)", t, re.I) \
        or re.search(r"\b((?:projet|proposition) de (?:loi|résolution).*)", t, re.I)
    if not m:
        return None
    x = re.sub(r"^(du |de la )", lambda g: {"du ": "le ", "de la ": "la "}[g.group(1)], m.group(1))
    x = clean_title(x)
    if re.search(r"autorisant (l[’']approbation|la ratification)", x, re.I):  # accords internationaux : peu débattus
        return None
    if len(x.split()) < 6:  # « Projet de loi organique » seul : l'intitulé n'est pas dans l'ordre du jour
        return None
    return x[0].upper() + x[1:]


def words(t):
    return {w for w in re.findall(r"[a-zà-ÿœ]{4,}", t.lower()) if w not in ("projet", "proposition", "visant", "relatif", "relative", "lecture", "texte", "commission", "mixte", "paritaire", "première", "deuxième", "nouvelle")}


def make_upcoming(iso, pts):
    order = {"censure": 0, "vote": 1, "disc": 2}
    pts = sorted([p for p in pts if p["k"] == "censure" or agenda_title(p)], key=lambda p: (order[p["k"]], p["h"]))
    if not pts:
        return None
    p = pts[0]
    jour = fr_date(iso)
    if p["k"] == "censure":
        n = sum(1 for x in pts if x["k"] == "censure")
        return {"id": "j" + iso.replace("-", ""), "origin": "agenda", "theme": "Institutions",
                "q": "Faut-il, selon vous, censurer le gouvernement ?",
                "ctx": (f"Le {jour}, l'Assemblée vote sur {n} motion{'s' if n > 1 else ''} de censure. Si l'une d'elles réunit la majorité absolue des députés "
                        "(289 voix si l'Assemblée est au complet), le gouvernement est renversé. Votez avant les députés : leur vote s'affichera ici dès qu'il sera connu."),
                "pend": {"k": "censure", "iso": iso, "h": p["h"], "t": p["t"]}, "voices": []}
    t = agenda_title(p)
    ctx = (f"Le {jour}" + (f" à partir de {int(p['h'][:2])} h" + (p['h'][3:] if p['h'][3:] != '00' else '') if p["h"] else "") + ", l'Assemblée nationale "
           + ("vote sur " if p["k"] == "vote" else "examine ") + t[0].lower() + t[1:] + ". "
           + ("C'est un vote solennel : chaque député est appelé à se prononcer. " if re.search(r"solennel", p["t"], re.I) else "")
           + "Votez avant les députés : leur vote s'affichera ici dès qu'il sera connu.")
    th = theme_of(t)
    return {"id": "j" + iso.replace("-", ""), "origin": "agenda", "theme": th if th and th != "Autres textes" else "Assemblée", "q": question(t), "ctx": ctx,
            "pend": {"k": p["k"], "iso": iso, "h": p["h"], "t": t}, "voices": []}


def link_pending(d, live):
    """Une fois le vote annoncé passé, rattache le scrutin réel (révélé après le vote de l'utilisateur)."""
    pe = d.get("pend")
    if not pe or d.get("an") or not live:
        return False
    hi = (dt.date.fromisoformat(pe["iso"]) + dt.timedelta(days=3)).isoformat()
    cand = [v for v in live.get("scrutins", []) if pe["iso"] <= v["iso"] <= hi]
    if pe["k"] == "censure":
        day = [v for v in cand if "censure" in v["type"]]
        day = [v for v in day if v["iso"] == min(x["iso"] for x in day)] if day else []
        ids = [v["id"] for v in day]
    else:
        w = words(pe["t"])
        best = max(((len(w & words(full_title(v))) / max(1, len(w)), "solennel" in v["type"], v) for v in cand if "censure" not in v["type"]), key=lambda x: (x[0], x[1]), default=None)
        ids = [best[2]["id"]] if best and best[0] >= 0.6 else []
    if ids:
        d["an"] = ids
        return True
    return False


def main():
    os.makedirs(JDIR, exist_ok=True)
    allj = read_all()
    now = dt.datetime.now(PARIS)
    # Le matin : la question d'aujourd'hui ; le soir : celle de demain. Jamais en cours de journée,
    # pour ne pas remplacer une question sur laquelle des gens ont déjà voté.
    targets = ([now.date().isoformat()] if now.hour < 10 else []) + ([(now.date() + dt.timedelta(days=1)).isoformat()] if now.hour >= 18 else [])
    live = load_live()
    today = now.date().isoformat()
    if live and "--no-auto" not in sys.argv:
        # 1. Anticiper : une question pour chaque jour où un vote important est annoncé (jamais pour aujourd'hui après 10 h)
        avenir = live.get("avenir") or []
        bydate = {}
        for p in avenir:
            bydate.setdefault(p["iso"], []).append(p)
        asked = {(d.get("pend") or {}).get("t") for e in allj.values() for d in e.values()}
        for iso, pts in sorted(bydate.items()):
            if iso < today or (iso == today and now.hour >= 10):
                continue
            # une question anticipée encore à venir est recalculée (ordre du jour modifié, intitulé mieux lu)
            if iso in allj and not (iso > today and set(allj[iso]) == {"base"} and allj[iso]["base"].get("origin") == "agenda"):
                continue
            old = allj.get(iso, {}).get("base")
            if old:
                asked.discard((old.get("pend") or {}).get("t"))
            pts = [p for p in pts if p["k"] != "disc" or agenda_title(p) not in asked]
            d = make_upcoming(iso, pts)
            if d:
                asked.add(d["pend"]["t"])
            if old and not d:
                os.remove(os.path.join(JDIR, iso + ".json"))
                print("Question anticipée retirée (intitulé illisible)", iso)
                continue
            if old and d["q"] == old["q"]:
                continue
            if d and d["pend"]["t"]:
                with open(os.path.join(JDIR, iso + ".json"), "w", encoding="utf-8") as f:
                    json.dump(d, f, ensure_ascii=False, indent=1)
                    f.write("\n")
                print("Question anticipée", iso, ":", d["q"])
                print("   d'après l'ordre du jour :", d["pend"]["t"])
        # Vote reporté ou retiré de l'ordre du jour : on retire la question anticipée encore à venir
        for iso, e in list(allj.items()):
            b = e.get("base") or {}
            if b.get("origin") == "agenda" and iso > today and iso not in bydate and avenir:
                os.remove(os.path.join(JDIR, iso + ".json"))
                print("Question anticipée retirée (plus à l'ordre du jour)", iso)
        allj = read_all()
        # 2. Rattacher les votes annoncés qui ont eu lieu
        for iso, e in allj.items():
            for kind, d in e.items():
                if link_pending(d, live):
                    name = iso + (".pol" if kind == "pol" else "") + ".json"
                    dd = {k: v for k, v in d.items() if k != "date"}
                    with open(os.path.join(JDIR, name), "w", encoding="utf-8") as f:
                        json.dump(dd, f, ensure_ascii=False, indent=1)
                        f.write("\n")
                    print("Vote rattaché", iso, d["an"])
        used = {i for e in allj.values() for d in e.values() for i in (d.get("an") or [])}
        for t in targets:
            if t in allj:
                continue
            d = make_auto(t, live, used)
            if not d:
                continue
            with open(os.path.join(JDIR, t + ".json"), "w", encoding="utf-8") as f:
                json.dump(d, f, ensure_ascii=False, indent=1)
                f.write("\n")
            used.update(d["an"])
            print("Question automatique", t, ":", d["q"])
        allj = read_all()
    jour = {}
    for iso, e in sorted(allj.items()):
        d = e.get("pol") or e["base"]
        d.setdefault("id", "j" + iso.replace("-", ""))
        if "pol" in e:
            d.setdefault("origin", "pol")
            d["id"] = "p" + iso.replace("-", "")
            if not d.get("an") and e.get("base", {}).get("an"):
                d["an"] = e["base"]["an"]
        d.setdefault("voices", [])
        for k in ("q", "theme"):
            if not d.get(k):
                sys.exit(f"jour/{iso} : champ « {k} » manquant")
        jour[iso] = d
    body = json.dumps(jour, ensure_ascii=False, separators=(",", ":"))
    js = ("/* Généré par scripts/jour.py depuis jour/*.json : questions du jour datées (Pol, rédaction, ou automatiques depuis l'Assemblée). Ne pas éditer à la main. */\n"
          "(function(){var P=window.PP=window.PP||{};var J=" + body + ";P.jour=J;P.src=P.src||{};P.quotes=P.quotes||[];"
          "Object.keys(J).forEach(function(k){var d=J[k];d.jour=k;(d.quotes||[]).forEach(function(q){if(!P.quotes.some(function(x){return x.id===q.id}))P.quotes.push(q)});"
          "Object.keys(d.src||{}).forEach(function(s){P.src[s]=d.src[s]})});})();\n")
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if old != js:
        with open(OUT, "w", encoding="utf-8") as f:
            f.write(js)
        print("jour-data.js :", len(jour), "questions datées")
    else:
        print("jour-data.js inchangé")


if __name__ == "__main__":
    main()
