export type Language = 'cs' | 'de' | 'en';
export const languages = ['cs','de','en'] as const;
export type Translation = readonly [german:string,english:string];

// Czech source labels are keys: changed/unknown source wording falls back to the original.
const rows = `
Ověřování|Überprüfung|Verification
Kontrola kandidátních dat a jejich pramenů.|Überprüfung möglicher Daten und ihrer Quellen.|Review candidate dates and their sources.
tkadlec / zemědělský dělník / domkář|Weber / Landarbeiter / Häusler|weaver / agricultural labourer / cottager
Datum a místo uvedeny v úmrtním zápisu, původní rodný zápis dosud chybí.|Datum und Ort im Sterbeeintrag; Geburtseintrag fehlt noch.|Date and place recorded in the death entry; original birth record still missing.
Shoda s K2 podle manželky a přesného data sňatku.|Übereinstimmung mit K2 durch Ehefrau und genaues Heiratsdatum.|Matches K2 by wife and exact marriage date.
podsedník|Kleinbauer|smallholder
19 let při sňatku, přesné datum a místo hledat.|19 Jahre bei der Heirat; Datum und Ort prüfen.|Aged 19 at marriage; verify exact date and place.
Věk při úmrtí 74 let; odhad, nikoli rodný zápis.|74 Jahre beim Tod; Schätzung, kein Geburtseintrag.|Aged 74 at death; estimate, not a birth entry.
Vdova po Pavlu Svobodovi, 74 let.|Witwe von Paul Svoboda, 74 Jahre.|Widow of Pavel Svoboda, aged 74.
22 let při sňatku; přesné datum a místo hledat.|22 Jahre bei der Heirat; Datum und Ort prüfen.|Aged 22 at marriage; verify exact date and place.
63 let; výměnkář, příčina „marasmus“.|63 Jahre; Ausgedinger, Ursache „marasmus“.|Aged 63; retired farmer, cause “marasmus”.
21 let při sňatku; přesné datum a místo hledat.|21 Jahre bei der Heirat; Datum und Ort prüfen.|Aged 21 at marriage; verify exact date and place.
52 let; příčina pracovně „hlavnička“.|52 Jahre; Ursache vorläufig „hlavnička“ gelesen.|Aged 52; cause tentatively read as “hlavnička”.
hrnčířský dělník|Töpferarbeiter|pottery worker
Datum a místo podle pozdějších matričních dokladů.|Datum und Ort laut späteren Matrikeleinträgen.|Date and place according to later registers.
69 let, 3 měsíce, 22 dní; fibrózní plicní tuberkulóza.|69 Jahre, 3 Monate, 22 Tage; fibrotische Lungentuberkulose.|69 years, 3 months, 22 days; fibrotic pulmonary tuberculosis.
Doložen jako zemřelý|Als verstorben belegt|Recorded as deceased
Úmrtí před sňatkem syna; nejde o datum ani místo úmrtí.|Tod vor der Heirat des Sohnes; kein Todesdatum oder -ort.|Death before son’s marriage; not the date or place of death.
Doložena jako žijící|Als lebend belegt|Recorded as alive
nádenice|Tagelöhnerin|day labourer
Datum potvrzeno pozdějšími zápisy.|Datum durch spätere Einträge bestätigt.|Date confirmed by later records.
68 let, 10 měsíců, 8 dní; zápal plic.|68 Jahre, 10 Monate, 8 Tage; Lungenentzündung.|68 years, 10 months, 8 days; pneumonia.
Shodný dům č. 41 a datum sňatku před narozením; ověřit Vilémův rodný zápis.|Gleiches Haus Nr. 41 und Heirat vor Geburt; Viléms Geburtseintrag prüfen.|Same house no. 41 and marriage before birth; verify Vilém’s birth entry.
Doložená manželka Vincence v době před narozením Viléma, shodné bydliště. Mateřství ověřit vlastním rodným zápisem.|Belegte Ehefrau Vincencs vor Viléms Geburt, gleicher Wohnort. Mutterschaft durch Geburtseintrag prüfen.|Documented wife of Vincenc before Vilém’s birth, same residence. Verify maternity through his birth entry.
Matka jmenována v oddavkách; nejistý pravopis rodného příjmení.|Mutter im Heiratseintrag genannt; Schreibweise des Geburtsnamens ungewiss.|Mother named in marriage; spelling of maiden name uncertain.
Ženich 30 let, nevěsta 19 let; otec nevěsty udělil svolení.|Bräutigam 30, Braut 19; Vater der Braut stimmte zu.|Groom 30, bride 19; bride’s father consented.
Ženich svobodný, nevěsta vdova po Janu Škrobovi.|Bräutigam ledig, Braut Witwe des Jan Škrob.|Groom unmarried, bride widow of Jan Škrob.
zemř. před 4. 2. 1902|gest. vor 4.2.1902|died before 4 Feb 1902
žila 4. 2. 1902|lebte am 4.2.1902|alive 4 Feb 1902
Věk a dům odpovídají H26, ověřit sňatek.|Alter und Haus stimmen mit H26 überein; Heirat prüfen.|Age and house match H26; verify the marriage.
37 let, totožnost podporuje H23 a H25.|37 Jahre, Identität durch H23 und H25 gestützt.|37 years old, identity supported by H23 and H25.
Narození a křest (silně pravděpodobná totožnost)|Geburt und Taufe (sehr wahrscheinliche Identität)|Birth and baptism (highly probable identity)
Úmrtí Pavla Svobody 1838|Tod von Paul Svoboda 1838|Death of Pavel Svoboda 1838
Rejstřík úmrtí Pavla Svobody 1838|Sterberegisterindex Paul Svoboda 1838|Death index of Pavel Svoboda 1838
Rejstřík narození Pavla Svobody 1800|Geburtsregisterindex Paul Svoboda 1800|Birth index of Pavel Svoboda 1800
Narození Pavla Svobody 1800 – silně pravděpodobná totožnost|Geburt von Paul Svoboda 1800 – sehr wahrscheinliche Identität|Birth of Pavel Svoboda 1800 – highly probable identity
Křest stejnojmenného Pavla Svobody 1796 – odlišný kandidát|Taufe des gleichnamigen Paul Svoboda 1796 – anderer Kandidat|Baptism of the namesake Pavel Svoboda 1796 – different candidate
Doložené bydliště|Belegter Wohnort|Documented residence
Nejisté je čtení křestního jména matky, nikoliv mateřství.|Unsicher ist die Lesung des Vornamens der Mutter, nicht die Mutterschaft.|The reading of the mother’s given name is uncertain, not her maternity.
Doloženi jako rodiče Anny; datum sňatku neznámé.|Als Eltern Annas belegt; Heiratsdatum unbekannt.|Documented as Anna’s parents; marriage date unknown.

gruntovník|Hofbauer|Farmer
výměnkář|Auszügler|Retired farmer
Ostatní poznámky|Weitere Anmerkungen|Other notes
Úkol pro mě|Meine Aufgabe|My task
Moje úkoly / pamětníci|Meine Aufgaben / Zeitzeugen|My tasks / oral history
Bydliště při sčítání|Wohnort bei der Volkszählung|Residence at census
Narození (preferovaná varianta)|Geburt (bevorzugte Variante)|Birth (preferred variant)
Narození (alternativa z rodného listu syna)|Geburt (Alternative laut Geburtsurkunde des Sohnes)|Birth (alternative from son's birth certificate)
Datum souhlasí s náhrobkem; rodiště z opravené rubriky sčítání 1921, vlastní křest dosud nenalezen.|Das Datum stimmt mit dem Grabstein überein; Geburtsort aus der korrigierten Rubrik der Volkszählung 1921, eigener Taufeintrag bisher nicht gefunden.|Date agrees with the gravestone; birthplace from the corrected field of the 1921 census, original baptism not yet found.
Sčítací arch z roku 1921 podporuje náhrobek; originální matrika narození dosud chybí.|Die Volkszählung von 1921 stützt den Grabstein; der originale Geburtseintrag fehlt noch.|The 1921 census supports the gravestone; the original birth entry is still missing.
Rozporný údaj, nikoli druhé narození.|Widersprüchliche Angabe, keine zweite Geburt.|Conflicting information, not a second birth.
Sčítací arch Haškových 1921 – byt č. 1|Volkszählungsbogen der Haškas 1921 – Wohnung Nr. 1|Haška census return 1921 – household no. 1
Sčítací arch Haškových 1921 – pokračování|Volkszählungsbogen der Haškas 1921 – Fortsetzung|Haška census return 1921 – continuation
Sčítací operát domu Haškových 1921|Volkszählungsübersicht des Haška-Hauses 1921|Haška house census summary 1921
Doloženo k datu|Belegt zum Zeitpunkt|Attested on
Vyznání|Konfession|Religious affiliation
Povolání a společenský stav|Beruf und sozialer Stand|Occupation and social status
Bydliště a majetek|Wohnort und Besitz|Residence and property
Vzdělání a gramotnost|Bildung und Alphabetisierung|Education and literacy
Vojenská služba|Militärdienst|Military service
Zdraví a příčina úmrtí|Gesundheit und Todesursache|Health and cause of death
Rodinný stav|Familienstand|Marital status
Kmotři a svědci|Paten und Zeugen|Godparents and witnesses
Jméno a jazyk|Name und Sprache|Name and language
Stěhování|Umzug und Migration|Migration
Rodinná vzpomínka|Familienerinnerung|Family recollection
Rodokmen|Stammbaum|Family tree
Osoby|Personen|People
Prameny|Quellen|Sources
Časová osa|Zeitleiste|Timeline
Místa|Orte|Places
Výzkum|Forschung|Research
Historie|Verlauf|History
Jazyk|Sprache|Language
Hlavní navigace|Hauptnavigation|Main navigation
Menu|Menü|Menu
Hledat osobu|Person suchen|Search for a person
Hledat osobu…|Person suchen…|Search for a person…
Vymazat hledání|Suche löschen|Clear search
výsledků|Ergebnisse|results
Nenalezena žádná osoba.|Keine Person gefunden.|No person found.
Vedlejší|Nebenlinien|Collateral
Zobrazit vedlejší rodové linie|Nebenlinien anzeigen|Show collateral branches
Světlý režim|Heller Modus|Light mode
Tmavý režim|Dunkler Modus|Dark mode
Zapnout světlý režim|Hellen Modus aktivieren|Enable light mode
Zapnout tmavý režim|Dunklen Modus aktivieren|Enable dark mode
Detail osoby|Personendetails|Person details
Odkaz zkopírován|Link kopiert|Link copied
Kopírovat odkaz|Link kopieren|Copy link
Skrýt detail|Details ausblenden|Hide details
Zobrazit detail|Details anzeigen|Show details
Otevřené otázky a další výzkum|Offene Fragen und weitere Forschung|Open questions and further research
Životní příběh a poznámky|Lebensgeschichte und Notizen|Life story and notes
Životní události|Lebensereignisse|Life events
Sňatek / uváděný sňatek|Heirat / angegebene Heirat|Marriage / reported marriage
Rodinné vazby|Verwandtschaft|Family relationships
Další vazby zatím neevidujeme.|Weitere Beziehungen sind noch nicht erfasst.|No further relationships recorded yet.
Prameny a důkazy|Quellen und Belege|Sources and evidence
Prameny k údaji|Quellen zum Eintrag|Sources for this fact
Otevřít matriční snímek|Matrikelbild öffnen|Open register image
Otevřít celý mikrofilm|Gesamten Mikrofilm öffnen|Open full microfilm
Otevřít inventář matrik|Matrikelverzeichnis öffnen|Open register inventory
Otevřít archivní mapu|Archivkarte öffnen|Open archival map
Otevřít profil / vodítko|Profil / Hinweis öffnen|Open profile / lead
Otevřít zdroj|Quelle öffnen|Open source
Odkaz vede na celý mikrofilm, nikoli přímo na záznam.|Der Link führt zum gesamten Mikrofilm, nicht direkt zum Eintrag.|The link leads to the full microfilm, not directly to the record.
Odkaz vede na archivní inventář, nikoli na snímek matriky.|Der Link führt zum Archivinventar, nicht zum Matrikelbild.|The link leads to an archival inventory, not the register image.
Sekundární vodítko, ne důkaz z matriky.|Sekundärer Hinweis, kein Matrikelbeleg.|Secondary lead, not register evidence.
Soukromý pramen / rodinný přepis - sken nezveřejňujeme.|Private Quelle / Familienabschrift – Scan wird nicht veröffentlicht.|Private source / family transcription – scan not published.
Přesný odkaz na snímek zatím chybí.|Der genaue Bildlink fehlt noch.|The exact image link is not yet available.
Archivní snímky|Archivbilder|Archival images
Zvětšit:|Vergrößern:|Enlarge:
(nová záložka)|(neuer Tab)|(new tab)
Výřez zatím nemáme.|Noch kein Ausschnitt vorhanden.|No excerpt available yet.
Výřezy jsou uložené v soukromém archivu; originál otevřete odkazem výše.|Die Ausschnitte sind im privaten Archiv gespeichert; das Original finden Sie über den Link oben.|Excerpts are stored in the private archive; open the original using the link above.
Se soukromým výřezem|Mit privatem Ausschnitt|With private excerpt
Standardizovaná citace|Standardisierte Quellenangabe|Standardized citation
Kopírovat citaci|Quellenangabe kopieren|Copy citation
Citace zkopírována|Quellenangabe kopiert|Citation copied
Přímý odkaz na konkrétní snímek|Direktlink zum konkreten Archivbild|Direct link to the specific image
Přesný odkaz na originál je třeba doplnit|Der genaue Link zum Original muss noch ergänzt werden|Exact link to the original still needed
Kopírování se nezdařilo; označte text ručně.|Kopieren fehlgeschlagen; Text bitte manuell markieren.|Copy failed; select the text manually.
S přesným odkazem na snímek|Mit genauem Bildlink|With exact image link
Chybí přesný odkaz na snímek|Genauer Bildlink fehlt|Missing exact image link
Narození a křest Terezie Meiselové 1838|Geburt und Taufe von Theresia Meisel 1838|Birth and baptism of Terezie Meisel, 1838
Sňatek Johanna Meißla a Terezie Weißové 1820|Heirat von Johann Meißl und Theresia Weiß 1820|Marriage of Johann Meißl and Theresia Weiß, 1820
Narození a křest Johanna Meisla 1791|Geburt und Taufe von Johann Meisl 1791|Birth and baptism of Johann Meisl, 1791
Narození a křest Gabriela Meisela 1767|Geburt und Taufe von Gabriel Meisel 1767|Birth and baptism of Gabriel Meisel, 1767
Rejstřík sňatku Gabriela Maysela a Elisabeth Weisové 1788|Heiratsregister von Gabriel Maysel und Elisabeth Weis 1788|Marriage index of Gabriel Maysel and Elisabeth Weis, 1788
Úmrtí Martina Weiß 1812|Tod von Martin Weiß 1812|Death of Martin Weiß, 1812
Narození Anny Weißové 1796|Geburt von Anna Weiß 1796|Birth of Anna Weiß, 1796
Ověřit|Prüfen|Verify
Doplnit|Ergänzen|Extend
Proč to zatím není uzavřené|Warum die Frage noch offen ist|Why this is unresolved
Další krok výzkumu|Nächster Forschungsschritt|Next research step
Prameny k prohledání|Zu durchsuchende Quellen|Sources to search
Záznamy popisují průběh genealogického výzkumu a vývoje webu, nikoli data historických událostí. První dny jsou retrospektivně zrekonstruované; další změny se zapisují průběžně.|Die Einträge beschreiben den Verlauf der genealogischen Forschung und der Website-Entwicklung, nicht historische Ereignisdaten. Die ersten Tage wurden rückblickend rekonstruiert; weitere Änderungen werden fortlaufend erfasst.|Entries describe the progress of genealogical research and website development, not historical event dates. The first days were reconstructed retrospectively; later changes are recorded as they happen.
Deník v GitHubu|Tagebuch auf GitHub|Log on GitHub
Související změna v GitHubu|Zugehörige Änderung auf GitHub|Related change on GitHub
Přehled historických osob v jednotlivých rodových větvích.|Übersicht historischer Personen nach Familienzweig.|Overview of historical people by family branch.
Matriční záznamy, rodinné doklady a historické mapy.|Matrikeleinträge, Familiendokumente und historische Karten.|Register records, family documents and historical maps.
Doložené a uváděné životní události.|Belegte und angegebene Lebensereignisse.|Documented and reported life events.
Obce spojené s historií našich rodů.|Orte, die mit unserer Familiengeschichte verbunden sind.|Places associated with our family history.
Průběh genealogického bádání, nové nálezy a vývoj rodokmenu.|Verlauf der genealogischen Forschung, neue Funde und Entwicklung des Stammbaums.|Progress of genealogical research, new findings and family tree development.
Otázky, které čekají na ověření.|Fragen, die noch geprüft werden müssen.|Questions awaiting verification.
Filtrovat rod|Familie filtern|Filter family
Všechny rody|Alle Familien|All families
osob|Personen|people
vedlejší|Nebenlinie|collateral
Typ pramene|Quellentyp|Source type
Všechny prameny|Alle Quellen|All sources
Matriky|Matrikeln|Registers
Rodinné doklady|Familiendokumente|Family documents
Rejstříky|Registerverzeichnisse|Indexes
Historické mapy|Historische Karten|Historical maps
S archivním snímkem|Mit Archivbild|With archival image
pramenů|Quellen|sources
Najít na mapě|Auf der Karte finden|Find on map
Rodová větev výzkumu|Forschungszweig|Research branch
otevřených úkolů|offene Aufgaben|open tasks
Další vodítka z dosavadního výzkumu|Weitere Hinweise aus der bisherigen Forschung|Further leads from previous research
Jak číst důkazy|So lesen Sie die Belege|How to read the evidence
Barva karty označuje evidenci k osobě, barva čáry evidenci k příbuzenské vazbě. Zelená osoba tedy nemusí být potvrzeným přímým předkem, pokud je návaznost nejistá. Otevřený úkol neznamená automaticky zpochybnění celé osoby; může se týkat pouze jména, data, chybějícího odkazu nebo rozšíření větve. Návrhy dalšího výzkumu nejsou nové archivní nálezy.|Die Kartenfarbe kennzeichnet die Belege zur Person, die Linienfarbe die Belege zur Verwandtschaft. Eine grüne Person ist daher bei unsicherer Verbindung nicht unbedingt ein bestätigter direkter Vorfahr. Eine offene Aufgabe stellt nicht automatisch die gesamte Person infrage; sie kann nur einen Namen, ein Datum, einen fehlenden Link oder die Erweiterung des Zweigs betreffen. Forschungsvorschläge sind keine neuen Archivfunde.|Card color indicates evidence for a person; line color indicates evidence for the relationship. A green person may therefore not be a confirmed direct ancestor if the connection is uncertain. An open task does not automatically call the whole person into question; it may concern only a name, date, missing link or branch extension. Research proposals are not new archival findings.
Haškovi|Familie Haška|Haška family
Ducháčkovi|Familie Ducháček|Ducháček family
Salajovi|Familie Salaj|Salaj family
Kučerovi a Peterkovi|Familien Kučera und Peterka|Kučera and Peterka families
Gazdovi / Jakdovi|Familie Gazda / Jakda|Gazda / Jakda family
Štěrbovi|Familie Štěrba|Štěrba family
Současná generace|Heutige Generation|Current generation
Doloženo v prameni|Durch Quelle belegt|Documented in source
Pravděpodobné|Wahrscheinlich|Probable
K ověření|Zu prüfen|Needs verification
Rodinný doklad / údaj|Familiendokument / Angabe|Family document / information
Rodič|Elternteil|Parent
Partner / partnerka|Partner / Partnerin|Partner
Dítě|Kind|Child
Sourozenec / polosourozenec|Geschwister / Halbgeschwister|Sibling / half-sibling
Zobrazit předky:|Vorfahren anzeigen:|Show ancestors:
Soukromá osoba|Private Person|Private person
Místo neznámé|Ort unbekannt|Place unknown
Některý údaj nebo vazba potřebuje ověření (viz detail)|Eine Angabe oder Verbindung muss geprüft werden (siehe Details)|A fact or relationship needs verification (see details)
Společný bod rodičovské vazby (nikoli datum události)|Gemeinsamer Elternknoten (kein Ereignisdatum)|Shared parental junction (not an event date)
Svislá časová osa|Vertikale Zeitleiste|Vertical timeline
Bez data|Ohne Datum|Undated
Vazby|Verbindungen|Relationships
Výška = délka života · společný bod = rodiče · přerušované karty = neúplná data|Höhe = Lebensdauer · Knoten = Eltern · gestrichelte Karten = unvollständige Daten|Height = lifespan · junction = parents · dashed cards = incomplete dates
Celý rodokmen|Gesamter Stammbaum|Entire family tree
Mateřská i otcovská větev|Mütterliche und väterliche Linie|Maternal and paternal branches
Po matce|Mütterlicherseits|Maternal side
Po otci|Väterlicherseits|Paternal side
Dědeček po matce|Großvater mütterlicherseits|Maternal grandfather
Babička po matce|Großmutter mütterlicherseits|Maternal grandmother
Dědeček po otci|Großvater väterlicherseits|Paternal grandfather
Babička po otci|Großmutter väterlicherseits|Paternal grandmother
Celý strom|Gesamter Baum|Entire tree
Děda · matka|Opa · Mutter|Grandpa · mother
Babi · matka|Oma · Mutter|Grandma · mother
Děda · otec|Opa · Vater|Grandpa · father
Babi · otec|Oma · Vater|Grandma · father
Gazdovi|Familie Gazda|Gazda family
Kučerovi|Familie Kučera|Kučera family
Salajovi / Szalay|Familie Salaj / Szalay|Salaj / Szalay family
Tomáš Salaj (vedlejší větev)|Tomáš Salaj (Nebenlinie)|Tomáš Salaj (collateral branch)
Ovládání rodokmenu|Stammbaumsteuerung|Family tree controls
Předchozí zobrazení|Vorherige Ansicht|Previous view
Zpět|Zurück|Back
Vyberte rodovou větev|Familienzweig auswählen|Choose family branch
Osobní větev|Persönliche Linie|Personal branch
Rodová větev|Familienzweig|Family branch
Rodiče|Eltern|Parents
Prarodiče|Großeltern|Grandparents
Další rodové linie|Weitere Familienzweige|Other family branches
Počet generací|Anzahl der Generationen|Number of generations
3 generace|3 Generationen|3 generations
4 generace|4 Generationen|4 generations
5 generací|5 Generationen|5 generations
7 generací|7 Generationen|7 generations
Všechny gen.|Alle Gen.|All gen.
Zobrazení rodokmenu podle časové osy|Stammbaum nach Zeitleiste anzeigen|Display family tree by timeline
Přepnout klasický strom / časovou osu|Klassischer Baum / Zeitleiste umschalten|Toggle classic tree / timeline
Počet osob a generací ve viditelné větvi|Anzahl der Personen und Generationen im sichtbaren Zweig|Number of people and generations in the visible branch
gen.|Gen.|gen.
Legenda a ovládání plátna|Legende und Steuerung|Legend and canvas controls
Legenda jistoty osob a rodinných vazeb|Legende zur Sicherheit von Personen und Verbindungen|Legend for confidence in people and relationships
Legenda|Legende|Legend
Zavřít legendu|Legende schließen|Close legend
Doloženo|Belegt|Documented
Rodinný údaj|Familienangabe|Family information
Nejisté|Unsicher|Uncertain
Partneři|Partner|Partners
Otevřená otázka v detailu|Offene Frage in den Details|Open question in details
Posouvejte plátno, kolečkem přibližujte. Kliknutím na jméno zobrazíte jeho přímé předky.|Fläche verschieben, mit dem Mausrad zoomen. Ein Klick auf einen Namen zeigt die direkten Vorfahren.|Pan the canvas, scroll to zoom. Click a name to show their direct ancestors.
Export|Export|Export
Přímí předci|Direkte Vorfahren|Direct ancestors
Klasický strom · SVG|Klassischer Baum · SVG|Classic tree · SVG
Viditelný graf · SVG|Sichtbarer Baum · SVG|Visible tree · SVG
Data nezveřejněna|Daten nicht veröffentlicht|Data not published
Pouze doložená zmínka|Nur belegte Erwähnung|Documented mention only
Křest · délka života neznámá|Taufe · Lebensdauer unbekannt|Baptism · lifespan unknown
Pouze úmrtí|Nur Tod|Death only
Úmrtí před uvedeným rokem|Tod vor dem angegebenen Jahr|Death before stated year
Odhad narození · úmrtí neznámé|Geschätzte Geburt · Tod unbekannt|Estimated birth · death unknown
Úmrtí neznámé|Tod unbekannt|Death unknown
Pouze století · poloha orientační|Nur Jahrhundert · ungefähre Position|Century only · approximate position
Narození i úmrtí v témže roce|Geburt und Tod im selben Jahr|Birth and death in the same year
Bez dat pro časové umístění|Keine Datierung möglich|No dates for timeline placement
sedlák|Bauer|Farmer
učitel|Lehrer|Teacher
pololáník|Halbhüfner|Half-hide farmer
rolník|Landwirt|Farmer
domkář|Häusler|Cottager
Datum z úmrtní matriky; vlastní rodný zápis ještě neověřen.|Datum aus der Sterbematrikel; eigener Geburtseintrag noch nicht bestätigt.|Date from death register; original birth entry not yet verified.
obuvník / čtvrtláník|Schuhmacher / Viertelhüfner|Shoemaker / quarter-hide farmer
sklenář|Glaser|Glazier
zdravotní sestra|Krankenschwester|Nurse
tkadlec|Weber|Weaver
obuvnický pomocník / dělník|Schuhmachergehilfe / Arbeiter|Shoemaker's assistant / laborer
dělnice ve tkalcovské továrně|Arbeiterin in einer Weberei|Textile factory worker
úředník|Beamter / Angestellter|Clerk
podruh|Einlieger|Lodger / landless laborer
chalupník|Kleinbauer|Smallholder
Sňatek|Heirat|Marriage
Křest|Taufe|Baptism
Úmrtí|Tod|Death
Pohřeb|Bestattung|Burial
Křest (silně pravděpodobná totožnost)|Taufe (Identität sehr wahrscheinlich)|Baptism (identity highly probable)
Sňatek (silně pravděpodobná totožnost)|Heirat (Identität sehr wahrscheinlich)|Marriage (identity highly probable)
Narození a křest|Geburt und Taufe|Birth and baptism
Narození|Geburt|Birth
Narození (doklad)|Geburt (Dokument)|Birth (document)
Narození (náhrobek)|Geburt (Grabstein)|Birth (gravestone)
Křest (pravděpodobný)|Taufe (wahrscheinlich)|Baptism (probable)
Narození a křest (velmi pravděpodobné)|Geburt und Taufe (sehr wahrscheinlich)|Birth and baptism (highly probable)
současnost|Gegenwart|Present day
mateřská větev|mütterliche Linie|maternal branch
otcovská větev|väterliche Linie|paternal branch
Výchozí osoba|Ausgangsperson|Starting person
Matka|Mutter|Mother
Otec|Vater|Father
Původní české znění|Tschechischer Originaltext|Original Czech text
Archivní přepisy a výzkumné záznamy jsou v původním znění.|Archivabschriften und Forschungsaufzeichnungen bleiben im Originalwortlaut.|Archival transcriptions and research records remain in their original wording.
Rodokmen – Haškovi a spřízněné rody|Stammbaum – Familie Haška und verwandte Familien|Family tree – Haška and related families
`;
export const translations = Object.fromEntries(rows.trim().split('\n').map(line => {
 const [key,de,en] = line.split('|'); return [key,[de,en]];
})) as Record<string,Translation>;
export function translate(lang:Language,value:string):string {
 return lang==='cs'?value:translations[value]?.[lang==='de'?0:1]??value;
}
export function localYears(lang:Language,value:string):string{
 if(lang==='cs')return value;
 return translate(lang,value).replace(/\bzemřel[ay]?\b/g,lang==='de'?'gestorben':'died').replace(/\bdoložen[ay]?\b/g,lang==='de'?'belegt':'documented').replace(/křest/g,lang==='de'?'Taufe':'baptism').replace(/\bnar\./g,lang==='de'?'geb.':'born').replace(/\basi\b/g,lang==='de'?'ca.':'c.').replace(/před/g,lang==='de'?'vor':'before').replace(/(\d+)\. století/g,lang==='de'?'$1. Jahrhundert':'$1th century');
}
export function localTimelineNote(lang:Language,value:string):string {
 return lang==='cs'?value:translate(lang,value).replace(/ let$/,lang==='de'?' Jahre':' years');
}
export function localPlace(lang:Language,value:string):string {
 if(lang==='cs')return value;
 return value.replace(/ č\. ?/g,lang==='de'?' Nr. ':' no. ').replace(/^oblast /,lang==='de'?'Region ':'area of ');
}

const relationshipRows = `
Věk 71 let; rolník, příčina „záduch“. Shodný dům s H3.|71 Jahre; Landwirt, Ursache „záduch“ (Atemnot). Dasselbe Haus wie H3.|Aged 71; farmer, cause “záduch” (breathing difficulty). Same house as H3.
Úmrtí a pohřeb Jana Haschkeho 1889|Tod und Bestattung von Jan Haschke 1889|Death and burial of Jan Haschke 1889
Rejstřík úmrtí Jana Haschkeho 1889|Sterberegister-Index von Jan Haschke 1889|Death index of Jan Haschke 1889
Věk 42 let; příčina Lungensucht.|Alter 42 Jahre; Ursache Lungensucht.|Aged 42; cause Lungensucht.
Kandidátní křest 1792 jmenuje Barbaru; totožnost s matkou z H5 ověřit.|Die mögliche Taufe 1792 nennt Barbara; Identität mit der Mutter aus H5 prüfen.|The candidate baptism in 1792 names Barbara; verify identity with the mother from H5.
Totožnost dvojice s rodiči z kandidátního křtu 1792 je silně pravděpodobná.|Identität des Paares mit den Eltern in der möglichen Taufe 1792 ist sehr wahrscheinlich.|Identity of the couple with the parents in the candidate baptism of 1792 is highly probable.
Křest W1 dokládá rodiče Mathiase 1761; identitu s otcem Johanny podporují dům, křest Apollonie a kandidátní křest Johanny W11.|Taufe W1 belegt die Eltern des Mathias 1761; Haus, Taufe Apollonias und mögliche Taufe Johannas W11 stützen die Identität mit Johannas Vater.|Baptism W1 documents the parents of Mathias in 1761; house, Apollonia’s baptism and candidate baptism W11 support identity with Johanna’s father.
Úmrtí a pohřeb učitele Johanna Haschkeho|Tod und Bestattung des Lehrers Johann Haschke|Death and burial of schoolteacher Johann Haschke
Kandidátní křest Johanny Walschové 1792|Mögliche Taufe der Johanna Walsch 1792|Candidate baptism of Johanna Walsch 1792
Úmrtí Mathiase Walsche 1836|Tod des Mathias Walsch 1836|Death of Mathias Walsch 1836
Úmrtí (silně pravděpodobná totožnost)|Tod (sehr wahrscheinliche Identität)|Death (highly probable identification)
Rozpor v přepisech Christiny Schlögel 1716|Widerspruch in Abschriften zu Christina Schlögel 1716|Conflict in Christina Schlögel transcriptions 1716
Nepřipojená rodina Walsch ze Skleného č. 31|Nicht verknüpfte Familie Walsch aus Sklené Nr. 31|Unconnected Walsch family from Sklené no. 31
Věk v přepisu 50 let, podle křtu 49 let a 10 měsíců.|Alter laut Abschrift 50 Jahre, laut Taufe 49 Jahre und 10 Monate.|Age in transcription 50 years, according to baptism 49 years and 10 months.
Nevěsta Barbara, 24 let; ženich Mathes, 26 let.|Braut Barbara, 24 Jahre; Bräutigam Mathes, 26 Jahre.|Bride Barbara, 24; groom Mathes, 26.
Otec jmenován v přepisu sňatku; konkrétní identita staršího Andrease zůstává otevřená.|Vater in Heiratsabschrift genannt; genaue Identität des älteren Andreas bleibt offen.|Father named in marriage transcription; exact identity of the elder Andreas remains unresolved.
Otec jmenován v přepisu sňatku.|Vater in Heiratsabschrift genannt.|Father named in marriage transcription.
Křest W1 přímo dokládá rodiče Mathiase 1761; identita s otcem Johanny 1818 je podložená shodou jména, domu a dalšího křtu, nikoli jejím vlastním křtem.|Taufe W1 belegt die Eltern des Mathias 1761 direkt; die Identität mit Johannas Vater 1818 wird durch Name, Haus und eine weitere Taufe gestützt, nicht durch ihre eigene Taufe.|Baptism W1 directly documents Mathias's parents in 1761; identity with Johanna's father in 1818 is supported by matching name, house and another baptism, not her own baptism.
Křest W1 jmenuje matku Johannu, sňatek W4 uvádí její rodné příjmení. Jde o silně pravděpodobnou identitu s rodiči Mathiase známého z H5.|Taufe W1 nennt Mutter Johanna, Heirat W4 ihren Geburtsnamen. Die Identität mit den Eltern des aus H5 bekannten Mathias ist sehr wahrscheinlich.|Baptism W1 names mother Johanna, marriage W4 gives her maiden name. Identity with the parents of Mathias known from H5 is highly probable.
Totožnost Jana z roku 1872 s Janem Antonínem 1818 je silně pravděpodobná.|Identität des Jan von 1872 mit Jan Antonín 1818 sehr wahrscheinlich.|Identity of Jan from 1872 with Jan Antonín from 1818 is highly probable.
Nejisté je čtení jména, nikoli existence matky.|Unsicher ist die Lesung des Namens, nicht die Existenz der Mutter.|The reading of the name is uncertain, not the existence of the mother.
Rodinný soupis; vlastní křest Marie chybí.|Familienzusammenstellung; eigene Taufe von Marie fehlt.|Family compilation; Marie's own baptism is missing.
Shoda rodičů ve sňatcích 1868 a 1896; křest Josefa ještě hledáme.|Eltern stimmen in den Heiraten 1868 und 1896 überein; Josefs Taufe wird noch gesucht.|Parents match in the 1868 and 1896 marriages; Josef's baptism is still being sought.
Rodné příjmení matky nejisté.|Geburtsname der Mutter unsicher.|Mother's maiden name uncertain.
Čtení rodného příjmení nejisté.|Lesung des Geburtsnamens unsicher.|Reading of maiden name uncertain.
Přepis matriky Skleného, nikoli originální snímek.|Abschrift der Matrikel von Sklené, kein Originalbild.|Transcription of Sklené register, not an original image.
Přípis uvádí vdovu Annu, pravděpodobně Fuzia.|Nachtrag nennt die Witwe Anna, wahrscheinlich Fuzia.|Annotation names widow Anna, probably Fuzia.
`;
for(const row of relationshipRows.trim().split('\n')){const [key,de,en]=row.split('|');translations[key]=[de,en];}
translations['Maminka']=['Mutter','Mother'];
translations['Tatínek']=['Vater','Father'];

Object.assign(translations, {
  "Rodný list Adolfa (1934)": [
    "Geburtsurkunde Adolf (1934)",
    "Adolf's birth certificate (1934)"
  ],
  "Rodinný náhrobek Haškových": [
    "Familiengrab der Haškas",
    "Haška family gravestone"
  ],
  "Narození a křest Adolfa Haške": [
    "Geburt und Taufe von Adolf Haške",
    "Birth and baptism of Adolf Haške"
  ],
  "Sňatek Johanna Haschke a Theresie": [
    "Heirat von Johann Haschke und Theresie",
    "Marriage of Johann Haschke and Theresie"
  ],
  "Křest Johanna Antona Haschke": [
    "Taufe von Johann Anton Haschke",
    "Baptism of Johann Anton Haschke"
  ],
  "Rejstřík křtů Haschke – Staré Město": [
    "Taufindex Haschke – Staré Město",
    "Haschke baptism index – Staré Město"
  ],
  "Křest Anny Haschke 1723": [
    "Taufe von Anna Haschke 1723",
    "Baptism of Anna Haschke 1723"
  ],
  "Křest Marie Haschke 1725": [
    "Taufe von Maria Haschke 1725",
    "Baptism of Maria Haschke 1725"
  ],
  "Křest Mathiase Walsche 1761": [
    "Taufe von Mathias Walsch 1761",
    "Baptism of Mathias Walsch 1761"
  ],
  "Sňatek Mathese Walsche a Barbary 1789": [
    "Heirat von Mathes Walsch und Barbara 1789",
    "Marriage of Mathes Walsch and Barbara 1789"
  ],
  "Křest Apollonie Walsch 1803": [
    "Taufe von Apollonie Walsch 1803",
    "Baptism of Apollonie Walsch 1803"
  ],
  "Přepis oddavek: Josef Walsch a Johanna Fuchs (1750)": [
    "Heiratsabschrift: Josef Walsch und Johanna Fuchs (1750)",
    "Marriage transcription: Josef Walsch and Johanna Fuchs (1750)"
  ],
  "Přepis křtu Josefa Walsche (1725)": [
    "Taufabschrift Josef Walsch (1725)",
    "Baptism transcription: Josef Walsch (1725)"
  ],
  "Přepis úmrtí Josefa Walsche (1775)": [
    "Sterbeabschrift Josef Walsch (1775)",
    "Death transcription: Josef Walsch (1775)"
  ],
  "Přepis oddavek: Mathes Walsch a Christina Schlögel (1718)": [
    "Heiratsabschrift: Mathes Walsch und Christina Schlögel (1718)",
    "Marriage transcription: Mathes Walsch and Christina Schlögel (1718)"
  ],
  "Přepis úmrtí – starší Walschovi a Schlögelovi": [
    "Sterbeabschriften – ältere Walsch und Schlögel",
    "Death transcriptions – older Walsch and Schlögel families"
  ],
  "Přepis oddavek – dva Andreasové Walschové": [
    "Heiratsabschriften – zwei Männer namens Andreas Walsch",
    "Marriage transcriptions – two men named Andreas Walsch"
  ],
  "Přepis křtů – rodiny Walsch a Schlögel": [
    "Taufabschriften – Familien Walsch und Schlögel",
    "Baptism transcriptions – Walsch and Schlögel families"
  ],
  "Sňatek Josefa Ducháčka a Leopoldiny Janků": [
    "Heirat von Josef Ducháček und Leopoldina Janků",
    "Marriage of Josef Ducháček and Leopoldina Janků"
  ],
  "Křest Josefa Ducháčka": [
    "Taufe von Josef Ducháček",
    "Baptism of Josef Ducháček"
  ],
  "Sňatek Josefa Ducháčka a Veroniky Kovářové": [
    "Heirat von Josef Ducháček und Veronika Kovářová",
    "Marriage of Josef Ducháček and Veronika Kovářová"
  ],
  "Sňatek Jakuba Ducháčka a Kateřiny Kovářové": [
    "Heirat von Jakub Ducháček und Kateřina Kovářová",
    "Marriage of Jakub Ducháček and Kateřina Kovářová"
  ],
  "Sňatek Daniela a Anny Ducháčkových": [
    "Heirat von Daniel und Anna Ducháček",
    "Marriage of Daniel and Anna Ducháček"
  ],
  "Křest Daniela Ducháčka": [
    "Taufe von Daniel Ducháček",
    "Baptism of Daniel Ducháček"
  ],
  "Jmenný rejstřík křtů 1670–1834": [
    "Namensindex der Taufen 1670–1834",
    "Baptism name index 1670–1834"
  ],
  "Sňatek Petra Salaje a Veroniky Kuraňové": [
    "Heirat von Petr Salaj und Veronika Kuraňová",
    "Marriage of Petr Salaj and Veronika Kuraňová"
  ],
  "Křest Pétera Szalaye": [
    "Taufe von Péter Szalay",
    "Baptism of Péter Szalay"
  ],
  "Křest Tomáše Salaje": [
    "Taufe von Tomáš Salaj",
    "Baptism of Tomáš Salaj"
  ],
  "Rodinné matriční doklady Salajových a Kučerových": [
    "Familienurkunden der Salaj und Kučera",
    "Salaj and Kučera family vital records"
  ],
  "Narození a křest Anny Gazdové": [
    "Geburt und Taufe von Anna Gazdová",
    "Birth and baptism of Anna Gazdová"
  ],
  "Sňatek Michala Gazdy a Anny Vahanové": [
    "Heirat von Michal Gazda und Anna Vahanová",
    "Marriage of Michal Gazda and Anna Vahanová"
  ],
  "Narození a křest Michala Gazdy 1864": [
    "Geburt und Taufe von Michal Gazda 1864",
    "Birth and baptism of Michal Gazda 1864"
  ],
  "Narození a křest Anny Vahanové 1870": [
    "Geburt und Taufe von Anna Vahanová 1870",
    "Birth and baptism of Anna Vahanová 1870"
  ],
  "Starší stejnojmenná dcera Vahanových 1868": [
    "Ältere gleichnamige Tochter der Vahan 1868",
    "Older namesake daughter of the Vahan family 1868"
  ],
  "Úmrtí starší Anny Vahanové 1869": [
    "Tod der älteren Anna Vahanová 1869",
    "Death of the elder Anna Vahanová 1869"
  ],
  "Sňatek Jána Szalaye a Márie Piszonyové": [
    "Heirat von Ján Szalay und Mária Piszonyová",
    "Marriage of Ján Szalay and Mária Piszonyová"
  ],
  "Možný křest Jána Szalaye": [
    "Mögliche Taufe von Ján Szalay",
    "Possible baptism of Ján Szalay"
  ],
  "Sňatek Matyáše Szalaje a Márie Vipariny": [
    "Heirat von Matyáš Szalaj und Mária Viparina",
    "Marriage of Matyáš Szalaj and Mária Viparina"
  ],
  "Možný křest Matyáše Szalaje": [
    "Mögliche Taufe von Matyáš Szalaj",
    "Possible baptism of Matyáš Szalaj"
  ],
  "Sňatek Františka Kučery a Josefy Peterkové": [
    "Heirat von František Kučera und Josefa Peterková",
    "Marriage of František Kučera and Josefa Peterková"
  ],
  "Sňatek Josefa Kučery a Josefy Krčilové": [
    "Heirat von Josef Kučera und Josefa Krčilová",
    "Marriage of Josef Kučera and Josefa Krčilová"
  ],
  "Sňatek Václava Kučery a Františky Kinclové": [
    "Heirat von Václav Kučera und Františka Kinclová",
    "Marriage of Václav Kučera and Františka Kinclová"
  ],
  "Rodinná linie Štěrbových": [
    "Familienlinie Štěrba",
    "Štěrba family line"
  ],
  "Starší sňatky Štěrbových – vodítka": [
    "Ältere Heiraten der Štěrba – Hinweise",
    "Earlier Štěrba marriages – leads"
  ],
  "WikiTree – vodítka Szalay": [
    "WikiTree – Hinweise zu Szalay",
    "WikiTree – Szalay leads"
  ],
  "Rodinný přehled – propojení obou stran": [
    "Familienübersicht – Verbindung beider Seiten",
    "Family overview – linking both sides"
  ],
  "Vítějeves – originální mapa 1": [
    "Vítějeves – Originalkarte 1",
    "Vítějeves – original map 1"
  ],
  "Vítějeves – originální mapa 2": [
    "Vítějeves – Originalkarte 2",
    "Vítějeves – original map 2"
  ],
  "Vítějeves – originální mapa 3": [
    "Vítějeves – Originalkarte 3",
    "Vítějeves – original map 3"
  ],
  "Vítějeves – císařský povinný otisk I + VI": [
    "Vítějeves – kaiserlicher Pflichtabdruck I + VI",
    "Vítějeves – imperial mandatory copy I + VI"
  ],
  "Vítějeves – císařský povinný otisk III": [
    "Vítějeves – kaiserlicher Pflichtabdruck III",
    "Vítějeves – imperial mandatory copy III"
  ],
  "Sklené – indikační skica, čp. 16": [
    "Sklené – Indikationsskizze, Haus Nr. 16",
    "Sklené – cadastral sketch, house no. 16"
  ],
  "Návaznost Mathiase Walsche na Johannu Haschke": [
    "Verbindung von Mathias Walsch zu Johanna Haschke",
    "Link between Mathias Walsch and Johanna Haschke"
  ],
  "Rozlišit dva Andrease Walsche": [
    "Zwei Männer namens Andreas Walsch unterscheiden",
    "Distinguish the two men named Andreas Walsch"
  ],
  "Ověřit životní data rodiny Schlögel": [
    "Lebensdaten der Familie Schlögel prüfen",
    "Verify life dates of the Schlögel family"
  ],
  "Původ Johanny Fuchs z Hradce nad Svitavou": [
    "Herkunft von Johanna Fuchs aus Hradec nad Svitavou",
    "Origins of Johanna Fuchs from Hradec nad Svitavou"
  ],
  "Rozpor v datu narození Adolfa Haške": [
    "Widerspruch beim Geburtsdatum von Adolf Haške",
    "Discrepancy in Adolf Haške's birth date"
  ],
  "Totožnost Johanna Antona Haschke a Jana Haške": [
    "Identität von Johann Anton Haschke und Jan Haške",
    "Identity of Johann Anton Haschke and Jan Haške"
  ],
  "Rodiče a původ Terezie Meislové": [
    "Eltern und Herkunft von Terezie Meislová",
    "Parents and origins of Terezie Meislová"
  ],
  "Původ učitele Johanna Haschke": [
    "Herkunft des Lehrers Johann Haschke",
    "Origins of the teacher Johann Haschke"
  ],
  "Sňatek Adolfa a Františky Svobodové": [
    "Heirat von Adolf und Františka Svobodová",
    "Marriage of Adolf and Františka Svobodová"
  ],
  "Rodiče Marie Ducháčkové (*1910)": [
    "Eltern von Marie Ducháčková (*1910)",
    "Parents of Marie Ducháčková (born 1910)"
  ],
  "Křest Leopoldiny Janků a její předci": [
    "Taufe von Leopoldina Janků und ihre Vorfahren",
    "Baptism of Leopoldina Janků and her ancestors"
  ],
  "Jméno Danielovy matky (Marina?)": [
    "Name von Daniels Mutter (Marina?)",
    "Name of Daniel's mother (Marina?)"
  ],
  "Křest Jakuba Ducháčka kolem roku 1805": [
    "Taufe von Jakub Ducháček um 1805",
    "Baptism of Jakub Ducháček around 1805"
  ],
  "Přesné narození Anny Ducháčkové": [
    "Genaues Geburtsdatum von Anna Ducháčková",
    "Exact birth date of Anna Ducháčková"
  ],
  "Číslo domu Františka Kováře": [
    "Hausnummer von František Kovář",
    "House number of František Kovář"
  ],
  "Nepotvrzené datum úmrtí Josefa Ducháčka (*1847)": [
    "Unbestätigtes Todesdatum von Josef Ducháček (*1847)",
    "Unconfirmed death date of Josef Ducháček (born 1847)"
  ],
  "Vlastní křest Veroniky Kovářové": [
    "Eigene Taufe von Veronika Kovářová",
    "Baptism of Veronika Kovářová"
  ],
  "Je Ján Szalay narozený roku 1800 správný předek?": [
    "Ist der 1800 geborene Ján Szalay der richtige Vorfahr?",
    "Is Ján Szalay born in 1800 the correct ancestor?"
  ],
  "Je Matyášův křest 1769 správný?": [
    "Ist die Taufe von Matyáš 1769 die richtige?",
    "Is the 1769 baptism of Matyáš the correct one?"
  ],
  "Křest Petra Salaje a rodiče Ján a Mária": [
    "Taufe von Petr Salaj und Eltern Ján und Mária",
    "Baptism of Petr Salaj and parents Ján and Mária"
  ],
  "Rodiče Veroniky Kuraňové": [
    "Eltern von Veronika Kuraňová",
    "Parents of Veronika Kuraňová"
  ],
  "Totožnost Anny Gyzdové / Gazdové a vdovy ze sňatku 1923": [
    "Identität von Anna Gyzdová / Gazdová und der Witwe der Heirat 1923",
    "Identity of Anna Gyzdová / Gazdová and the widow in the 1923 marriage"
  ],
  "Návaznost na rodiče Michala Gazdy a Anny Vahanové": [
    "Verbindung zu den Eltern von Michal Gazda und Anna Vahanová",
    "Link to the parents of Michal Gazda and Anna Vahanová"
  ],
  "Návaznost Josefa Kučery na Václava a Františku": [
    "Verbindung von Josef Kučera zu Václav und Františka",
    "Link between Josef Kučera and Václav and Františka"
  ],
  "Rodné příjmení Kateřiny (Soblasa?)": [
    "Geburtsname von Kateřina (Soblasa?)",
    "Maiden name of Kateřina (Soblasa?)"
  ],
  "Rodné příjmení Kateřiny (Vít?) a Kamenec": [
    "Geburtsname von Kateřina (Vít?) und Kamenec",
    "Maiden name of Kateřina (Vít?) and Kamenec"
  ],
  "Rodiče Josefy Peterkové (*1907)": [
    "Eltern von Josefa Peterková (*1907)",
    "Parents of Josefa Peterková (born 1907)"
  ],
  "Originál sňatku Františka Kučery a Josefy Peterkové (1930)": [
    "Original der Heirat von František Kučera und Josefa Peterková (1930)",
    "Original marriage record of František Kučera and Josefa Peterková (1930)"
  ],
  "Originál sňatku Josefa Kučery a Josefy Krčilové (1896)": [
    "Original der Heirat von Josef Kučera und Josefa Krčilová (1896)",
    "Original marriage record of Josef Kučera and Josefa Krčilová (1896)"
  ],
  "Originál sňatku Václava Kučery a Františky Kinclové (1868)": [
    "Original der Heirat von Václav Kučera und Františka Kinclová (1868)",
    "Original marriage record of Václav Kučera and Františka Kinclová (1868)"
  ],
  "Rodičovská vazba Věry na Viléma Štěrbu": [
    "Elternschaft von Vilém Štěrba bei Věra",
    "Parentage linking Věra to Vilém Štěrba"
  ],
  "Vilém a jeho uváděný otec Vincenc": [
    "Vilém und sein angegebener Vater Vincenc",
    "Vilém and his reported father Vincenc"
  ],
  "Vincenc, Fabián a Antonie Škrobová (?)": [
    "Vincenc, Fabián und Antonie Škrobová (?)",
    "Vincenc, Fabián and Antonie Škrobová (?)"
  ],
  "Návaznost Fabiána na starší Štěrbovy": [
    "Verbindung von Fabián zu den älteren Štěrba",
    "Link between Fabián and the older Štěrba family"
  ],
  "Děti Petra Salaje a sourozenci Tomáše": [
    "Kinder von Petr Salaj und Geschwister von Tomáš",
    "Children of Petr Salaj and siblings of Tomáš"
  ],
  "Možný syn Paul Jána Szalaye a Márie Piszonyové": [
    "Möglicher Sohn Paul von Ján Szalay und Mária Piszonyová",
    "Possible son Paul of Ján Szalay and Mária Piszonyová"
  ],
  "Rodiče Tomáše Salaje (*1927)": [
    "Eltern von Tomáš Salaj (*1927)",
    "Parents of Tomáš Salaj (born 1927)"
  ]
});
translations['Ovládání grafu']=['Diagrammsteuerung','Graph controls'];

Object.assign(translations,{
  "Možné úmrtí prvního jmenovce": [
    "Möglicher Tod des ersten Namensvetters",
    "Possible death of the first namesake"
  ],
  "40 let; totožnost neověřena.": [
    "40 Jahre; Identität ungeprüft.",
    "40 years old; identity unverified."
  ],
  "Možné úmrtí druhého jmenovce": [
    "Möglicher Tod des zweiten Namensvetters",
    "Possible death of the second namesake"
  ],
  "59 let; totožnost neověřena.": [
    "59 Jahre; Identität ungeprüft.",
    "59 years old; identity unverified."
  ],
  "Možné úmrtí jmenovce": [
    "Möglicher Tod eines Namensvetters",
    "Possible death of a namesake"
  ],
  "69 let; totožnost neověřena.": [
    "69 Jahre; Identität ungeprüft.",
    "69 years old; identity unverified."
  ],
  "Možné úmrtí jmenovkyně": [
    "Möglicher Tod einer Namensvetterin",
    "Possible death of a female namesake"
  ],
  "63 let; totožnost neověřena.": [
    "63 Jahre; Identität ungeprüft.",
    "63 years old; identity unverified."
  ],
  "Doložena jako vdova": [
    "Als Witwe belegt",
    "Documented as a widow"
  ],
  "Nevěsta Barbara, 24 let; ženich Mathes, 26 let. Barbara zatím není přiřazena jako matka Johanny.": [
    "Braut Barbara, 24 Jahre; Bräutigam Mathes, 26 Jahre. Barbara ist bisher nicht als Mutter von Johanna zugeordnet.",
    "Bride Barbara aged 24; groom Mathes aged 26. Barbara has not yet been identified as Johanna's mother."
  ],
  "Doložené působiště": [
    "Belegter Wirkungsort",
    "Documented place of activity"
  ],
  "Čp. 16 uvedeno retrospektivně v H3.": [
    "Hausnummer 16 wird rückblickend in H3 genannt.",
    "House no. 16 is mentioned retrospectively in H3."
  ],
  "Narození (rodný list syna)": [
    "Geburt (Geburtsurkunde des Sohnes)",
    "Birth (son's birth certificate)"
  ],
  "Preferovaná varianta H1; rok je v rozporu s náhrobkem.": [
    "Bevorzugte Variante H1; das Jahr widerspricht dem Grabstein.",
    "Preferred H1 variant; the year conflicts with the gravestone."
  ],
  "Narození (alternativa z náhrobku)": [
    "Geburt (Alternative vom Grabstein)",
    "Birth (alternative from gravestone)"
  ],
  "Alternativní datum, nikoli druhé narození.": [
    "Alternatives Datum, keine zweite Geburt.",
    "Alternative date, not a second birth."
  ],
  "Změna příjmení": [
    "Änderung des Familiennamens",
    "Change of surname"
  ],
  "Haške → Haška; dřívější rodinný přepis.": [
    "Haške → Haška; frühere Familienabschrift.",
    "Haške → Haška; earlier family transcription."
  ],
  "Možné místo úmrtí": [
    "Möglicher Sterbeort",
    "Possible place of death"
  ],
  "Místo pouze rodinná vzpomínka.": [
    "Ort nur aus Familienerinnerung.",
    "Place based only on family recollection."
  ],
  "Pohřeb podle rodinné vzpomínky": [
    "Beisetzung laut Familienerinnerung",
    "Burial according to family recollection"
  ],
  "Možný rejstříkový záznam": [
    "Möglicher Registereintrag",
    "Possible register entry"
  ],
  "Adolf Haška v představenstvu družstva; identitu ověřit.": [
    "Adolf Haška im Vorstand der Genossenschaft; Identität prüfen.",
    "Adolf Haška on the cooperative board; identity to verify."
  ],
  "Členka představenstva družstva; rejstřík Jednoty uvádí shodné datum narození, identita neověřena.": [
    "Mitglied des Genossenschaftsvorstands; das Jednota-Register nennt dasselbe Geburtsdatum, Identität ungeprüft.",
    "Cooperative board member; the Jednota register gives the same birth date, identity unverified."
  ],
  "Při sňatku dcery výslovně uveden jako již zemřelý; přesné datum a místo neznámé.": ["Bei der Heirat seiner Tochter ausdrücklich als bereits verstorben vermerkt; genaues Datum und Ort unbekannt.","Explicitly recorded as already deceased at his daughter’s marriage; exact date and place unknown."],
  "Při sňatku syna už byl zemřelý.": [
    "Bei der Heirat des Sohnes bereits verstorben.",
    "Already deceased when his son married."
  ],
  "Odhad narození": [
    "Geschätzte Geburt",
    "Estimated birth"
  ],
  "Věk při sňatku asi 25 let.": [
    "Alter bei der Heirat etwa 25 Jahre.",
    "Age at marriage about 25."
  ],
  "Bydliště rodiny při sňatku": [
    "Wohnort der Familie bei der Heirat",
    "Family residence at marriage"
  ],
  "Věk při sňatku asi 35 let.": [
    "Alter bei der Heirat etwa 35 Jahre.",
    "Age at marriage about 35."
  ],
  "Čp. 14 podle archivního soupisu z 27. 12. 2026.": [
    "Hausnummer 14 laut Archivübersicht vom 27.12.2026.",
    "House no. 14 according to archival inventory dated 27 December 2026."
  ],
  "Podle věku při sňatku.": [
    "Nach dem Alter bei der Heirat.",
    "Based on age at marriage."
  ],
  "Možný křest kandidáta": [
    "Mögliche Taufe des Kandidaten",
    "Possible baptism of the candidate"
  ],
  "Dlhá Lúka je nejisté čtení; totožnost i příjmení nejisté.": [
    "Dlhá Lúka ist eine unsichere Lesung; Identität und Nachname sind unsicher.",
    "Dlhá Lúka is an uncertain reading; identity and surname are uncertain."
  ],
  "Totožnost s ženichem 1824 není jistá.": [
    "Identität mit dem Bräutigam von 1824 ist ungewiss.",
    "Identity with the groom of 1824 is uncertain."
  ],
  "Věk 26 let při sňatku. Křest S2 je pouze velmi pravděpodobně jeho.": [
    "Bei der Heirat 26 Jahre alt. Taufe S2 gehört sehr wahrscheinlich zu ihm, ist jedoch nicht gesichert.",
    "Age 26 at marriage. Baptism S2 is very probably his, but not confirmed."
  ],
  "Bydliště při sňatku": [
    "Wohnort bei der Heirat",
    "Residence at marriage"
  ],
  "Rodinný doklad uvádí povolání": [
    "Familienurkunde nennt den Beruf",
    "Family document states occupation"
  ],
  "V domácnosti.": [
    "Hausfrau.",
    "Homemaker."
  ],
  "Číslo domu pravděpodobně 7, neověřeno.": [
    "Hausnummer wahrscheinlich 7, ungeprüft.",
    "House number probably 7, unverified."
  ],
  "Trvalé bydliště": [
    "Ständiger Wohnsitz",
    "Permanent residence"
  ],
  "Bydliště": [
    "Wohnort",
    "Residence"
  ],
  "Totožnost se zemřelým otcem Josefa silně pravděpodobná.": [
    "Identität mit Josefs verstorbenem Vater sehr wahrscheinlich.",
    "Identity with Josef's deceased father highly probable."
  ],
  "Pravděpodobné úmrtí": [
    "Wahrscheinlicher Tod",
    "Probable death"
  ],
  "Shoda domu i jména; rodiče neuvedeni.": [
    "Haus und Name stimmen überein; Eltern nicht genannt.",
    "House and name match; parents not named."
  ],
  "Pravděpodobný pohřeb": [
    "Wahrscheinliche Beisetzung",
    "Probable burial"
  ],
  "Totožnost zemřelé velmi pravděpodobná.": [
    "Identität der Verstorbenen sehr wahrscheinlich.",
    "Identity of the deceased highly probable."
  ],
  "Přípis dokládá Tomášův sňatek s vdovou Annou, pravděpodobně Fuzia; její ztotožnění s Annou Gazdovou zatím neověřeno.": [
    "Der Randvermerk belegt Tomášs Heirat mit der Witwe Anna, vermutlich Fuzia; ihre Identität mit Anna Gazdová ist noch ungeprüft.",
    "The annotation documents Tomáš's marriage to the widow Anna, probably Fuzia; her identity with Anna Gazdová remains unverified."
  ],
  "Životní údaje": [
    "Lebensdaten",
    "Vital records"
  ],
  "Další životní události": [
    "Weitere Lebensereignisse",
    "Other life events"
  ],
  "Sňatek / partnerství": [
    "Heirat / Partnerschaft",
    "Marriage / partnership"
  ],
  "Nezjištěno": [
    "Nicht ermittelt",
    "Not established"
  ],
  "Datum nezjištěno": [
    "Datum unbekannt",
    "Date unknown"
  ],
  "Místo nezjištěno": [
    "Ort unbekannt",
    "Place unknown"
  ],
  "místo nezjištěno": [
    "Ort unbekannt",
    "place unknown"
  ],
  "Varianty jména": [
    "Namensvarianten",
    "Name variants"
  ],
  "s údajem o narození": [
    "mit Geburtsangabe",
    "with birth information"
  ],
  "s údajem o úmrtí": [
    "mit Sterbeangabe",
    "with death information"
  ],
  "s datovaným sňatkem": [
    "mit datierter Heirat",
    "with dated marriage"
  ],
  "Pouze osoby s neúplnými životními údaji": [
    "Nur Personen mit unvollständigen Lebensdaten",
    "Only people with incomplete vital records"
  ],
  "Osoba / rodová větev": [
    "Person / Familienzweig",
    "Person / family branch"
  ],
  "Žádná osoba neodpovídá filtru.": [
    "Keine Person entspricht dem Filter.",
    "No person matches the filter."
  ],
  "Životní údaje, jejich prameny a mezery ve výzkumu. Kliknutím na osobu otevřete úplný detail.": [
    "Lebensdaten, ihre Quellen und Forschungslücken. Klicken Sie auf eine Person, um alle Details zu öffnen.",
    "Vital records, sources and research gaps. Click a person to open the full details."
  ],
  "Bez nejistých vazeb": [
    "Ohne unsichere Verbindungen",
    "Without uncertain relationships"
  ],
  "Tabelle1, řádek / č. zápisu 303 / 302.": [
    "Tabelle1, Zeile / Eintragsnummer 303 / 302.",
    "Tabelle1, row / entry no. 303 / 302."
  ],
  "Tabelle1, řádek / č. zápisu 320 / 319.": [
    "Tabelle1, Zeile / Eintragsnummer 320 / 319.",
    "Tabelle1, row / entry no. 320 / 319."
  ],
  "Tabelle1, řádek / č. zápisu 321 / 320.": [
    "Tabelle1, Zeile / Eintragsnummer 321 / 320.",
    "Tabelle1, row / entry no. 321 / 320."
  ],
  "Tabelle1, řádek / č. zápisu 472 / 471; věk 3 roky, otec Josef. Originál zatím nenalezen.": ["Tabelle1, Zeile / Eintrag 472 / 471; drei Jahre alt, Vater Josef. Original noch nicht gefunden.","Tabelle1, row / entry 472 / 471; aged 3, father Josef. Original not yet found."],
  "Tabelle1, řádek / č. zápisu 606 / 605.": [
    "Tabelle1, Zeile / Eintragsnummer 606 / 605.",
    "Tabelle1, row / entry no. 606 / 605."
  ],
  "Tabelle1, řádek / č. zápisu 630 / 629.": [
    "Tabelle1, Zeile / Eintragsnummer 630 / 629.",
    "Tabelle1, row / entry no. 630 / 629."
  ],
  "Tabelle1, řádek / č. zápisu 661 / 660.": [
    "Tabelle1, Zeile / Eintragsnummer 661 / 660.",
    "Tabelle1, row / entry no. 661 / 660."
  ]
});

Object.assign(translations,{
  "Odhad narození podle věku": [
    "Geschätzte Geburt anhand des Alters",
    "Estimated birth based on age"
  ],
  "Věk nevěsty při sňatku 24 let; odhad, nikoliv křest.": [
    "Braut bei der Heirat 24 Jahre alt; Schätzung, keine Taufe.",
    "Bride aged 24 at marriage; estimate, not a baptism."
  ],
  "Věk 42 let při úmrtí 1819; odhad, nikoliv křest.": [
    "Alter 42 Jahre beim Tod 1819; Schätzung, keine Taufe.",
    "Aged 42 at death in 1819; estimate, not a baptism."
  ],
  "Možné úmrtí Mathiase Walsche": [
    "Möglicher Tod des Mathias Walsch",
    "Possible death of Mathias Walsch"
  ],
  "Originální zápis: 75 let, výměnkář; shoda věku s W1 a čp. s W2.": [
    "Originaleintrag: 75 Jahre, Auszügler; Alter stimmt mit W1, Hausnummer mit W2 überein.",
    "Original entry: aged 75, retired farmer; age matches W1 and house number matches W2."
  ],
  "Bez přesného snímku a přímého odkazu; střední jistota.": [
    "Ohne genaues Bild und direkten Link; mittlere Sicherheit.",
    "No exact image or direct link; moderate confidence."
  ]
});
