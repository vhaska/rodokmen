# Automatizace bádání

[Dokumentace](README.md) · [Priority](../research/priorities.md) · [Backlog](../research/backlog.md) · [Prameny](../research/source-policy.md)

Kanonická data zůstávají v `src/archive/`; přehled `research/coverage.md` nadále generuje stávající archivní skript a vypovídá o úplnosti životních dat, nikoli o průchodu matrik. Strojová evidence prohledaných snímků je samostatný `research/coverage.json`. Není to úplná retrospektivní migrace historických protokolů; první doložené pokusy byly přeneseny konzervativně jako výběrové. Staré protokoly stále čti; žádný snímek není prohlášen za celý prohledaný bez potvrzení.

## Příkazy (Node.js 24)

| Příkaz | Účel |
|---|---|
| `npm run research:plan -- --limit 6` | Dynamická fronta: chybějící údaje, oddavky a otevřené otázky; pouze osoby dosažitelné ve vývodu, anonymní uzly vynechány. Nejvyšší skóre, pak Walschovi a střídání větví podle posledního pokusu. Zablokované případy vynechány do retryAfter; bez něj až do nového dokladu o zpřístupnění. |
| `npm run research:coverage -- --case ID --book ID --from 5 --to 20` | Předchozí pokusy a ještě nepokryté uzavřené intervaly snímků pro konkrétní otázku a knihu. |
| `npm run research:record -- --file pokus.json` | Bezpečné přidání jednoho pokusu do evidence; odmítá duplicitní ID a vadné rozsahy. |
| `npm run research:search -- --query "Walsch Sklené"` | Vyhledávání ve všech evidovaných pramenech i jednotlivě indexovaných záznamech, bez diakritiky, spojení slov AND. |
| `npm run research:index -- --file zaznam.json` | Přidání jednoho přečteného záznamu. |
| `npm run research:stats` | Počty přímých osob, doložené přesné datum a místo narození/úmrtí/sňatku, údaje po větvích, nejstarší přesná doložená data, počet pokusů a indexovaných zápisů. |
| `npm run research:check` | Strukturní kontrola evidence a diagnostika nesmyslných dat, duplicit, rozporů, chybějících ID a pramenů. Chronologická varování jsou vodítka, ne automatické opravy. |
| `npm run research:guard -- --base SHA` | Před commitem ověří místní HEAD a vzdálený main proti načtenému SHA; vyžaduje Git checkout a přístup k origin. Konektor může ověřit totéž načtením ref. |

Pokus má povinné položky `id, caseId, branch, book, from, to, date, outcome, complete, evidence, note`, volitelné `retryAfter` (YYYY-MM-DD). Čísla snímků jsou 1-based v konkrétní knize, identifikátor `book` musí zůstat stejný. Datum je datum výzkumu. `outcome`: found, none, partial, blocked, index-only. `complete:true` výhradně pokud celý interval byl opravdu prohledán **pro stejnou otázku**; jinak false. Nálezy i negativní pokusy popiš. U blokace zkus alternativní zdroj nebo jinou větev. Při novém ověření připoj další položku, nikoli přepis staré. Příklad formátu je ve skutečných záznamech [coverage.json](../research/coverage.json).

Index má `id, book, frame, kind, date, place, names, url, evidence, reading, note`; reading = original/index/transcription. Příklad [records.json](../research/indexes/records.json). Vyhledávač indexuje také existující katalog zdrojů, nikoliv celé neprohlédnuté knihy a nikoli automatická OCR nebo scraping. Přidání řádku nedokazuje příbuznost.

## Bezpečný commit

Vycházej z konkrétního SHA, použij guard před commitem a neprováděj force push; změna vzdáleného headu vyžaduje znovunačtení, sloučení a testy. CLI zapisuje pod výhradním místním zámkem a atomickým přejmenováním souboru; mezi vzdálenými procesy je rozhodující Git commit s kontrolou rodiče. Pokud jeden proces spadne se zámkem, nejprve ověř, že skutečně neběží, a až pak odstraň zámek. Změny genealogických dat generuj `npm run archive`; pak `npm test` a `npm run build`. Po úspěšném commitu nahraď aktuální soubor /Rodokmen/rodokmen-pro-chat.md v Library s očekávanou verzí, pokud jsou v místním archivu všechny novější podklady. Pokud se verze změnila, zastav, znovu načti a spoj data; neztrať jiné nálezy. Veřejný export nevytvářej z neúplné neveřejné databáze. Rozvrh automatizace je spravován mimo Git.

Skóre je heuristika, nikoli naměřená šance. Počet přímých osob zahrnuje i osoby s pravděpodobnou vazbou v současném vývodu. Přesná dokumentovaná úplnost je přísnější než stávající `coverage.md`; doklady rodiny, odhadované roky a samotný křest se nepočítají jako přesně dokumentované narození/úmrtí.
