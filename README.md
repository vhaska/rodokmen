# Rodokmen Haškových a spřízněných rodů

Interaktivní, česky vedený genealogický archiv. TypeScript, React, React Flow a Vite. Bez serveru a databáze; graf je odvozen ze strukturovaných genealogických dat.

## Vývoj
Node.js 24+.
```sh
npm ci
npm test
npm run dev
npm run build
```

## Data a metodika

- `src/data.ts` – osoby, rodičovské vazby, partnerství, události a prameny.
- `src/model.ts` – typy a čtyři stupně kvality důkazu.
- `scripts/validate.mts` – unikátní ID, úplnost odkazů, cykly a základní kontrola veřejných pramenů.

Výchozí veřejná data byla přepsána z rodinných soupisů z 26.–27. 12. 2026: Rodokmen Ducháčkových a Haškových, Rodokmen Salajových z Hut a souhrnný rodokmen. Přepis nenahrazuje nezávislé nové ověření matriky. Nejisté identifikace zůstávají hypotézami. U některých slovenských záznamů máme film a signaturu, ne přesný odkaz; odkazy nevymýšlíme. Rodinné dokumenty zůstávají v soukromém archivu. Nepřidávejte do veřejného GitHubu údaje žijících osob ani soukromé skeny; veřejný repozitář a jeho historie nejsou bezpečné úložiště.

Export GEDCOM zachovává odhady a sporné události v poznámkách. Jiné genealogické programy nemusí zachovat všechny poznámky nebo úroveň jistoty; před importem do jiného rodokmenu data zkontrolujte.

## GitHub Pages

1. V repozitáři otevřete Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. V Actions spusťte workflow **Deploy genealogy to GitHub Pages** (nebo proveďte push do main).
3. Na webu `https://vhaska.github.io/rodokmen/` ověřte fungování.
4. V DNS správě `vojtahaska.cz` přidejte CNAME: `rodokmen` → `vhaska.github.io`. Existující záznam nejdříve zkontrolujte; nemažte ani nepřepisujte jiné subdomény.
5. Na Settings → Pages nastavte custom domain `rodokmen.vojtahaska.cz`. Po DNS kontrole a vystavení certifikátu zapněte Enforce HTTPS. Pro ochranu proti převzetí subdomény doporučujeme ověření domény v nastavení GitHub účtu.

Workflow je v `.github/workflows/pages.yml`; automaticky sestaví a nasadí po push do `main`.

## Omezení

Veřejný graf začíná u historických, zpravidla již zemřelých příbuzných, nikoliv u žijících osob. Mateřská a otcovská větev jsou proto oddělené. Archivní odkazy mohou vyžadovat přihlášení či návštěvu archivu. Graf má vrstvené automatické rozložení, není přímým editorem Draw.io. Data se mění v TypeScriptu, například přidáním nového pramene a nové rodičovské vazby.
