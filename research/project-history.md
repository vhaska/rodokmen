# Historie projektu Rodokmen Haškových a spřízněných rodů

Průběžný badatelský deník a historie vývoje rodokmenu od prosince 2026. Data označují dobu práce na projektu, nikoli datum historických událostí. Záznamy před vznikem repozitáře jsou retrospektivním souhrnem, nikoli přesným výkazem práce. Deník zachycuje podstatné nálezy, opravy, otevřené otázky a změny webu; osobní údaje žijících lidí a soukromé skeny nejsou zveřejňovány.

## 25. 12. 2026 | Začátek rodinného archivu
- Zahájeno sestavování rodokmenu z úmrtních listů a dalších rodinných dokladů. Cílem je doložit přímou biologickou linii po obou rodičích.

## 26.–27. 12. 2026 | První historické větve
- Zahájen přepis rodinných údajů, křtů a sňatků Haške/Haschke, Ducháčkových a Salajových; vznikaly výzkumné soupisy, PDF a diagramy draw.io.
- Mezi základními prameny jsou matrika křtů Johanna Antona Haschkeho ve Skleném roku 1818 a sňatek Josefa Ducháčka a Leopoldiny Janků roku 1907. Jejich doložené údaje se později přenesly do webu.
- Vymezeny nejisté návaznosti: například totožnost učitele Johanna Haschkeho a starších kandidátů v linii Salaj/Szalay.

## 28. 12. 2026 | Rozšíření mateřské a otcovské větve
- Výzkum se rozšířil na Kučerovy, Peterkovy a Štěrbovy, zejména Sulkovec, Hlásnici a oblast Poříčí.
- Čitelný oddací zápis ze Svojanova (1930) a další stažené matriky se staly podkladem pro doplnění rodičů a dat. U Štěrbových byly starší záznamy ponechány jako vodítka, ne jako automaticky připojení předci.

## 29. 12. 2026 | Vznik interaktivního rodokmenu
- Založen GitHub repozitář a TypeScript/React aplikace, propojeny obě strany rodiny. Web dostal vlastní doménu rodokmen.vojtahaska.cz.
- Přidány přímé rodové větve Gazda, Kučera a Štěrba; zaveden výběr předků kliknutím na osobu a přepínání podle prarodičů.
- Z karet odstraněny matoucí archivní roky; zobrazeny pouze skutečné životní údaje. Přidány zdrojové odkazy, historické výřezy, označení jistoty vztahů, výzkumné poznámky a tmavý režim.
Commit: d06f8089
Commit: 5bfd4b63
Commit: 88eb58e5
Commit: 616779ca
Commit: 9360b7cf
Commit: ffeff88c
Commit: 085c2adc
Commit: d628e456

## 29. 12. 2026 | Doložení Peterkových a pátrání po učiteli Haschkem
- Doplněny údaje o rodičích Josefy Peterkové a data snoubenců ze sňatku Františka Kučery a Josefy Peterkové 29. 4. 1930.
- Pro Johanna Haschkeho, učitele ve Skleném, zdokumentována archivní vodítka; jeho rodiče ani narození dosud nejsou potvrzeny.
Commit: 4a0eddf2
Commit: 6449647f
Commit: b829acb3

## 30. 12. 2026 | Zpřesnění rozsahu výzkumu
- Badatelské priority: Gazdovi, Haške/Haschke, Štěrbovi. Přímí biologičtí předci mají přednost; vedlejší linie oddělené a výchozí stav jejich zobrazení vypnutý.
- Kontrola již dostupných rodinných dokladů umožnila zpřesnit data a zachytit rozdílné přepisy příjmení. Prameny pro další výzkum: FamilySearch, MyHeritage a stažené dokumenty, bez ARONu a bez nových placených předplatných.
Commit: 200233f7

## 30. 12. 2026 | Průlom v linii Gazda / Vahan
- Prověřena hypotéza totožnosti Michala Jakdy a Michala Gazdy a ověřen křest Anny Gazdové v Hutech: narození 6. 2. 1894, křest 7. 2. 1894. Rodiče Michael Gazda a Anna Vahan.
- Následně doložen jejich sňatek 9. 5. 1892, věk 27 a 22 let. Narození přibližně 1865 a 1870 jsou odhady z věku, nikoli ověřené křty. Předchozí generace zůstávají kandidáty; úmrtí nejsou doložena.
- V grafu opravena jména a rodinné vazby doloženy dvěma originálními zápisy G1 a G2. Podrobnosti jsou v samostatném protokolu Gazda 1892–1894.
Commit: 047ef325
Commit: 6ac2747d

## 30. 12. 2026 | První časová vizualizace
- Přidán volitelný pohled s proporcionální délkou života na vodorovné časové ose; neznámé údaje byly odlišené. Nasazení prošlo.
- Pro další vývoj zvoleno zachování typického vzhledu rodokmenu místo řádkové tabulky: předci nahoře, současnost dole.
Commit: 591a5fd7

## 30. 12. 2026 | Svislá časová osa a průběžný projektový deník
- Založen tento deník, aby byl vývoj webu a postup genealogického výzkumu dohledatelný na jednom místě.
- Přepracováno časové zobrazení: století vlevo, nejstarší známé roky nahoře, přibližný věk odpovídá výšce obdélníku. Původní karty a větvení zůstávají, mezery a nejistá data jsou označeny.
- Při této úpravě nebyly přidány nové genealogické osoby ani údaje o narození či úmrtí. Další výzkum zůstává otevřený.
Commit: 6964b68e

## 30. 12. 2026 | Uživatelská a technická dokumentace
- Vytvořena dokumentace projektu v češtině: návod k procházení rodokmenu a časové ose, popis architektury a datového modelu, genealogickou metodiku a postup provozu, testování a nasazení.
- Dokumentace je uložená v docs/ a propojená s README, projektovým deníkem a pravidly pro další práci. Obsahuje i současná omezení, postup ověřování a ochranu soukromých pramenů.
- Při této změně nepřibyly nové genealogické nálezy; jde o dokumentaci již existujícího stavu.

## 30. 12. 2026 | Jeden společný bod pro rodiče na časové ose
- Obnoven společný uzel rodičovské dvojice v časovém režimu. Čáry se sbíhají a pokračují k dítěti, karty přitom zůstávají na vlastních životních datech.
- Přidány automatické kontroly společného uzlu u Szalayových, filtrování jednoho rodiče i více dětí. Nejde o nový genealogický nález.

## 30. 12. 2026 | Prioritní plán stahování matrik
- Zmapovány signatury potřebné pro Sklené a Křetín a přidán postup pro spolehlivé stahování a kontrolu ZIP na Macu. Seznam je v research/download-plan.md.
- V originálu FamilySearch zkontrolován zápis kandidátky Anny Vahanové z 31. 1. 1870, včetně rodičů a čp. 91. Totožnost s Annou ze sňatku 1892 dosud není potvrzená, proto graf zůstává beze změny.

## 30. 12. 2026 | Další generace Gazda a Vahan
- Porovnány originální křty s oddací matrikou: Michal 1864 a ženich 1892 mají čp. 87; Anna 1870 a nevěsta 1892 čp. 91. Věk u obou odpovídá. Starší Anna 1868 má stejné rodiče i adresu.
- Doplněni čtyři silně podložení pravděpodobní předci s originálními prameny G3–G5; vazby nejsou definitivně ověřené. Úmrtí a sňatky rodičů čekají na průzkum.

## 30. 12. 2026 | Rozlišení dvou Ann Vahanových
- V originální úmrtní matrice Huty, DGS 004945131, snímek 141/282, č. 10 roku 1869, [G6](https://www.familysearch.org/ark:/61903/3:1:33S7-9RQW-B2T?i=140), nalezena Anna Vahan, dům č. 91, úmrtí 19. 2. 1869, pohřeb 22. 2. 1869. Věk není bezpečně přečten, rodiče neuvedeni. Pravděpodobně jde o starší dceru narozenou 1868 (G5), nikoliv nevěstu 1892 (G2).
- Údaje zapsány do detailu Anny a rodičů. Přímá návaznost na rodiče zůstává silně pravděpodobná, nikoli definitivní. Oddací snímky 89–95 (1860–1868) prohlédnuty orientačně, sňatky cílových párů ani jejich životní data nepotvrzeny.
- Další postup: starší oddací záznamy, první sňatek Michala a úmrtí jeho první manželky, křty a úmrtí rodičů; při slepé uličce pokračovat jinou přímou větví.

## 30. 12. 2026 | Radišov jako neprokázaná stopa Haschke
- Prověřeno vodítko z MyHeritage (Johann Haschke *1688, Radišov, žena Anna Hertl). Ve FamilySearch nalezen rejstřík Staré Město a dva originální křty: Anna 20. 7. 1723 (otec Johann, matka Anna), Maria 17. 8. 1725 (otec Johann, matka Maria). Zaznamenány H6–H8 a samostatný výzkumný protokol; žádná nepotvrzená osoba nevstoupila do grafu.
- Huty: orientačně prohlédnuty jmenné indexy oddaných DGS 004945131, snímky 81–88. Cílové dvojice nenalezeny; index není náhradou pro úplnou kontrolu originálů. Žádné nové životní datum přímého předka. ARON nepoužit.

## 30. 12. 2026 | Hledání sňatku Haschke–Walsch
- Výzkum zaměřen na sňatek učitele a Johanny Walsch před narozením jejich syna 1818. Znovu zkontrolován H5; orientačně prohlédnuty oddavky Sklené, index Křenov/Šnekov a svitavská kniha.
- Sňatek zatím nenalezen, žádná změna přímých předků. Přesné signatury, rozsah kontroly a další pořadí stahování uloženy do [výzkumného protokolu](haschke-walsch-marriage.md). ARON nepoužit.

## 30. 12. 2026 | Existující genealogie Haschke z Boršova
- Dohledán výzkum Burkharda Götzla pro Haschke/Haschka z Boršova od roku 1677 (výchozí osoba 3547, 3 212 potomků k 1. 9. 2026). Autor uvádí předka Johanna narozeného 1767; vztah k učiteli ve Skleném není prokázán.
- Zaznamenány další regionální a zahraniční rodové stopy, konkrétní odkazy a signatury boršovských matrik, především index M-2 1538. Podrobnosti v [protokolu Haschke–Boršov](haschke-borsov.md); odkazy přidány do výzkumné poznámky u učitele Johanna.
- Připraven německý dotaz pro genealoga; jeho odeslání nepotvrzeno. Originální matriky ani Götzlova neveřejná databáze v této etapě nebyly prohlédnuty; graf a potvrzené vztahy se nemění.


## 30. 12. 2026 | Tři generace Walschových a nová větev Fuchs
- Do výzkumu zařazeny přepisy křtů, oddavek a úmrtí Skleného z let 1688–1784. Sňatek Josefa Walsche a Johanny Fuchs 11. 1. 1750 jmenuje otce Mathese Walsche a Barthla Fuchse; křest Josefa 19. 3. 1725 a úmrtí 30. 1. 1775 (sedlák č. 6, 50 let) souhlasí. Sňatek Mathese a Christiny Schlögel 23. 11. 1718 uvádí otce Andrease a Valentina.
- Sedm nových předků zapsáno do grafu, sňatky a křty doplněny; prameny W1–W10 rozlišují originální snímky FamilySearch a pozdější přepisy. Napojení Mathiase 1761 na H5 je označeno „pravděpodobné“. Starší Mathes (otec Andrease 1697), Salomena, ani kandidátní úmrtí Andrease, Valentina a Christiny nejsou vydáváni za potvrzené údaje. Podrobné identifikátory a řádky jsou v [protokolu Walsch–Fuchs–Schlögel](walsch-fuchs-schlogel.md).


## 31. 12. 2026 | Česká, německá a anglická verze webu
- Přidán jednoklikový přepínač tří vlajek s trvale uloženým výběrem jazyka. Přeloženo rozhraní, souhrny 70 osob, údaje, vztahy a názvy pramenů a výzkumných úkolů.
- Zdrojové zápisy, archivní přepisy, signatury a výzkumný deník zůstávají v originále. Nezměněny osoby, rodinné vazby, životní data a exportní formáty.

## 31. 12. 2026 | Jednotný datový archiv a opravený GEDCOM
- Provedena revize veřejných registrů, starších PDF a textových přepisů diagramů. Doplněny čp. v životních událostech, odhadované roky narození, mezní data úmrtí, známá místa sňatků, doložené varianty jména a dřívější rejstříková a rodinná vodítka.
- Přidáno šest vedlejších historických Walschových z W10 a oddělená starší Anna Vahanová 1868 (G5/G6), jejíž pravděpodobné úmrtí je označeno samostatně.
- Prameny, osoby a rodinné vazby rozděleny do samostatných registrů. Web i standardní GEDCOM čtou stejná data. V sekci Osoby je tabulka pokrytí životních údajů; generován GEDCOM, CSV a audit mezer.
- Sporné údaje ani žijící příbuzní nejsou vydáváni za doložené skutečnosti. Anonymní uzly jsou exportovány, aby se obě strany propojily. Testy kontrolují strukturu, vazby, zdroje a synchronizaci exportů; skutečné chování konkrétní genealogické aplikace vyžaduje kontrolní import.
- Podrobnosti viz [revize podkladů](data-audit-2026-12-31.md) a [generovaný přehled](coverage.md).

## 31. 12. 2026 | Konsolidace genealogických nálezů z 29.–31. prosince
- Porovnány dřívější výsledky s aktuálním datovým modelem a výzkumnými protokoly. Do H9 přidán dříve přečtený úmrtní zápis učitele Johanna Haschkeho (23. 10. 1819, pohřeb 25. 10., 42 let, Lungensucht), včetně přímého ARK. Odhad narození kolem 1777 není doložený křest; v GEDCOMu jde pouze o ABT 1777, nikoli přesné datum.
- Doplněn kandidátní křest Johanny Walsch 21. 5. 1792 v č. 6, rodiče Mathes a Barbara (W11), a Barbara jako pravděpodobná matka; sňatek 1789 W2. Přesný odkaz na W11, nejisté rodné příjmení Schrey (?) a možné úmrtí Mathiase 8. 4. 1836 (W12) čekají na kontrolu originálu. Nová nejistá vazba je v grafu označena, nikoli vydána za potvrzenou.
- Ze dvou předaných Excelových přepisů znovu přečteny přesné konfliktní záznamy 24. 3. a 20. 8. 1716 pro Christinu Schlögel, dceru Valentina (W13); doloženy řádky, čísla a důvody nejistoty. Kandidátní úmrtí nebylo vloženo jako jisté.
- Odděleně uložen [protokol rodiny Walsch ze Skleného č. 31](walsch-sklene-31.md) se sňatkem Josefa a Berty 1930 a sčítáním 1900 (neověřená příbuznost, chybí přesné signatury/URL); nezahrnuto do vývodu. Doplněn stav G3–G6 do samostatného protokolu Gazda. Konsolidační rozcestník: [audit nálezů 29.–31. 12.](audit-2026-12-29-31.md).

## 31. 12. 2026 | Křest Terezie Meisel z Březiny a stopa Weis ze Slatiny
- Porovnány originální sňatek H4 (12. 6. 1860), jmenný index M7-1621 (snímek 119/219) a originální křest M7-1613 (snímek 54/298, pravá strana, předposlední řádek). Terezie Meisel se narodila a byla pokřtěna 15. 11. 1838, čp. 54; otec Johann Meisel, sedlák, matka Terezie, dcera zemřelého Martina Weis (?) ze Slatiny. Věk, čp. i rodiče souhlasí s H4.
- Předběžné čtení Weis a povolání Martina vyžadují další doklad. H3 křest Adolfa 1872 uvádí u matky Terezie otce Josefa místo Johanna; totožnost matky s nevěstou H4 dosud vyžaduje kontrolu. Graf zůstává beze změny a kandidátní sourozenci z rejstříku nejsou potvrzeni. Odkazy, přepis a další kroky v [protokolu Meisel–Březina–Slatina](meisel-brezina-slatina.md). Použit přihlášený lokální Chrome, ARON nepoužit.

## 31. 12. 2026 | Oddavky Meisel–Weiß a předchozí generace
- V přihlášeném lokálním Chromu znovu přečten H3 (křest Adolfa 1872): otec matky Josef Meisl, Březina čp. 54, manželka Terezie ze Slatiny. H4 obsahuje souhlas nevěstina otce Johanna Meisela. Shoda domu a původu matky činí totožnost s Terezií 1838 silně pravděpodobnou; rozpor křestních jmen zachován.
- Doložen originál sňatku Johann Meißl (30 let, Březina 54) a Theresia Weiß (21 let, Slatina 39) dne 14. 11. 1820: MZA Brno, Roubanina, kniha 751, snímek 75/120. Otcové Gabriel Meißl, rolník, a Martin Weiß, familiant, již zemřelý. Příjmení Weiß potvrzeno.
- Křenovský oddací rejstřík M7-1623, snímek 55/112, uvádí 18. 11. 1788 Gabriel Maysel (20) a Elisabeth Weis (21), Březina 54. Originál sňatku a křest Johanna ještě chybí; Elisabeth není potvrzena jako matka Johanna.
- Podrobné přepisy a odkazy uloženy do [výzkumného protokolu](meisel-brezina-slatina.md), commit [ff01a9d](https://github.com/vhaska/rodokmen/commit/ff01a9d1ffb7121b0ffca2044d7dc9df27fc722a). Graf a archivní datový model zatím nezměněny; ARON nepoužit.

## 31. 12. 2026 | Křty Meiselových, úmrtí Martina Weiß a povinná obrazová evidence
- V originálu ověřen Johann Meisl, narození/křest 22. 6. 1791, Březina 54, rodiče Gabriel a Elisabeth rozená Weiß (M7-1612, sn. 66/343). Gabriel je silně pravděpodobně totožný s Gabrielem narozeným 27. 3. 1767 (křest 28. 3.), synem Antonia Meisela a Mariny (M7-1610, sn. 181/365). Originál sňatku 1788 zatím chybí.
- Martin Weiß, familiant, Slatina 38, zemřel 13. 7. 1812 (Roubanina 755, sn. 59/91); jeho totožnost s otcem nevěsty 1820 je silně pravděpodobná. Křest Anny Weiß 1796 (Roubanina 748, sn. 85/157) dokládá Martina, Margarethu a kmotra Gabriela Meißla z Březiny. Neprokazuje, že Margaretha byla matkou Terezie. Rozpor H3/H4 nadále evidován, graf nezměněn. [Výzkumný protokol](meisel-brezina-slatina.md).
- Zavedeno pravidlo archivace skutečných snímků nebo čitelných výřezů u všech použitých matričních dokladů. V lokálním Chrome zachyceno 10 snímků z 9 pramenů, soukromý ZIP s manifestem uložen mimo veřejný Git. Pravidlo aktualizováno v AGENTS.md. Orientační rejstříky zatím převážně jen odkazem; předchozí etapy vyžadují postupné doplnění obrazů.

## 31. 12. 2026 | Obrazové důkazy Meisel–Weiß přímo u pramenů
- Zařazeno všech devět pramenů H3, H4 a ME1–ME7 do webového katalogu a výzkumné poznámky Terezie Meislové; přesný odkaz na originál, signatura, přepis a nejistoty jsou dostupné v detailu osoby.
- Evidováno deset JPEG souborů ze soukromého archivu; v sekci Prameny je filtr „Se soukromým výřezem“. Veřejné zveřejnění nových výřezů vyžaduje souhlas příslušných archivů podle podmínek FamilySearch a Acta Publica; nejsou proto nahrány jako veřejné soubory. Starší již připojené výřezy H3/H4 nebyly měněny. Podklady jsou v samostatném webovém badatelském katalogu; graf a kanonické exporty beze změny.

## 31. 12. 2026 | Jednotný standard archivních citací a ověření práv
- Veřejný web ponechán bez ochrany přístupu heslem. Rozšířeny citace všech pramenů: devět dokladů Meisel–Weiß má archivní citace, signaturu nebo evidenční číslo, datum, číslo a polohu snímku, datum nahlédnutí a přímý odkaz. H3 má číslo knihy, archivní signatura dosud neověřena.
- V katalogu i detailu osoby je kopírovatelná citace a filtry přesných a dosud chybějících odkazů. Starší neúplné prameny jsou označeny, neověřené odkazy nejsou doplňovány. Kanonické genealogické údaje a exporty se nemění.
- Ověřeny podmínky FamilySearch, Acta Publica a kontakty příslušných archivů. Stav žádostí o souhlas k publikaci dokumentuje samostatný [protokol](publication-permissions.md); žádný nový obrazový výřez zatím nepřidán na veřejný web.

- Po kontrole nasazeného webu odpojeny také dva dříve zveřejněné výřezy H3/H4; jejich soukromé originály jsou zachovány, na webu zůstávají citace, přepisy a přesné adresy snímků. Historie Gitu zůstává zachována. Starší výřezy ostatních větví vyžadují samostatný audit.

## 31. 12. 2026 | Ověřené úmrtí Mathiase Walsche a systematický výzkum zemřelých
- V připojeném lokálním Chromu otevřena matrika zemřelých Sklené M29-2392 (1784–1856), snímky 61 (1835), 62 (1836–1837), 85 (1856) a 88 (neúplný chronologický přehled). Snímek 62, levá strana, třetí dubnový zápis: Mathias Walsch, čp. 6, zemřel 8. 4. 1836, věk 75 let, výměnkář. Věk přesně odpovídá křtu W1, dům sňatku W2; datum v zápisu zřetelné, totožnost s přímým předkem silně pravděpodobná, proto značka pravděpodobnosti zůstává. [Originál W12](https://www.familysearch.org/ark:/61903/3:1:33S7-95D5-SMT?i=61).
- Soukromý detail a levá strana zobrazení uloženy do rodokmenových souborů Walsch, bez publikace reprodukcí; citace, přepis, výzkumné otázky a GEDCOM aktualizovány. Soukromý server dosud neurčen a bez ověřeného přístupu.
- Další výzkum zaměřen na systematické dohledávání úmrtí, následně na další blízké příbuzné Štěrbových, Svobodových a dalších větví. Prioritní badatelská fronta v [výzkumu úmrtí](death-research.md). Pravidelný výzkum naplánován od 1. 1. 2027, mimo sobotu.

## 31. 12. 2026 | Další hledání úmrtí Walschových
- V dodaném přepisu M23-2330, řádek 472, č. zápisu 471, zjištěno úmrtí Anny Walschové, 30. 1. 1753, věk tři roky, otec Josef. Shoda s křtem 18. 3. 1750 a rodinou Josef/Johanna je silná; přidán samostatný sekundární pramen W14 a pravděpodobné datum, nikoli potvrzený originál. Přesný snímek a soukromý výřez dosud chybí.
- V lokálním Chromu prohlédnuty vybrané části matrik M23-2330 a M29-2392, včetně neúplného rejstříku; Anna, Josef, Barbara a Johanna zatím nespojeni s novým originálním úmrtním zápisem. Rozlišeny další možné záměny v přepisu. Rozsah a otevřené kroky v [protokolu výzkumu úmrtí](death-research.md).

## 31. 12. 2026 | Dohledání úmrtí Jana Antonína Haschkeho
- V jmenném rejstříku 130-4334, snímek 40, nalezen Jan Haschka/Haschke, rolník z Vítějevse č. 44, zemřel 20. 11. 1889. Vlastní matrika 254942, snímek 67/102, čtvrtý zápis vlevo, potvrzuje věk 71 let a pohřeb 22. 11. 1889. Dům přesně souhlasí s H3 (křest Adolfa roku 1872), věk s H5 (křest 1818). Originál a rejstřík připojeny jako H10 a H11. Identifikace je silně pravděpodobná. [Originál](https://www.familysearch.org/ark:/61903/3:1:3QS7-L9S1-VS13?i=66).
- Čtyři obrazové doklady uloženy do soukromé rodokmenové složky Haschke, veřejný web obsahuje pouze citaci, přepis a přímý odkaz. Údaj o vyznání zůstává podnětem k ověření. Další hledání se soustředí výhradně na přímé předky; již nalezení vedlejší příbuzní zůstávají v oddělené vrstvě, cílený výzkum sourozenců je odložen.

## 31. 12. 2026 | Osobní poznámky a rodinná kronika
- Rozšířena metodika o systematické zaznamenávání osobních životních detailů z každého pramene. Strukturované poznámky jsou přiřazeny přímo k ID osoby s kategorií, datem doložení, místem, zdrojem a jistotou. V detailu se zobrazují samostatně, nikoli u příbuzných; exportují se také do CSV a GEDCOMu.
- Ze stávajících pramenů H3–H10, W5, W11–W12, S1–S3, G1–G2 a K3 vytěženo 22 položek, např. katolické vyznání Jana Haschkeho 1872 a nejisté čtení z roku 1889, příčina úmrtí učitele Johanna Haschkeho, vojenská zmínka u Petra Salaje, vyznání Salajových, Gazdových a Františky Kinclové. Jde o zpřístupnění již evidovaných skutečností, nikoliv nové matriční nálezy. Žádné nové soukromé doklady ani údaje žijících osob publikovány.

## 31. 12. 2026 | Sčítací arch Haškových z roku 1921 a pamětníci
- V lokálním Chromu nalezen sčítací operát Vítějeves čp. 31, 232-kar162, DGS 100471109, snímky 114–116/515. H12 uvádí Adolfa mladšího narozeného 11. 5. 1909 ve Vítějevsi, což podporuje H2 proti H1 (1905). Vlastní matrika narození dosud chybí; alternativa zůstává evidována, GEDCOM preferuje 1909. V roce 1921 výslovně římskokatolík. Františka Svobodová narozená 5. 11. 1878, rodiště Rosíčka, soudní okres Kunštát na Moravě; rok příchodu do Vítějevse patrně 1907. H13 nevlastní dcera s příjmením Svobodová a původem Rosíčka je vodítko k rozlišení dětí a sňatků, nikoli důkaz její matky. H14 potvrzuje vlastnictví domu Adolfa a dva byty. [Snímek 115](https://www.familysearch.org/ark:/61903/3:1:3QSQ-G9VH-L8ST?view=explore).
- Uloženo devět obrazových dokladů a soukromý přepis všech deseti členů domácnosti do /Rodokmen/Haschke. Do přímého rodokmenu nebyli přidáni noví lidé, veřejný web obsahuje osobní poznámky tří doložených přímých předků, údaje o domácnosti a citace, nikoli soukromé obrázky.
- V sekci Výzkum a detailu příslušných prarodičů zaznamenány čtyři badatelské úkoly: najít pamětníky a se souhlasem zaznamenat vzpomínky, s preferencí skutečných přímých předků. Přidán filtr Moje úkoly / pamětníci. Nové ověřené datum úmrtí v tomto průchodu nenalezeno; pokračovat od nejbližších předků.

## 31. 12. 2026 | Úmrtní kandidát a sčítání 1900
- H15: v rejstříku Vítějevse nalezena Terezie Hašková, výměnkářka, č. 34, 8. 8. 1902. Původní zápis (E, s. 12) a totožnost s Terezií Meislovou zatím neověřeny; životní roky zůstávají beze změny.
- H16: sčítání 1900 potvrzuje, že Adolf Haške a Františka Svobodová byli manželé v č. 31 již 31. 12. 1900; dřívější hypotéza svatby kolem 1907 je vyloučena. D1 znovu přečten, doplněny údaje o rodičích Josefa Ducháčka; neztotožnění jmenovci v úmrtních matrikách evidováni v badatelském protokolu.
- Jednotný soukromý textový export pro rychlé odpovědi a opakované bádání doplňuje dosavadní GEDCOM/CSV. Obrazové výřezy odděleny od veřejného nasazení.

## 31. 12. 2026 | Křest Anny Ducháčkové a původ obou Ducháčkových větví
- Ve FamilySearch nalezen křest Anny 12. 7. 1774 ve Vítějevsi č. 66 (D9), otec Matěj, domkář, matka čtena Marina (nejisté čtení). Shoda domu, otce i věku s D6 umožňuje připojení ke známé Anně. Doplněna mateřská vazba, nikoli datum sňatku jejích rodičů. Kmotra čtena Marina, dcera Daniela Ducháčka; konkrétní příbuzenský vztah neprokázán.
- Kandidátní křty Jakuba 7. 4. 1738 (D10, Josef a Marina) a Matěje 3. 2. 1740 (D11, Pavel a Kateřina) uvádějí různé rodiče. Totožnost s otci ženicha a nevěsty není doložena, takže rodiče kandidátů nebyli do vývodu přidáni. Alternativní Matěj z roku 1748 zůstává k ověření. Společný předek, sňatky a úmrtí otců zatím neprokázány.
- Tři čitelné soukromé obrazové výřezy D9–D11 archivovány mimo Git. Přímé odkazy, přepisy, nejistoty a podrobnosti v [protokolu výzkumu](duchacek-1799.md). Žádný nový obrazový doklad není publikován.

## 31. 12. 2026 | Potvrzení narození Františky Svobodové a šest nových přímých předků
- H17: originální matrika narozených farnosti Sulíkov, kniha č. 807, snímek 113/247, potvrzuje narození 5. 11. 1878 v Rozsíčce č. 2. Rodiče Josef Svoboda a Františka Bednářová, prarodiče Josef Svoboda a Marie rozená Macháček, Josef Bednář a Terezie (Vavruška?). Příjmení Terezie nejisté. [Originál](https://www.mza.cz/actapublica/matrika/detail/10456?image=216000010-000253-003368-000000-000807-000000-00-B01094-01130.jp2).
- H18: sňatek jiného páru 1871 podporuje čtení Macháček. [Originál](https://www.mza.cz/actapublica/matrika/detail/3659?image=216000010-000253-003368-000000-000810-000000-00-B08624-00690.jp2). Nejistá úmrtí a nedoložení sourozenci zůstávají mimo graf. Obrazy a přepis zůstávají v soukromé Library, na webu jen citace a přepisy.
- Adolf: hlavní letopočet 1909–1937; alternativní rok 1905 z rodného listu syna zachován v detailu. Křest samostatně není prioritou, pokud je narození doloženo jiným spolehlivým dokumentem.

## 31. 12. 2026 | Sňatek Haške a Svobodová, životní meze rodičů
- [Originál H20](https://www.mza.cz/actapublica/matrika/detail/3659?image=216000010-000253-003368-000000-000810-000000-00-B08624-00810.jp2) a [rejstřík H19](https://www.mza.cz/actapublica/matrika/detail/15467?image=216000010-00253-00000000817-000-000000000-000000817-00320.jp2) doložily sňatek Adolfa Haškeho a Františky Svobodové 28. 6. 1897 v Rozsíčce, narození obou, vyznání, rolnictví, vojenskou službu ženicha a soudní povolení nezletilé nevěsty. 
- Josef Svoboda zemřel před sňatkem dcery, Františka Bednářová a Terezie Meisl ještě žily. Žádné přesné datum jejich úmrtí zatím nepotvrzeno. Kandidát Terezie 1902 zachován s nezměněnou jistotou. 
- Záznamy, citace, osobní poznámky, soukromé výřezy a přepis doplněny; kontrola rejstříků pro Josefa a sňatek rodičů zatím bez výsledku.

## 31. 12. 2026 | Svobodovi a Macháčkovi: dvojice 1824–1905/1908
- Originály [H22](https://www.mza.cz/actapublica/matrika/detail/13486?image=216000010-000253-003368-000000-000814-000000-00-00630.jp2) a [H24](https://www.mza.cz/actapublica/matrika/detail/13486?image=216000010-000253-003368-000000-000814-000000-00-00640.jp2) potvrzují přesná úmrtí Josefa Svobody (21. 1. 1905) a Marie Macháčkové (30. 12. 1908) v Rozsíčce č. 2. [H23](https://www.mza.cz/actapublica/matrika/detail/3659?image=216000010-000253-003368-000000-000810-000000-00-B08624-00570.jp2) potvrzuje jejich sňatek 16. 2. 1848, [H25](https://www.mza.cz/actapublica/matrika/detail/3656?image=216000010-000253-003368-000000-000805-000000-00-B02150-02810.jp2) narození Josefa 5. 1. 1824. Mariino narození 21. 3. 1824 v Hlubokém u Kunštátu doloženo retrospektivní poznámkou, nikoli původním rodným zápisem.
- Přidány čtyři osoby z rodičovské generace, nejasné čtení rodných příjmení výslovně označeno. Zachyceno vyznání, stav, bydliště, povolání, příčiny úmrtí a věk. Pět soukromých matričních výřezů a přepis; veřejně jen vlastní přepis a citace.
- Mladší Josef nadále zemřel před 28. 6. 1897: přesné datum zatím chybí.

## 1. 1. 2027 | Obnovení webu a pokračování Svobodových
- Po změně zdroje nasazení z větve main na GitHub Actions ručně spuštěn [workflow č. 56](https://github.com/vhaska/rodokmen/actions/runs/53057068747). Build a deploy úspěšné; po obnovení Chrome ověřen funkční web s 78 osobami a 11 generacemi. Genealogická data se při opravě neměnila.
- V původní úmrtní matrice [H26](https://www.mza.cz/actapublica/matrika/detail/3660?image=216000010-000253-003368-000000-000812-000000-00-B00151-01580.jp2), farnost Sulíkov, kniha 812, doloženo úmrtí Pavla Svobody 7. 1. 1838 a pohřeb 9. 1. 1838 v Rozsíčce č. 2, 37 let. H27 rejstřík, H25 narození syna 1824 a H23 jeho sňatek 1848 potvrzují totožnost. Doplněno povolání, konfese a nejisté čtení příčiny úmrtí.
- [H29](https://www.mza.cz/actapublica/matrika/detail/3656?image=216000010-000253-003368-000000-000805-000000-00-B02150-02640.jp2) a H28: Paul narozen a pokřtěn 27. 6. 1800 v č. 2; otec Franz Svoboda, sedlák, matka Magdalena. Narození silně pravděpodobně patří k H26; rodičovství vůči našemu předkovi zatím čeká na ověření, žádné nové uzly. H30 (1796, č. 33) uchován jen jako odlišný kandidát. V H23 znovu ověřeno, že Terezie ještě žila 16. 2. 1848.
- U mladšího Josefa a Františky Bednářové prohlédnuty další části narození, úmrtí a oddavek bez bezpečného ztotožnění; přesný rozsah v [death-research.md](death-research.md). Devět soukromých obrazových výřezů/dvoulistů a přepis archivovány mimo veřejný Git. Web a GEDCOM obsahují údaje s vlastní mírou jistoty, přímými odkazy a citacemi, bez nových skenů.

## 1. 1. 2027 | Walschovi: ověření rodného příjmení Barbary
- V samostatném [badatelském protokolu](https://github.com/vhaska/rodokmen/blob/356b12b995b9661fba8cb86cd0ea442afd68eb70/research/walsch-2027-01-01.md) zapsána opětovná kontrola originálů W2 a W11: sňatek Mathese Walsche s Barbarou 19. 7. 1789 a křest Johanny 21. 5. 1792, oba ve Skleném č. 6. Oba záznamy podporují čtení rodného příjmení Schestag (Schestagin). Totožnost Johanny s ženou učitele Haschkeho zůstává silně pravděpodobná, samostatná narození a úmrtí obou žen zatím neověřena.
- Protokol zachycuje také výběrovou kontrolu sňatků Johanny, křtu Barbary a rejstříku úmrtí Svobodových bez bezpečného výsledku. Údaje z protokolu čekají na sjednocení s osobními kartami; nezaměňovat dokumentaci postupu za změnu již doložených vazeb.

## 1. 1. 2027 | Strukturované řízení genealogického výzkumu
- Zavedeny samostatné priority, živý backlog, pravidla pramenů, evidence konkrétních snímků a jednotlivých indexovaných zápisů, plánovač s rotací větví, statistiky, diagnostika a kontrola počáteční revize. Stávající genealogická data, jejich ID a generované veřejné výstupy se nemění.
- První doložené pokusy jsou převzaty ze starších protokolů bez tvrzení, že byly celé knihy přečteny. Dokumentace: [automatizace výzkumu](../docs/research-automation.md). Historické protokoly zůstávají součástí výzkumu.

## 1. 1. 2027 | Sjednocení badatelského deníku
- Historie projektu sjednocena do věcného badatelského stylu. Nálezy, odkazy, chronologie a míra jistoty zůstávají zachovány; genealogická data se nemění.

## 1. 1. 2027 | Bednářovi a Vavruškovi v Petrově
- [H34 a H35](bednar-vavruska-1849.md): sňatek 20. 11. 1849 v Petrově, čtyři nově identifikovaní rodiče; rodná příjmení matek a vlastní životní data rodičů zůstávají otevřena.
- [H36–H39](bednarovi-umrti-1881-1891.md): Terezie Bednářová rozená Vavrušková zemřela 26. 3. 1881 (52 let), Josef Bednář 12. 7. 1891 (63 let), oba Petrov č. 5. Zápisy dokládají také data pohřbů, rodinný stav a povolání. Přímé citace a přepisy z originálů a rejstříků; obrazové doklady v soukromém archivu. Životní data a poznámky zaneseny do soukromé souhrnné databáze; veřejné osobní karty a GEDCOM zatím čekají na synchronizaci.
- Ověření kandidátního úmrtí Terezie Meislové 1902 vyžaduje knihu E, str. 12; v dostupném souboru originálů FamilySearch chybí. U mladšího Josefa Svobody nebyl v kontrolovaných částech rejstříku jednoznačný zápis. Priorita: úmrtí a věk dožití otcovské linie, poté další obtížné sňatky.

## 1. 1. 2027 | Majetkový výzkum ve Vítějevsi a Skleném
- Ve stávajících pramenech zjištěny zásadní výchozí body: H3 (10. 12. 1872, Vítějeves č. 44) výslovně označuje Jana Haške za pololáníka; H10 (20. 11. 1889, č. 44) jej pravděpodobně zachycuje jako rolníka. H16 (31. 12. 1900) a H12/H14 (16. 2. 1921) dokládají Adolfa Haške (*1872) v č. 31, roku 1921 jako majitele domu. D9 (12. 7. 1774) dokládá Matěje Ducháčka, domkáře, a jeho dceru Annu v č. 66. H1 spojuje Marii Ducháčkovou (*1910) s č. 2. Pobyt v domě sám není důkazem vlastnictví. Prioritou není pouze č. 31, ale zejména č. 44 a jeho převodní zápisy, dále č. 66 a č. 2. Přímé matriky: [H3](https://www.familysearch.org/ark:/61903/3:1:3QS7-L9S1-V94X?i=38), [H10](https://www.familysearch.org/ark:/61903/3:1:3QS7-L9S1-VS13?i=66), [D9](https://www.familysearch.org/ark:/61903/3:1:3QS7-L9S1-J469?i=14).
- V ČÚZK otevřena a výběrově prohlédnuta [indikační skica Vítějevsi](https://ags.cuzk.cz/archiv/openmap.html?typ=skicic&idrastru=CHR127018390), Národní archiv, katalogové označení 8619-1, identifikátor CHR127018390, Heinzendorf (Witěgowes), k. ú. 782645; zobrazuje lesy, zemědělské parcely a rukopisné údaje k držbě. Přesný rok a jednotlivá jména držitelů cílových usedlostí dosud neověřeny; neprohlédnut celý operát. Portál eviduje i originální mapy, císařské otisky a výkaz ploch.
- Znovu prohlédnuta [skica Skleného](https://www.mza.cz/indikacniskici/skica/detail/MOR057918350), MZA D9, sign. 0579, rok 1835, MOR057918350, Glaselsdorf, k. ú. Sklené u Svitav 748242. Potvrzeno stávající M6: čp. 16 a stavební parcela 42; v popisu přilehlé plochy No. 16 pravděpodobné čtení „Niederle Franz“, vyžaduje kontrolu parcelním protokolem. Mapa je z doby po úmrtí učitele 23. 10. 1819 a nedokládá jeho vlastnictví.
- Konkrétní archivní vodítko: Zemský archiv v Opavě, pobočka Olomouc, fond Velkostatek Svitavy (1572–1945, NAD 1829), [oficiální přehled fondů](https://www.archives.cz/web/resources/za_opava_pobocka_olomouc/zao_pobocka_olomouc_arcibiskupske_fondy_2023.pdf). [Veřejný přepis inventáře](https://cz.doczz.net/doc/168374/zobrazit-ulo%C5%BEit-pdf), str. 29/86, uvádí gruntovní knihy Skleného I. (1591–1842), II. (1810–1844) a I. (1844–1879, konskripční č. 1–36). Podle pořadí položek v přepisu pravděpodobně inv. č. 120, 121, 122, odpovídající čísla 19061, 19062, 19063; přesné archivní označení je nutné potvrdit v originálním inventáři. Prioritně dohledat folio Sklené čp. 16 v prvních dvou knihách a čp. 6 Walschových. Originální gruntovní zápisy zatím nebyly zpřístupněny ani přečteny.
- Vítějeves patřila k panství Německá Bělá (viz [historie Bělé](https://www.obec-bela.cz/obec-7/historie/historie-budov-v-obci/)); [oficiální seznam fondů SOA Hradec Králové – Zámrsk](https://vychodoceskearchivy.cz/wp-content/uploads/2022/07/Fondy_Hradec_Kralove_Zamrsk_20220715_pro_web_PUBLIKOVANO_ver36.pdf#page=5) uvádí Velkostatek Bělá nad Svitavou 1749–1850, položka 302; také Velkostatek Bystré – Bělá nad Svitavou 1592–1918, položka 310 viz [seznam 2021](https://soahradec.gov.cz/wp-content/uploads/2021/07/Fondy-Hradec_Kralove_Zamrsk_20210716_pro_web_PUBLIKOVANO_ver32.pdf#page=6). [DEMoS okres Svitavy](https://perun.fit.vutbr.cz/demos/pozemkove-knihy/okres/3609/) Vítějeves indexuje; přímé otevření blokováno neplatným certifikátem, svazky ještě nezjištěny. Po roce 1850 hledat v pozemkových knihách příslušného okresního soudu a u katastrálního pracoviště Svitavy, včetně nabývacích listin a starších vložek.
- Další krok: získat jmenné rejstříky a folia čp. 44, 31, 66, 2 a případně 34; sledovat zápisy o převodu, kupní ceně, dědictví, výměnku, lesních a polních parcelách. Vyžádat písemný operát stabilního katastru (protokoly stavebních a pozemkových parcel a seznam držitelů), porovnat jej s historickou mapou a navazujícími pozemkovými knihami. Původ rodinných pozemků ani kontinuita držby dosud nejsou prokázány. Nebyly objednány placené listiny. Současné majetkové údaje žijících osob se nezveřejňují.

## 1. 1. 2027 | Štěrbovi: úmrtí Vincence a jeho manželky
- V originálech matrik Křetín Z 405 a O 401 doloženo úmrtí Vincence Štěrby 10. 3. 1941 (narozen 16. 11. 1871 v Sychotíně) a Antonie Štěrbové, roz. Králové, 23. 2. 1936 (narozena 15. 4. 1867 v Křetíně); oba v Prostředním Poříčí č. 20. Sňatek 4. 2. 1902 potvrzuje rodiče Vincence, Fabiána a Antonii; Fabián byl tehdy již mrtvý, Antonie žila. Sňatek uvádí dům č. 41; vztah Antonie Králové k Vilémovi zatím silně pravděpodobný.
- Zaznamenány přímé citace ST3–ST6, výběrové průchody a vyloučený jmenovec. Přesná úmrtí Fabiána, Antonie a Viléma zůstávají otevřená – [protokol](sterba-2027-01-01.md).
- Zpřesněno pravidlo synchronizace kanonických dat a veřejného rodokmenu: ověřený nález se uzavírá až po kontrole jeho zobrazení na webu.

## 1. 1. 2027 | Sjednocení dosud nezveřejněných matričních faktů
- Do kanonických osobních dat a veřejných exportů doplněny dříve evidované prameny H31–H39: úmrtí Terezie Svobodové 23. 5. 1869, sňatky Svobodových 1877 a Bednářových 1849, úmrtí Bednářových 1881 a 1891 a čtyři rodiče ze sňatku 1849.
- W2 a W11 potvrzují opravu rodného příjmení Barbary Schestag (Schestagin). Doložená čtení, zdroje, životní fakta a osobní poznámky byly sjednoceny; nejisté vazby zachovány jako pravděpodobné.

## 1. 1. 2027 | Kučerovi: úmrtí Josefa v Sulkovci
- Synchronizován dříve evidovaný K5: Josef Kučera narozen 13. 7. 1870 v Damašku, zemřel 17. 1. 1945 v Sulkovci, pohřeb 20. 1. 1945, 74 let, 6 měsíců, 4 dny. Totožnost podporují jméno manželky a sňatek 6. 10. 1896. Původní rodný zápis a domovní číslo dosud ověřit.
