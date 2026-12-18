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


def main():
    os.makedirs(JDIR, exist_ok=True)
    allj = read_all()
    now = dt.datetime.now(PARIS)
    # Le matin : la question d'aujourd'hui ; le soir : celle de demain. Jamais en cours de journée,
    # pour ne pas remplacer une question sur laquelle des gens ont déjà voté.
    targets = ([now.date().isoformat()] if now.hour < 10 else []) + ([(now.date() + dt.timedelta(days=1)).isoformat()] if now.hour >= 18 else [])
    live = load_live()
    if live and "--no-auto" not in sys.argv:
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
