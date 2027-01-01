# Ověřování genealogických údajů

Nová sekce **Ověřování** vybírá z dat přímých předků konkrétní kandidátní data narození, křtu, sňatku, úmrtí a pohřbu s úrovní probable/uncertain a matričním zdrojem. Přidává i dosud pouze výzkumný údaj ME1 (narození pravděpodobné Terezie Meislové); neoznačuje jej automaticky za jistý. Sňatky jsou převzaty z unions. Tato fronta se automaticky obnovuje podle dat a pramenů.

Na kartě lze zkontrolovat přepis a totožnost zvlášť, otevřít citovaný pramen, schválit přepis, schválit celý údaj, zamítnout nebo vrátit k bádání. Uložení otevře předvyplněný GitHub issue; vlastník stiskne Create issue. Všechny podklady vycházejí z veřejných historických dat, soukromé skeny, komentáře a přístupové klíče se do formuláře nepřenášejí. Repozitář je veřejný, tedy i identifikátor schváleného historického údaje a rozhodnutí. Používají se pouze data povolená k veřejnému zobrazení.

Workflow Record owner review přijímá pouze nově vytvořený issue od účtu vhaska a kontroluje formát, přesné ID případu i verzi zdrojů a interpretace. Ukládá strukturovaný záznam do research/reviews.json s časem, číslem issue a identitou vlastníka. Opakování téhož issue nevytvoří duplicitu; změna zdroje, hodnoty nebo interpretace vyžaduje novou kontrolu. Nové rozhodnutí nahrazuje starší pouze v pohledu, ne v auditním deníku. Workflow po úspěšném commitu vyžádá nový deploy. Stav je viditelný po nasazení; lokální zaškrtnutí samo žádný záznam nezmění.

Záznam lidské kontroly je oddělen od původní badatelské jistoty. Automaticky nenahrazuje matriční důkaz, nepřidává neověřenou rodičovskou vazbu a nemění kanonické datum ani GEDCOM. Při dalším sjednocení genealogických dat načti research/reviews.json, porovnej verzi případu a podle konkrétního potvrzení aktualizuj kanonický údaj a citace, teprve poté generuj GEDCOM. Všechny původní alternativy ponech dohledatelné. Zamítnutí vrací údaj do výzkumné dokumentace, není důvodem smazat pramen.

Nové kandidátní datum se zobrazí automaticky po přidání do kanonických dat s uvedenou jistotou a zdrojem. Doplňková samostatná výzkumná evidence se přidává do src/reviewCases.ts s konkrétním zdrojem a zdůvodněním.

Testy: npm test obsahuje scripts/validate-reviews.mts; ověřuje stabilní identifikátory, kontrolu vlastníka, neaktuální verzi, historii a odmítnutí neplatného formuláře.
