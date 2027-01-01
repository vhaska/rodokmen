import type { Language, Translation } from './i18n.ts';

// Presentation-only translations keyed by exact Czech wording; edits fall back to the original.
export const personTranslations: Record<string,Translation> = {
  "V roce 1930 uveden jako zemědělský dělník v Sulkovci čp. 15. Tkadlec ze Svitávky, 26 let při sňatku 1896. Syn Václava Kučery a Františky Kinclové, otec Františka 1906. Úmrtní zápis potvrzuje narození 13. 7. 1870 v Damašku, úmrtí 17. 1. 1945 v Sulkovci (domkář, manžel Josefy Krčilové), pohřeb 20. 1. 1945; věk 74 let, 6 měsíců a 4 dny.": ["1930 als Landarbeiter in Sulkovec Nr. 15 genannt. Weber aus Svitávka, 26 Jahre bei der Heirat 1896. Sohn von Václav Kučera und Františka Kinclová, Vater von František 1906. Der Sterbeeintrag bestätigt Geburt 13.7.1870 in Damašek, Tod 17.1.1945 in Sulkovec (Häusler, Ehemann von Josefa Krčilová), Beerdigung 20.1.1945; 74 Jahre, 6 Monate und 4 Tage.", "Recorded as an agricultural labourer at Sulkovec no. 15 in 1930. Weaver from Svitávka, aged 26 at marriage in 1896. Son of Václav Kučera and Františka Kinclová; father of František born in 1906. Death entry confirms birth on 13 Jul 1870 in Damašek, death on 17 Jan 1945 in Sulkovec (cottager, husband of Josefa Krčilová), burial 20 Jan 1945; aged 74 years, 6 months and 4 days."],
  "Narozena 15. 4. 1867 v Křetíně. Vdova po Janu Škrobovi, hrnčíři; sňatek s Vincencem Štěrbou 4. 2. 1902. Zemřela 23. 2. 1936 v Prostředním Poříčí č. 20, 68 let, 10 měsíců a 8 dní. Matka Viléma silně pravděpodobná, nikoli zatím doložená jeho rodným zápisem. Sňatek jmenuje její zesnulé rodiče: otec Král (křestní jméno pracovně Bartold/Bartoloměj), domkář v Křetíně, a Petronila (rodné příjmení nejisté).": ["Geboren am 15.4.1867 in Křetín. Witwe des Töpfers Jan Škrob; Heirat mit Vincenc Štěrba am 4.2.1902. Gestorben am 23.2.1936 in Prostřední Poříčí Nr. 20, 68 Jahre, 10 Monate und 8 Tage. Mutterschaft zu Vilém sehr wahrscheinlich, jedoch noch nicht durch seinen Geburtseintrag belegt. Heirat nennt die verstorbenen Eltern: Král (Vorname vorläufig Bartold/Bartoloměj), Häusler in Křetín, und Petronila (Geburtsname ungewiss).", "Born 15 Apr 1867 in Křetín. Widow of potter Jan Škrob; married Vincenc Štěrba on 4 Feb 1902. Died 23 Feb 1936 at Prostřední Poříčí no. 20, aged 68 years, 10 months and 8 days. Highly probable mother of Vilém, not yet proved by his birth entry. Her marriage names deceased parents: Král (given name tentatively Bartold/Bartoloměj), cottager in Křetín, and Petronila (maiden name uncertain)."],
  "Matka Vincence, manželka Fabiána, katolička. V sňatku syna ST6 uvedena jako dosud žijící; příjmení pracovně čteno Škrobová, nutno ověřit. Nezaměňovat s Antonií Královou, manželkou Vincence.": ["Mutter von Vincenc, Ehefrau von Fabian, Katholikin. In ST6 am Hochzeitstag ihres Sohnes noch lebend; Geburtsname vorläufig als Škrobová gelesen. Nicht mit Antonie Králová, Vincencs Ehefrau, verwechseln.", "Mother of Vincenc, wife of Fabián, Catholic. Recorded as still alive at her son's marriage ST6; maiden name tentatively read as Škrobová. Not to be confused with Antonie Králová, Vincenc's wife."],
  "Domkář v Sychotíně, katolík; otec Vincence doložen jeho sňatkem ST6. V oddacím zápisu 4. 2. 1902 uveden jako již zemřelý. Přesné narození, úmrtí a sňatek dosud neověřeny.": ["Häusler in Sychotín, Katholik; Vater von Vincenc laut Heirat ST6. Am 4.2.1902 bereits verstorben. Genaue Geburt, Tod und Heirat noch nicht belegt.", "Cottager in Sychotín, Catholic; father of Vincenc according to marriage ST6. Recorded as already deceased on 4 Feb 1902. Exact birth, death and marriage unverified."],
  "Narozen 16. 11. 1871 v Sychotíně (datum potvrzeno v oddacím i úmrtním zápisu). Hrnčířský tovaryš a později dělník; syn Fabiána a Antonie. Sňatek 4. 2. 1902 s Antonií Královou, vdovou po Janu Škrobovi. Zemřel jako vdovec 10. 3. 1941 v Prostředním Poříčí č. 20 ve věku 69 let, 3 měsíců a 22 dní. Vlastní rodný zápis a vazbu k Vilémovi ověřit.": ["Geboren am 16.11.1871 in Sychotín laut Heirats- und Sterbeeintrag. Töpfergeselle, später Töpferarbeiter; Sohn von Fabian und Antonie. Heirat am 4.2.1902 mit Antonie Králová, Witwe von Jan Škrob. Gestorben als Witwer am 10.3.1941 in Prostřední Poříčí Nr. 20, 69 Jahre, 3 Monate und 22 Tage. Geburtseintrag und Verbindung zu Vilém prüfen.", "Born 16 Nov 1871 in Sychotín according to marriage and death records. Journeyman potter and later pottery worker; son of Fabián and Antonie. Married Antonie Králová, widow of Jan Škrob, on 4 Feb 1902. Died a widower on 10 Mar 1941 at Prostřední Poříčí no. 20, aged 69 years, 3 months and 22 days. Verify original birth entry and connection to Vilém."],
  "Rodinný soupis: narozen 11. 10. 1902 v Prostředním Poříčí č. 41. Sňatek Vincence s Antonií Královou z února 1902 dokládá shodné bydliště; mateřství silně pravděpodobné. Vlastní rodný záznam Viléma a úmrtí ještě ověřit.": ["Familienaufstellung: geboren am 11.10.1902 in Prostřední Poříčí Nr. 41. Vincencs Heirat mit Antonie Králová im Februar 1902 belegt dieselbe Adresse; Mutterschaft sehr wahrscheinlich. Geburtseintrag und Tod von Vilém noch prüfen.", "Family register: born 11 Oct 1902 at Prostřední Poříčí no. 41. Vincenc's marriage to Antonie Králová in Feb 1902 records the same residence; maternity is highly probable. Verify Vilém's own birth entry and death."],
  "Sňatek 20. 11. 1849 v Petrově, 21letá svobodná katolička, č. 5, dcera Jana Vavrušky, podsedníka, a Anny (H34). Narození asi 1828 podle věku. Babička Františky z matčiny strany, rodné příjmení Vavruška potvrzeno H32 i H34, naživu 20. 11. 1877. Zemřela 26. 3. 1881 v Petrově č. 5 jako manželka Josefa Bednáře, 52 let; pohřeb 28. 3. (H36).": ["Heirat am 20.11.1849 in Petrov, 21-jährige ledige Katholikin in Nr. 5, Tochter des Kleinbauern Jan Vavruška und Anna (H34). Geburt um 1828 geschätzt. Großmutter von Františka mütterlicherseits; Geburtsname Vavruška in H32 und H34, am 20.11.1877 lebend. Gestorben am 26.3.1881 in Petrov Nr. 5 als Ehefrau von Josef Bednář, 52 Jahre; Beerdigung 28.3. (H36).", "Married 20 Nov 1849 in Petrov, unmarried Catholic aged 21, no. 5, daughter of Jan Vavruška, smallholder, and Anna (H34). Birth around 1828 estimated. Maternal grandmother of Františka; maiden name Vavruška confirmed in H32 and H34, alive on 20 Nov 1877. Died 26 Mar 1881 at Petrov no. 5 as wife of Josef Bednář, aged 52; buried 28 Mar (H36)."],
  "Sňatek 20. 11. 1849 v Petrově, 22letý svobodný katolík, č. 15, nastávající podsedník (H34), syn sedláka Josefa Bednáře a Barbory z Hodonína u Kunštátu. Narození asi 1827 podle věku. Dědeček Františky z matčiny strany, podsedník v Petrově č. 5, naživu 20. 11. 1877 a schválil sňatek dcery (H32); v H17 gruntovník. Zemřel 12. 7. 1891 v Petrově č. 5, 63 let, jako výměnkář; pohřeb 14. 7. (H37).": ["Heirat am 20.11.1849 in Petrov, 22-jähriger lediger Katholik in Nr. 15, künftiger Kleinbauer (H34), Sohn des Bauern Josef Bednář und Barbara aus Hodonín bei Kunštát. Geburt um 1827 geschätzt. Großvater von Františka mütterlicherseits, Kleinbauer in Petrov Nr. 5, am 20.11.1877 lebend; stimmte der Heirat seiner Tochter zu (H32), in H17 Hofbesitzer. Gestorben am 12.7.1891 in Petrov Nr. 5 als Ausgedinger, 63 Jahre; Beerdigung 14.7. (H37).", "Married 20 Nov 1849 in Petrov, unmarried Catholic aged 22, no. 15, future smallholder (H34), son of farmer Josef Bednář and Barbara from Hodonín near Kunštát. Birth around 1827 estimated. Maternal grandfather of Františka, smallholder at Petrov no. 5, alive on 20 Nov 1877 and consented to his daughter's marriage (H32); farm owner in H17. Died 12 Jul 1891 at Petrov no. 5, aged 63, as a retired farmer; buried 14 Jul (H37)."],
  "Matka Josefa Svobody narozeného 1824. H25 jmenuje Terezii, dceru zemřelého Františka, jehož příjmení je nejisté. H23 ji uvádí živou 16. 2. 1848. H31 dokládá úmrtí 23. 5. 1869 v Rozsíčce č. 2, pohřeb 25. 5., věk 74 let, vdova po Pavlu Svobodovi; příčina zápal plic. Narození asi 1795 pouze odhad, rodné příjmení a rodiště neověřeny.": ["Mutter des 1824 geborenen Josef. H25 nennt Theresia, Tochter des verstorbenen Franz mit unsicherem Familiennamen. H23 nennt sie am 16.2.1848 lebend. H31 belegt ihren Tod am 23.5.1869 in Rozsíčka Nr. 2, Beerdigung am 25.5., 74 Jahre, Witwe von Paul Svoboda; Lungenentzündung. Geburt um 1795 geschätzt; Geburtsname und Geburtsort unbekannt.", "Mother of Josef born in 1824. H25 names Theresia, daughter of the deceased Franz whose surname is uncertain. H23 records her alive on 16 Feb 1848. H31 records her death on 23 May 1869 at Rozsíčka no. 2, burial 25 May, aged 74, widow of Pavel Svoboda; pneumonia. Birth around 1795 is estimated; maiden name and birthplace unverified."],
  "Nevěsta 20. 11. 1877, 19letá svobodná katolička v otcovském domě (H32). Matka Františky narozené roku 1878, manželská dcera Josefa Bednáře a Terezie Vavruškové. Nezaměňovat s nevěstou Ferdinanda Svobody z H18.": ["Braut am 20.11.1877, 19-jährige ledige Katholikin im Vaterhaus (H32). Mutter der 1878 geborenen Františka, eheliche Tochter von Josef Bednář und Theresia Vavrušková. Nicht mit Ferdinand Svobodas Braut aus H18 verwechseln.", "Bride on 20 Nov 1877, unmarried Catholic aged 19 in her father's house (H32). Mother of Františka born in 1878, legitimate daughter of Josef Bednář and Theresia Vavrušková. Not to be confused with Ferdinand Svoboda's bride in H18."],
  "Čtvrtláník a svobodný katolík, 30 let při sňatku 20. 11. 1877 v Petrově (H32). Gruntovník v Rozsíčce, otec Františky narozené roku 1878; syn Josefa Svobody a Mariany Macháčkové. Narození hledat přibližně 1847–1848, přesný údaj neověřen.": ["Viertellaner, lediger Katholik, 30 Jahre bei der Heirat am 20.11.1877 in Petrov (H32). Hofbesitzer in Rozsíčka, Vater der 1878 geborenen Františka, Sohn von Josef Svoboda und Mariana Macháčková. Geburt um 1847–1848 noch nicht belegt.", "Quarter-landholder and unmarried Catholic, aged 30 at marriage on 20 Nov 1877 in Petrov (H32). Farm owner in Rozsíčka, father of Františka born in 1878, son of Josef Svoboda and Mariana Macháčková. Birth around 1847–1848 remains unverified."],
  "Také Johana Válšová. Dcera Mathiase Walsche a matka Jana Antonína podle H5. Originální křest W11 z 21. 5. 1792 ve Skleném č. 6 uvádí otce Mathese a matku Barbaru Schestagin. Shodu s W2 podporuje jméno rodičů a dům. Totožnost s ženou učitele zůstává silně pravděpodobná, vlastní sňatek a úmrtí chybí.": ["Auch Johana Válšová. Tochter von Mathias Walsch und Mutter von Jan Antonín laut H5. Die Originaltaufe W11 vom 21.5.1792 in Sklené Nr. 6 nennt Mathes und Barbara Schestagin; dieselben Namen und dasselbe Haus in W2. Identität mit der Lehrersfrau sehr wahrscheinlich; ihre Heirat und ihr Tod fehlen.", "Also Johana Válšová. Daughter of Mathias Walsch and mother of Jan Antonín according to H5. Original baptism W11 on 21 May 1792 at Sklené no. 6 names Mathes and Barbara Schestagin; parents and house match W2. Identity with the teacher's wife is highly probable; her marriage and death are still missing."],
  "Manželka Mathese Walsche podle sňatku 19. 7. 1789, nevěsta měla 24 let. Rodné příjmení Schestag (v zápisech Schestagin) potvrzují dva originály W2 a W11; dřívější čtení Schrey bylo chybné. Pravděpodobná matka Johanny pokřtěné 21. 5. 1792 v č. 6; totožnost s matkou předkyně H5 ještě ověřit. Narození asi 1765 je odhad, úmrtí neznámé.": ["Ehefrau von Mathes Walsch laut Heirat am 19.7.1789, 24-jährige Braut. Der Geburtsname Schestag (Schestagin) wird durch W2 und W11 bestätigt; Schrey war eine Fehllesung. Wahrscheinliche Mutter der am 21.5.1792 in Nr. 6 getauften Johanna; Identität mit der Mutter aus H5 prüfen. Geburt um 1765 ist geschätzt, Tod unbekannt.", "Wife of Mathes Walsch according to their marriage on 19 Jul 1789, aged 24. Maiden name Schestag (Schestagin) is supported by W2 and W11; Schrey was a misreading. Probably mother of Johanna baptised 21 May 1792 at no. 6; verify identity with the mother in H5. Birth around 1765 is estimated, death unknown."],
  "Matka Terezie podle H34, žena Jana Vavrušky. Rodné příjmení pracovně čteno Halwa, místo původu neověřeno. Vlastní životní data neznámá.": ["Mutter von Theresia laut H34, Ehefrau von Jan Vavruška. Geburtsname vorläufig Halwa gelesen; Herkunft und Lebensdaten unbekannt.", "Mother of Theresia according to H34, wife of Jan Vavruška. Maiden name tentatively read as Halwa; origin and life dates unknown."],
  "Matka Josefa Bednáře podle H34, žena Josefa Bednáře z Hodonína. Otec patrně František, jeho příjmení v zápisu nejisté; rodné příjmení Barbory ověřit. Životní data neznámá.": ["Mutter von Josef Bednář nach H34, Ehefrau von Josef Bednář aus Hodonín. Vater vermutlich Franz; dessen Nachname und Barbaras Geburtsname sind zu prüfen. Lebensdaten unbekannt.", "Mother of Josef Bednář according to H34, wife of Josef Bednář of Hodonín. Her father was possibly Franz; his surname and Barbara's maiden name need verification. Life dates unknown."],
  "Johann Wawruschka, podsedník v Petrově, otec Terezie. Dne 20. 11. 1849 udělil písemné svolení ke sňatku dcery; další životní data neznámá.": ["Johann Wawruschka, Kleinbauer in Petrov, Vater von Theresia. Am 20.11.1849 stimmte er schriftlich der Heirat seiner Tochter zu. Weitere Lebensdaten unbekannt.", "Johann Wawruschka, smallholder in Petrov, father of Theresia. Gave written consent to his daughter's marriage on 20 Nov 1849; further life dates unknown."],
  "Otec Josefa Bednáře, sedlák v Hodoníně u Kunštátu podle H34. Dne 20. 11. 1849 udělil písemné svolení ke sňatku syna; vlastní narození, sňatek a úmrtí neznámé.": ["Vater von Josef Bednář, Bauer in Hodonín bei Kunštát (H34). Am 20.11.1849 gab er die schriftliche Zustimmung zur Heirat seines Sohnes. Eigene Geburt, Heirat und Tod unbekannt.", "Father of Josef Bednář, farmer in Hodonín near Kunštát (H34). Gave written consent to his son's marriage on 20 Nov 1849. Own birth, marriage and death unknown."],
  "Paul Swoboda, otec Josefa narozeného roku 1824, domkář v Rozsíčce č. 2 (H23/H25). Úmrtí 7. 1. 1838, pohřeb 9. 1., 37 let, stejný dům a stav (H26/H27); v roce 1848 je otec výslovně zemřelý. Narození 27. 6. 1800 v č. 2 (H29) je silně pravděpodobné podle věku a domu. Pravděpodobní rodiče Franz Svoboda, sedlák, a Magdalena; jejich návaznost ještě ověřit sňatkem. Odlišný Pavel z roku 1796 (H30) nesouhlasí věkem ani domem.": ["Paul Swoboda, Vater des 1824 geborenen Josef, Häusler in Rozsíčka Nr. 2 (H23/H25). Tod am 7.1.1838, Beerdigung am 9.1., 37 Jahre, gleiches Haus und gleicher Stand (H26/H27); 1848 als verstorben bezeichnet. Geburt am 27.6.1800 in Nr. 2 (H29) nach Alter und Haus sehr wahrscheinlich. Mutmaßliche Eltern Franz Swoboda, Bauer, und Magdalena; Verbindung durch Heirat prüfen. Der Namensvetter von 1796 (H30) stimmt nicht im Alter oder Haus überein.", "Paul Swoboda, father of Josef born in 1824, cottager in Rozsíčka No. 2 (H23/H25). Died 7 Jan 1838, buried 9 Jan, aged 37, same house and occupation (H26/H27); identified as deceased in 1848. Birth on 27 Jun 1800 at the same house (H29) is highly probable. Probable parents Franz Swoboda, farmer, and Magdalena; verify their connection through marriage. The 1796 namesake (H30) differs in age and house."],
  "Matka Josefa Svobody narozeného 1824. H25 jmenuje Terezii, dceru zemřelého Františka, jehož příjmení je nejisté. H23 výslovně uvádí, že 16. 2. 1848 ještě žila, zatímco Pavel již zemřel. Rodné příjmení, místo původu a přesná životní data ověřit.": ["Mutter des 1824 geborenen Josef Svoboda. H25 nennt Theresia, Tochter des verstorbenen Franz, dessen Familienname unsicher ist. H23 nennt sie am 16.2.1848 noch lebend, Paul bereits verstorben. Geburtsname, Herkunft und Lebensdaten prüfen.", "Mother of Josef Svoboda born in 1824. H25 names Theresia, daughter of the deceased Franz, whose surname is uncertain. H23 explicitly records her alive on 16 Feb 1848 and Paul deceased. Verify maiden name, origin and vital dates."],
  "Dědeček Františky. Narození 5. 1. 1824 a úmrtí 21. 1. 1905 v Rozsíčce č. 2, sňatek s Marianou 16. 2. 1848 potvrzeny H22–H25. Ztotožnění podporuje shoda domu, jména a manželky v H17 a H18.": ["Großvater von Františka. Geburt am 5.1.1824 und Tod am 21.1.1905 in Rozsíčka Nr. 2, Heirat mit Mariana am 16.2.1848 durch H22–H25 bestätigt. Haus, Name und Ehefrau stimmen mit H17 und H18 überein.","Grandfather of Františka. Birth on 5 January 1824 and death on 21 January 1905 in Rozsíčka no. 2, marriage to Mariana on 16 February 1848 confirmed by H22–H25. House, name and wife match H17 and H18."],
  "Babička Františky, narození 21. 3. 1824 v Hlubokém u Kunštátu podle úmrtní matriky H24, zemřela 30. 12. 1908 jako vdova po Josefu Svobodovi v Rozsíčce č. 2. Sňatek H23 uvádí Marianu; rodný zápis dosud neověřen.": ["Großmutter von Františka, geboren am 21.3.1824 in Hluboké bei Kunštát laut Sterbematrikel H24, gestorben am 30.12.1908 als Witwe von Josef Svoboda in Rozsíčka Nr. 2. Heirat H23 nennt Mariana; Geburtseintrag noch nicht bestätigt.","Grandmother of Františka, born 21 March 1824 in Hluboké near Kunštát according to death register H24, died 30 December 1908 as widow of Josef Svoboda at Rozsíčka no. 2. Marriage H23 names Mariana; birth entry not yet verified."],
  "Paul Swoboda, otec Josefa narozeného roku 1824, domkář v Rozsíčce č. 2, doložen v H25 a H23. V oddacím zápisu syna patrně již zemřelý; přesné úmrtí a narození neznámé.": ["Paul Swoboda, Vater des 1824 geborenen Josef, Häusler in Rozsíčka Nr. 2, belegt durch H25 und H23. Beim Heiratseintrag des Sohnes wohl bereits verstorben; Geburt und Tod unbekannt.","Paul Swoboda, father of Josef born in 1824, cottager in Rozsíčka no. 2, documented in H25 and H23. Apparently already deceased at his son's marriage; exact birth and death unknown."],
  "Matka Josefa Svobody narozeného 1824. H25 jmenuje Terezii, dceru zemřelého Františka, jehož příjmení je nejisté; H23 dokládá stejnou matku. Rodné příjmení a životní data ověřit.": ["Mutter des 1824 geborenen Josef Svoboda. H25 nennt Theresia, Tochter des verstorbenen Franz, dessen Familienname unsicher ist; H23 belegt dieselbe Mutter. Geburtsname und Lebensdaten prüfen.","Mother of Josef Svoboda born in 1824. H25 names Theresia, daughter of the deceased Franz, whose surname is uncertain; H23 documents the same mother. Verify maiden name and life dates."],
  "Otec Mariany Macháčkové podle oddacího zápisu H23 z roku 1848, uveden jako Franz Machatschek, domkář v Rozsíčce. Jeho vlastní životní data chybí.": ["Vater von Mariana Macháčková laut Heiratseintrag H23 von 1848, als Franz Machatschek, Häusler in Rozsíčka, genannt. Eigene Lebensdaten fehlen.","Father of Mariana Macháčková according to marriage H23 of 1848, named Franz Machatschek, cottager in Rozsíčka. Own life dates missing."],
  "Matka Mariany Macháčkové podle sňatku H23, rodné příjmení pracovně čteno Witek; místo původu patrně Kunice, obojí ověřit v dalším zápisu. Životní data chybí.": ["Mutter von Mariana Macháčková laut Heirat H23, Geburtsname vorläufig als Witek gelesen; Herkunft vermutlich Kunice, beides in weiteren Einträgen prüfen. Lebensdaten fehlen.","Mother of Mariana Macháčková according to marriage H23; maiden name tentatively read as Witek, origin possibly Kunice, both to verify in another record. Life dates missing."],
  "Domkář č. 66, otec Anny. Křest D9 potvrzuje rodinu již v roce 1774. Vlastní křest, sňatek a úmrtí neznámé.": ["Häusler Nr. 66, Vater von Anna. Taufe D9 belegt die Familie bereits 1774. Eigene Taufe, Heirat und Tod unbekannt.", "Cottager at no. 66, father of Anna. Baptism D9 documents the family in 1774. Own baptism, marriage and death unknown."],
  "Matka Anny dle jejího křtu; křestní jméno čteno Marina, čtení ověřit, rodné příjmení neznámé. Neztotožňovat s Danielovou matkou.": ["Mutter Annas laut Taufe; Vorname als Marina gelesen, Lesung zu prüfen, Geburtsname unbekannt. Nicht mit Daniels Mutter gleichsetzen.", "Mother of Anna according to her baptism; given name read as Marina, reading to verify, maiden name unknown. Do not equate her with Daniel's mother."],
  "Pokřtěna 12. 7. 1774, dcera Matěje a matky čtené Marina. Shoda věku, otce i domu č. 66 s oddacím zápisem 1799. Úmrtí neznámé.": ["Getauft am 12.7.1774, Tochter von Matěj und der als Marina gelesenen Mutter. Alter, Vater und Haus Nr. 66 stimmen mit der Heirat 1799 überein. Tod unbekannt.", "Baptized 12 July 1774, daughter of Matěj and mother read as Marina. Age, father and house no. 66 match the 1799 marriage. Death unknown."],

  "Matka mladšího Adolfa. Matrika H17 dokládá narození 5. 11. 1878 v Rozsíčce č. 2, rodiče i čtyři prarodiče. Sňatek 28. 6. 1897 doložen originálem H20; datum narození se shoduje s náhrobkem a sčítáními.": ["Mutter des jüngeren Adolf. Matrikel H17 belegt die Geburt am 5.11.1878 in Rozsíčka Nr. 2, die Eltern und alle vier Großeltern. Heirat am 28.6.1897 durch Original H20 belegt; das Geburtsdatum stimmt mit Grabstein und Volkszählungen überein.","Mother of the younger Adolf. Register H17 documents her birth on 5 November 1878 in Rozsíčka no. 2, her parents and all four grandparents. Marriage on 28 June 1897 documented by original H20; the birth date matches the gravestone and censuses."],
  "Gruntovník v Rozsíčce, otec Františky narozené roku 1878; syn Josefa Svobody a Marie rozené Macháček.": ["Landwirt in Rozsíčka, Vater der 1878 geborenen Františka; Sohn von Josef Svoboda und Marie geb. Macháček.","Farmer in Rozsíčka, father of Františka born in 1878; son of Josef Svoboda and Marie née Macháček."],
  "Matka Františky narozené roku 1878, manželská dcera Josefa Bednáře a Terezie. Nezaměňovat s nevěstou Ferdinanda Svobody z H18.": ["Mutter der 1878 geborenen Františka, eheliche Tochter von Josef Bednář und Terezie. Nicht mit Ferdinand Svobodas Braut aus H18 verwechseln.","Mother of Františka born in 1878, legitimate daughter of Josef Bednář and Terezie. Not the bride of Ferdinand Svoboda in H18."],
  "Dědeček Františky, v H17 uveden jako výměnkář. Pravděpodobně totožný s Josefem, gruntovníkem v Rozsíčce č. 2, z H18 (1871).": ["Großvater von Františka, in H17 als Auszügler genannt. Wahrscheinlich identisch mit Josef, Landwirt in Rozsíčka Nr. 2, aus H18 (1871).","Grandfather of Františka, described in H17 as a retired farmer. Probably the same Josef, farmer in Rozsíčka no. 2, in H18 (1871)."],
  "Babička Františky, manželka Josefa Svobody. H17 uvádí Marie rozená Macháček; H18 pravděpodobně stejnou ženu jako Marianu.": ["Großmutter von Františka, Ehefrau von Josef Svoboda. H17 nennt Marie geb. Macháček; H18 wahrscheinlich dieselbe Frau als Mariana.","Grandmother of Františka, wife of Josef Svoboda. H17 names Marie née Macháček; H18 probably names the same woman as Mariana."],
  "Dědeček Františky z matčiny strany, gruntovník v Petrově podle H17.": ["Großvater mütterlicherseits von Františka, Landwirt in Petrov laut H17.","Maternal grandfather of Františka, farmer in Petrov according to H17."],
  "Babička Františky z matčiny strany. V H17 je rodné příjmení pracovně čteno Vavruška; ověřit ve vlastním sňatku nebo jiném zápisu.": ["Großmutter mütterlicherseits von Františka. Der Geburtsname in H17 wird vorläufig Vavruška gelesen; in ihrer eigenen Heirat oder einem anderen Eintrag prüfen.","Maternal grandmother of Františka. Maiden name in H17 tentatively read as Vavruška; verify in her marriage or another record."],

  "Otec Johanny podle H5; silně pravděpodobně Mathias pokřtěný 18. 2. 1761, syn Josefa a Johanny. Sňatek 1789 a kandidátní křest Johanny 1792 spojuje dům č. 6 a jména Mathes a Barbara. Křest Apollonie 1803 uvádí dědečka Josefa. V matrice zemřelých W12 je doloženo úmrtí 8. 4. 1836 v č. 6, výměnkář Mathias Walsch, 75 let; shoda věku i domu činí totožnost velmi pravděpodobnou.": ["Vater von Johanna laut H5; sehr wahrscheinlich der am 18.2.1761 getaufte Mathias, Sohn von Josef und Johanna. Die Heirat 1789 und die mögliche Taufe Johannas 1792 verbinden Haus Nr. 6 sowie die Namen Mathes und Barbara. Apollonias Taufe 1803 nennt den Großvater Josef. Das Sterberegister W12 belegt den Tod am 8.4.1836 in Haus Nr. 6, Mathias Walsch, Auszügler, 75 Jahre; Alter und Hausnummer machen die Identität sehr wahrscheinlich.", "Father of Johanna according to H5; highly likely Mathias, baptized 18 February 1761, son of Josef and Johanna. The marriage in 1789 and possible baptism of Johanna in 1792 link house no. 6 and the names Mathes and Barbara. Apollonia’s baptism in 1803 names grandfather Josef. Death register W12 documents the death on 8 April 1836 at no. 6 of Mathias Walsch, retired farmer, aged 75; the matching age and house number make the identification highly probable."],
  "Manželka Mathese Walsche podle sňatku 19. 7. 1789, nevěsta měla 24 let. Pravděpodobná matka Johanny pokřtěné 21. 5. 1792 ve Skleném č. 6. Rodné příjmení Schrey (?) je nejisté čtení, nikoli potvrzený údaj; datum narození a úmrtí neznámé.": ["Ehefrau von Mathes Walsch laut Heirat am 19.7.1789; die Braut war 24 Jahre alt. Wahrscheinliche Mutter von Johanna, getauft am 21.5.1792 in Sklené Nr. 6. Der Geburtsname Schrey (?) ist unsicher gelesen, nicht bestätigt; Geburt und Tod unbekannt.", "Wife of Mathes Walsch according to marriage on 19 July 1789; bride aged 24. Probable mother of Johanna, baptized 21 May 1792 at Sklené no. 6. Maiden name Schrey (?) is an uncertain reading, not confirmed; birth and death unknown."],
  "Učitel ve Skleném, doložen 1818. Zemřel 23. 10. 1819, pohřben 25. 10. 1819 ve věku 42 let; zápis uvádí Lungensucht. Narození kolem 1777 je pouze odhad podle věku. Čp. 16 je uvedeno retrospektivně roku 1872. Jeho rodiče, přesný křest a vlastní sňatek dosud neznáme.": ["Schullehrer in Sklené, 1818 belegt. Gestorben am 23.10.1819, bestattet am 25.10.1819 im Alter von 42 Jahren; der Eintrag nennt Lungensucht. Geburt um 1777 ist nur aus dem Alter geschätzt. Haus Nr. 16 ist retrospektiv 1872 erwähnt. Eltern, genaue Taufe und eigene Heirat sind noch unbekannt.", "Schoolteacher in Sklené, documented in 1818. Died 23 October 1819, buried 25 October 1819 aged 42; the entry states Lungensucht. Birth around 1777 is only an age-based estimate. House no. 16 is mentioned retrospectively in 1872. His parents, exact baptism and own marriage remain unknown."],
  "Také Johana Válšová. Dcera Mathiase Walsche a matka Jana Antonína podle H5. Kandidátní křest 21. 5. 1792 ve Skleném č. 6 uvádí otce Mathese a matku Barbaru; silná shoda se sňatkem 1789, avšak přímý odkaz na křest a vlastní sňatek s učitelem chybí.": ["Auch Johana Válšová. Tochter des Mathias Walsch und Mutter des Johann Anton laut H5. Die mögliche Taufe am 21.5.1792 in Sklené Nr. 6 nennt Vater Mathes und Mutter Barbara; starke Übereinstimmung mit der Heirat 1789, aber der direkte Link zur Taufe und die eigene Heirat mit dem Lehrer fehlen.", "Also Johana Válšová. Daughter of Mathias Walsch and mother of Johann Anton according to H5. The candidate baptism on 21 May 1792 at Sklené no. 6 names father Mathes and mother Barbara; closely matches the 1789 wedding, but the direct baptism link and her marriage to the teacher are missing."],
  "Dcera Valentina, nevěsta 1718; matka Josefa Walsche. Přepis úmrtí 24. 3. 1749 (63 let) je možná jmenovkyně. Přepisy pro 1716 si odporují: úmrtí Christiny, dcery Valentina, 24. 3. a stejným popisem označená kmotra 20. 8. Totožnost ani životní data zatím nepotvrzena.": ["Tochter von Valentin, Braut 1718; Mutter von Josef Walsch. Der Tod am 24.3.1749 (63 Jahre) betrifft möglicherweise eine Namensvetterin. Die Abschriften von 1716 widersprechen einander: Tod der Christina, Tochter Valentins, am 24.3. und gleich bezeichnete Patin am 20.8. Identität und Lebensdaten nicht bestätigt.", "Daughter of Valentin, bride in 1718; mother of Josef Walsch. The death on 24 March 1749 (aged 63) may concern a namesake. The 1716 transcriptions conflict: death of Christina, daughter of Valentin, on 24 March and a godmother with the same description on 20 August. Identity and life dates remain unconfirmed."],

  "Otec Mathese Walsche podle přepisu jeho sňatku 1718. Ve Skleném žili dva Andreasové; jeho konkrétní křest, manželku ani úmrtí nelze zatím určit.": [
    "Vater von Mathes Walsch laut Abschrift seiner Heirat 1718. In Sklené lebten zwei Männer namens Andreas; seine Taufe, Ehefrau und sein Tod sind noch nicht eindeutig bestimmbar.",
    "Father of Mathes Walsch according to the transcription of his 1718 marriage. Two men named Andreas lived in Sklené; his specific baptism, wife and death have not yet been identified."
  ],
  "Otec Christiny podle přepisu sňatku 1718. Možné úmrtí 10. 6. 1720 ve věku 69 let a možná manželka Salomena jsou zaznamenány pouze jako výzkumné hypotézy.": [
    "Vater von Christina laut Heiratsabschrift von 1718. Ein möglicher Tod am 10.6.1720 im Alter von 69 Jahren und eine mögliche Ehefrau Salomena sind nur Forschungshypothesen.",
    "Father of Christina according to the 1718 marriage transcription. A possible death on 10 June 1720 aged 69 and a possible wife Salomena are recorded only as research hypotheses."
  ],
  "Syn Andrease, ženich 1718; s Christinou měl mimo jiné Josefa (*1725). Vztah doložen přepisy sňatku a křtu; původ konkrétního Andrease se ještě ověřuje.": [
    "Sohn von Andreas, Bräutigam 1718; mit Christina hatte er unter anderem Josef (*1725). Die Beziehung ist durch Heirats- und Taufabschriften belegt; die Identität des Andreas wird noch geprüft.",
    "Son of Andreas, groom in 1718; with Christina he had, among others, Josef (born 1725). The relationship is documented by marriage and baptism transcriptions; the identity of Andreas remains under investigation."
  ],
  "Dcera Valentina, nevěsta 1718; matka Josefa Walsche. Přepis zachycuje možnou jmenovkyni zemřelou 24. 3. 1749 ve věku 63 let, totožnost dosud nepotvrzena.": [
    "Tochter von Valentin, Braut 1718; Mutter von Josef Walsch. Die Abschrift nennt eine mögliche Namensvetterin, gestorben am 24.3.1749 mit 63 Jahren; Identität noch unbestätigt.",
    "Daughter of Valentin, bride in 1718; mother of Josef Walsch. The transcription records a possible namesake who died on 24 March 1749 aged 63; identity not yet confirmed."
  ],
  "Bartholomäus (Bartoloměj), otec Johanny Fuchs podle přepisu jejího sňatku 1750. Její křest a sňatek rodičů zatím nenalezeny.": [
    "Bartholomäus (Bartoloměj), Vater von Johanna Fuchs laut Abschrift ihrer Heirat 1750. Ihre Taufe und die Heirat ihrer Eltern wurden noch nicht gefunden.",
    "Bartholomäus (Bartoloměj), father of Johanna Fuchs according to the transcription of her 1750 marriage. Her baptism and parents' marriage have not yet been found."
  ],
  "Sedlák, manžel Johanny Fuchs. Přepisy: křest 1725, sňatek 1750 a úmrtí 1775 (věk přibližně souhlasí). Dům č. 6 spojuje sňatek syna Mathese 1789; křest vnučky Apollonie 1803 jej uvádí jako dědečka.": [
    "Bauer, Ehemann von Johanna Fuchs. Abschriften: Taufe 1725, Heirat 1750 und Tod 1775 (Alter stimmt ungefähr überein). Haus Nr. 6 verbindet die Heirat des Sohnes Mathes 1789; die Taufe der Enkelin Apollonie 1803 nennt ihn als Großvater.",
    "Farmer, husband of Johanna Fuchs. Transcriptions: baptism 1725, marriage 1750 and death 1775 (age approximately matches). House no. 6 links the marriage of his son Mathes in 1789; granddaughter Apollonie's 1803 baptism names him as grandfather."
  ],
  "Nevěsta Josefa Walsche, dcera Barthla Fuchse z Greifendorfu. Přepis sňatku 1750 uvádí rodné příjmení Fuchs. Matka dětí Josefa, včetně Mathiase 1761; jako žena zesnulého Josefa uvedena ještě roku 1775. Narození a úmrtí nejsou doloženy.": [
    "Braut von Josef Walsch, Tochter von Barthl Fuchs aus Greifendorf. Die Heiratsabschrift 1750 nennt den Geburtsnamen Fuchs. Mutter von Josefs Kindern, darunter Mathias 1761; 1775 noch als Ehefrau des verstorbenen Josef genannt. Geburt und Tod sind unbelegt.",
    "Bride of Josef Walsch, daughter of Barthl Fuchs of Greifendorf. The 1750 marriage transcription gives her maiden name Fuchs. Mother of Josef's children, including Mathias in 1761; mentioned in 1775 as the wife of the late Josef. Birth and death are undocumented."
  ],
  "Otec Johanny podle H5; silně pravděpodobně Mathias pokřtěný 18. 2. 1761, syn Josefa a Johanny. Sňatek Mathese 1789 v domě č. 6 uvádí věk o dva roky odlišný; křest Apollonie 1803 uvádí dědečka Josefa. Přesná návaznost na Johannu 1818 a datum úmrtí ještě k ověření.": [
    "Vater von Johanna laut H5; sehr wahrscheinlich der am 18.2.1761 getaufte Mathias, Sohn von Josef und Johanna. Die Heirat von Mathes 1789 in Haus Nr. 6 nennt ein um zwei Jahre abweichendes Alter; Apollonies Taufe 1803 nennt Großvater Josef. Die genaue Verbindung zu Johanna 1818 und der Tod sind noch zu prüfen.",
    "Father of Johanna according to H5; highly likely Mathias baptized 18 February 1761, son of Josef and Johanna. Mathes's 1789 marriage at house no. 6 gives an age differing by two years; Apollonie's 1803 baptism names grandfather Josef. The exact link to Johanna in 1818 and the death date still require verification."
  ],
  "Učitel. V retrospektivním zápisu 1872 uvedeno Sklené č. 16. Jeho původ nebyl zatím zjištěn.": [
    "Lehrer. Im rückblickenden Eintrag von 1872 ist Sklené Nr. 16 angegeben. Seine Herkunft ist noch unbekannt.",
    "Teacher. The retrospective 1872 record gives Sklené no. 16. His origins have not yet been established."
  ],
  "Také Johana Válšová. Dcera Mathiase Walsche, matka Jana Antonína.": [
    "Auch Johana Válšová. Tochter von Mathias Walsch, Mutter von Jan Antonín.",
    "Also Johana Válšová. Daughter of Mathias Walsch, mother of Jan Antonín."
  ],
  "Shoda s Janem Haške, pololáníkem roku 1872, je silná, nikoli definitivní. Pravděpodobně vdovec při sňatku 1860.": [
    "Die Übereinstimmung mit Jan Haške, Halbhüfner 1872, ist stark, aber nicht endgültig. Wahrscheinlich Witwer bei der Heirat 1860.",
    "The match with Jan Haške, a half-hide farmer in 1872, is strong but not definitive. Probably a widower at the 1860 marriage."
  ],
  "Matka Adolfa 1872. Pravděpodobně nevěsta 1860. Otcovo jméno vyžaduje ověření.": [
    "Mutter von Adolf 1872. Wahrscheinlich die Braut von 1860. Der Name ihres Vaters muss geprüft werden.",
    "Mother of Adolf in 1872. Probably the bride of 1860. Her father's name needs verification."
  ],
  "Rolník ve Vítějevsi č. 31. Rodiče Jan a Terezie.": [
    "Landwirt in Vítějeves Nr. 31. Eltern: Jan und Terezie.",
    "Farmer in Vítějeves no. 31. Parents: Jan and Terezie."
  ],
  "Matka mladšího Adolfa. Sňatek je zatím nedoložen samostatnou matrikou.": [
    "Mutter des jüngeren Adolf. Die Heirat ist noch nicht durch einen eigenen Matrikeleintrag belegt.",
    "Mother of the younger Adolf. The marriage is not yet documented by a separate register entry."
  ],
  "Sčítací arch 1921 uvádí narození 11. 5. 1909 ve Vítějevsi, stejně jako náhrobek. Rodný list syna uvádí 11. 5. 1905; tato možnost zůstává evidována, vlastní matrika narození dosud nenalezena.": [
    "Die Volkszählung von 1921 nennt die Geburt am 11.5.1909 in Vítějeves, ebenso der Grabstein. Die Geburtsurkunde des Sohnes nennt 11.5.1905; diese Alternative bleibt dokumentiert, der originale Geburtseintrag wurde noch nicht gefunden.",
    "The 1921 census gives 11 May 1909 in Vítějeves, matching the gravestone. The son's birth certificate gives 11 May 1905; this alternative is retained, and the original birth entry has not been found."
  ],
  "Matka mladšího Adolfa. Sčítací arch z roku 1921 uvádí rodiště Rosíčka, soudní okres Kunštát, Morava. Sňatek je zatím nedoložen samostatnou matrikou.": [
    "Mutter des jüngeren Adolf. Die Volkszählung von 1921 nennt den Geburtsort Rosíčka, Gerichtsbezirk Kunštát, Mähren. Der originale Heiratseintrag fehlt noch.",
    "Mother of the younger Adolf. The 1921 census gives Rosíčka, judicial district Kunštát, Moravia, as her birthplace. The original marriage entry has not yet been found."
  ],
  "Rodný list syna uvádí 11. 5. 1905, náhrobek 11. 5. 1909. Rozpor nelze rozhodnout bez matriky narození.": [
    "Die Geburtsurkunde des Sohnes nennt den 11.5.1905, der Grabstein den 11.5.1909. Ohne Geburtsmatrikel ist der Widerspruch nicht auflösbar.",
    "The son's birth certificate gives 11 May 1905, the gravestone 11 May 1909. The discrepancy cannot be resolved without the birth register."
  ],
  "Syn Adolfa a Marie. Dřívější přepis uvádí změnu příjmení 6. 9. 1974.": [
    "Sohn von Adolf und Marie. Eine frühere Abschrift nennt die Namensänderung am 6.9.1974.",
    "Son of Adolf and Marie. An earlier transcription gives a surname change on 6 September 1974."
  ],
  "Rodinný údaj o původu z Bohuňova. Linie Viléma, Vincence a Fabiána Štěrbových dle soupisu z 28. 12.; vazby čekají na přesné matriční doklady.": [
    "Familienangabe zur Herkunft aus Bohuňov. Die Linie Vilém, Vincenc und Fabián Štěrba folgt der Zusammenstellung vom 28.12.; genaue Matrikelbelege für die Verbindungen fehlen noch.",
    "Family information on origins in Bohuňov. The line of Vilém, Vincenc and Fabián Štěrba follows the 28 December compilation; exact register evidence for the links is still needed."
  ],
  "Domkář č. 86, otec Daniela, datum narození a sňatku zatím neznámé.": [
    "Häusler Nr. 86, Vater von Daniel; Geburts- und Heiratsdatum noch unbekannt.",
    "Cottager at no. 86, father of Daniel; birth and marriage dates still unknown."
  ],
  "Matka Daniela. Čtení křestního jména je nejisté.": [
    "Mutter von Daniel. Die Lesung des Vornamens ist unsicher.",
    "Mother of Daniel. The reading of her given name is uncertain."
  ],
  "Domkář č. 66, otec Anny.": [
    "Häusler Nr. 66, Vater von Anna.",
    "Cottager at no. 66, father of Anna."
  ],
  "Domkář č. 86. Zemřel před 4. 2. 1840.": [
    "Häusler Nr. 86. Gestorben vor dem 4.2.1840.",
    "Cottager at no. 86. Died before 4 February 1840."
  ],
  "Při sňatku asi 25 let, dcera Matěje. Rok narození je odhad.": [
    "Bei der Heirat etwa 25 Jahre alt, Tochter von Matěj. Geburtsjahr geschätzt.",
    "About 25 at marriage, daughter of Matěj. Birth year estimated."
  ],
  "Otec Kateřiny. Číslo domu 72 nebo 74 je nejisté.": [
    "Vater von Kateřina. Hausnummer 72 oder 74 ist unsicher.",
    "Father of Kateřina. House number 72 or 74 is uncertain."
  ],
  "Domkář č. 86. Věk asi 35 let při sňatku 1840; vlastní křest zatím nenalezen.": [
    "Häusler Nr. 86. Bei der Heirat 1840 etwa 35 Jahre alt; eigene Taufe noch nicht gefunden.",
    "Cottager at no. 86. About 35 at marriage in 1840; his own baptism not yet found."
  ],
  "Dcera Františka Kováře.": [
    "Tochter von František Kovář.",
    "Daughter of František Kovář."
  ],
  "Obuvník 1873, čtvrtláník 1876. Datum úmrtí 20. 10. 1938 se zatím nepotvrdilo.": [
    "Schuhmacher 1873, Viertelhüfner 1876. Das Todesdatum 20.10.1938 ist noch unbestätigt.",
    "Shoemaker in 1873, quarter-hide farmer in 1876. The death date 20 October 1938 is not yet confirmed."
  ],
  "V oddacím zápisu uvedena jako 28letá, podle data narození jí bylo 27 let.": [
    "Im Heiratseintrag als 28-jährig angegeben; laut Geburtsdatum war sie 27.",
    "Recorded as 28 in the marriage entry; her date of birth indicates she was 27."
  ],
  "Narozen v domě č. 82. Syn Josefa a Veroniky.": [
    "Geboren in Haus Nr. 82. Sohn von Josef und Veronika.",
    "Born at house no. 82. Son of Josef and Veronika."
  ],
  "Narození uvádí oddací zápis, vlastní křest zatím není dohledán v tomto soupisu.": [
    "Das Geburtsdatum steht im Heiratseintrag; die eigene Taufe wurde in dieser Zusammenstellung noch nicht gefunden.",
    "Birth is recorded in the marriage entry; her own baptism has not yet been located in this compilation."
  ],
  "Matka Adolfa narozeného 1934. Datum narození dle dřívějšího rodinného přepisu, vlastní křest dosud neověřen.": [
    "Mutter des 1934 geborenen Adolf. Geburtsdatum laut früherer Familienabschrift, eigene Taufe noch nicht geprüft.",
    "Mother of Adolf born in 1934. Birth date from an earlier family transcription; her own baptism is not yet verified."
  ],
  "Otec kandidáta Matyáše; příjmení nejisté. Není potvrzeným předkem.": [
    "Vater des Kandidaten Matyáš; Nachname unsicher. Kein bestätigter Vorfahr.",
    "Father of the candidate Matyáš; surname uncertain. Not a confirmed ancestor."
  ],
  "Matka kandidáta Matyáše, rodné příjmení neznámé.": [
    "Mutter des Kandidaten Matyáš; Geburtsname unbekannt.",
    "Mother of the candidate Matyáš; maiden name unknown."
  ],
  "Oddací zápis uvádí 25 let. Možný křest 16. 5. 1769, totožnost nejistá.": [
    "Der Heiratseintrag nennt 25 Jahre. Mögliche Taufe am 16.5.1769, Identität unsicher.",
    "The marriage entry gives age 25. Possible baptism 16 May 1769, identity uncertain."
  ],
  "Také Viperina. Sňatek doložen, příslušnost k přímé rodové větvi závisí na ověření Jána.": [
    "Auch Viperina. Heirat belegt; Zugehörigkeit zur direkten Linie hängt von der Überprüfung von Ján ab.",
    "Also Viperina. Marriage documented; connection to the direct line depends on verifying Ján."
  ],
  "Sňatek z roku 1824 je doložen; možný křest 26. 12. 1800 není definitivně přiřazen.": [
    "Heirat 1824 belegt; mögliche Taufe am 26.12.1800 noch nicht endgültig zugeordnet.",
    "Marriage in 1824 documented; possible baptism on 26 December 1800 not definitively assigned."
  ],
  "V křtu Petra jako Mária Piszon. Její sňatek je doložen.": [
    "In Peters Taufe als Mária Piszon verzeichnet. Ihre Heirat ist belegt.",
    "Recorded as Mária Piszon in Petr's baptism. Her marriage is documented."
  ],
  "Petrus / Péter Szalay. Sklenář, při sňatku bydlel v Hutech č. 64. Křest 1845 je velmi pravděpodobně jeho. Možní další potomci jsou uvedeni u pramene S9.": [
    "Petrus / Péter Szalay. Glaser; wohnte bei der Heirat in Huty Nr. 64. Die Taufe 1845 ist sehr wahrscheinlich seine. Mögliche weitere Nachkommen sind bei Quelle S9 aufgeführt.",
    "Petrus / Péter Szalay. Glazier; lived in Huty no. 64 at marriage. The 1845 baptism is very likely his. Possible additional descendants are listed in source S9."
  ],
  "Veronica Kurany / Kuran. Při sňatku 1871 jí bylo 17 let, bydliště Malé Borové č. 24. Vlastní křest hledáme ve sv. 288, str. 1–159.": [
    "Veronica Kurany / Kuran. Bei der Heirat 1871 17 Jahre alt, wohnhaft in Malé Borové Nr. 24. Ihre Taufe wird in Bd. 288, S. 1–159 gesucht.",
    "Veronica Kurany / Kuran. Aged 17 at her 1871 marriage, residing in Malé Borové no. 24. Her own baptism is being sought in vol. 288, pp. 1–159."
  ],
  "Joannes Gazda, otec Michala narozeného 2. 10. 1864. Shoda domu a věku v G2 a G3 silně podporuje návaznost na přímou větev. Narození a úmrtí neznámé.": [
    "Joannes Gazda, Vater von Michal, geboren am 2.10.1864. Übereinstimmung von Haus und Alter in G2 und G3 stützt die Verbindung zur direkten Linie stark. Geburt und Tod unbekannt.",
    "Joannes Gazda, father of Michal born 2 October 1864. Matching house and age in G2 and G3 strongly support the connection to the direct line. Birth and death unknown."
  ],
  "Susanna Hlavajcsik, matka Michala 1864. Příjmení uvedeno v originálu a indexu; přesná slovenská podoba a životní data zatím neověřeny.": [
    "Susanna Hlavajcsik, Mutter von Michal 1864. Nachname im Original und Index; genaue slowakische Form und Lebensdaten noch ungeprüft.",
    "Susanna Hlavajcsik, mother of Michal in 1864. Surname appears in the original and index; exact Slovak form and life dates not yet verified."
  ],
  "Josephus Vahan, otec Anny 1868 i Anny 1870, obě č. 91. Shoda domu a věku nevěsty G2 a úmrtí starší Anny v č. 91 roku 1869 (G6) silně podporují rodičovství. Narození a úmrtí neznámé.": [
    "Josephus Vahan, Vater von Anna 1868 und Anna 1870, beide Haus Nr. 91. Übereinstimmung von Haus und Alter der Braut G2 sowie Tod der älteren Anna in Nr. 91 im Jahr 1869 (G6) stützen die Elternschaft stark. Geburt und Tod unbekannt.",
    "Josephus Vahan, father of Anna in both 1868 and 1870, both at no. 91. Matching house and age of the bride in G2 and the elder Anna's death at no. 91 in 1869 (G6) strongly support parentage. Birth and death unknown."
  ],
  "Johanna Shott / Sholth, matka Anny 1868 i 1870, v obou zápisech manželka Josepha Vahana. Úmrtní záznam starší Anny v č. 91 (G6) podporuje rozlišení dcer. Rodný tvar jména a životní data ověřit.": [
    "Johanna Shott / Sholth, Mutter von Anna 1868 und 1870, in beiden Einträgen Ehefrau von Joseph Vahan. Der Todeseintrag der älteren Anna in Nr. 91 (G6) stützt die Unterscheidung der Töchter. Geburtsname und Lebensdaten noch prüfen.",
    "Johanna Shott / Sholth, mother of Anna in 1868 and 1870, wife of Joseph Vahan in both entries. The elder Anna's death record at no. 91 (G6) supports distinguishing the daughters. Birth name and life dates require verification."
  ],
  "Michael Gazda, při sňatku 1892 vdovec, 27 let, č. 87. Křest 2. 10. 1864 v témže domě a shodný věk představují silné potvrzení totožnosti. První sňatek a úmrtí zatím neověřeny.": [
    "Michael Gazda, bei der Heirat 1892 Witwer, 27 Jahre, Nr. 87. Taufe am 2.10.1864 im selben Haus und übereinstimmendes Alter stützen die Identität stark. Erste Heirat und Tod noch ungeprüft.",
    "Michael Gazda, widower at his 1892 marriage, aged 27, no. 87. Baptism on 2 October 1864 at the same house and matching age strongly support his identity. First marriage and death not yet verified."
  ],
  "Anna Vahan, při sňatku 22 let, č. 91. Křest 31. 1. 1870 v témže domě silně odpovídá věku a adrese. Starší stejnojmenná dcera z roku 1868 velmi pravděpodobně zemřela 19. 2. 1869 ve stejném domě (G6). Úmrtí nevěsty neznámé.": [
    "Anna Vahan, bei der Heirat 22 Jahre alt, Nr. 91. Taufe am 31.1.1870 im selben Haus stimmt mit Alter und Adresse gut überein. Die ältere gleichnamige Tochter von 1868 starb sehr wahrscheinlich am 19.2.1869 im selben Haus (G6). Tod der Braut unbekannt.",
    "Anna Vahan, aged 22 at marriage, no. 91. Baptism on 31 January 1870 at the same house matches age and address closely. The elder namesake daughter born in 1868 very likely died on 19 February 1869 at the same house (G6). The bride's death is unknown."
  ],
  "Sklenář ve Slatinicích, narozen v Hutech čp. 59. Křestní přípis uvádí sňatek s vdovou Annou 1923 (patrně Fuzia). Možné sourozence podle WikiTree je nutno ověřit v matrikách.": [
    "Glaser in Slatinice, geboren in Huty Nr. 59. Der Taufnachtrag nennt die Heirat mit der Witwe Anna 1923 (vermutlich Fuzia). Mögliche Geschwister laut WikiTree müssen in den Matrikeln geprüft werden.",
    "Glazier in Slatinice, born in Huty no. 59. The baptism annotation records marriage to the widow Anna in 1923 (probably Fuzia). Possible siblings according to WikiTree must be verified in the registers."
  ],
  "Narozena 6. 2. 1894, pokřtěna 7. 2. 1894 v Hutech; rodiče Michal Gazda a Anna Vahan. Přesné datum narození se shoduje s rodinnými doklady z roku 1956 (Gyzdová, Jakda, Vakano…); původní křestní zápis upřesňuje pravopis. Totožnost s vdovou z přípisu 1923 zbývá doložit. Úmrtí neznámé.": [
    "Geboren am 6.2.1894, getauft am 7.2.1894 in Huty; Eltern Michal Gazda und Anna Vahan. Das genaue Geburtsdatum stimmt mit den Familiendokumenten von 1956 überein (Gyzdová, Jakda, Vakano…); der Originaltaufeintrag präzisiert die Schreibweise. Identität mit der Witwe des Nachtrags 1923 noch zu belegen. Tod unbekannt.",
    "Born 6 February 1894, baptized 7 February 1894 in Huty; parents Michal Gazda and Anna Vahan. The exact birth date matches family documents from 1956 (Gyzdová, Jakda, Vakano…); the original baptism clarifies spelling. Identity with the widow in the 1923 annotation remains to be demonstrated. Death unknown."
  ],
  "Dcera Tomáše a Anny, zdravotní sestra. Rodný list: Slatinice, sv. V, roč. 1930, str. 117, č. 4, vydán 24. 11. 1956. Sňatek v Lutíně, sv. 1, roč. 1956, str. 69, č. 21. Úmrtní zápis Brněnec, sv. 1, roč. 2012, str. 21, č. 3.": [
    "Tochter von Tomáš und Anna, Krankenschwester. Geburtsurkunde: Slatinice, Bd. V, Jg. 1930, S. 117, Nr. 4, ausgestellt am 24.11.1956. Heirat in Lutín, Bd. 1, Jg. 1956, S. 69, Nr. 21. Todeseintrag Brněnec, Bd. 1, Jg. 2012, S. 21, Nr. 3.",
    "Daughter of Tomáš and Anna, nurse. Birth certificate: Slatinice, vol. V, year 1930, p. 117, no. 4, issued 24 November 1956. Marriage in Lutín, vol. 1, year 1956, p. 69, no. 21. Death record Brněnec, vol. 1, year 2012, p. 21, no. 3."
  ],
  "V roce 1930 uveden jako zemědělský dělník v Sulkovci čp. 15. Tkadlec ze Svitávky, 26 let při sňatku 1896. Syn Václava Kučery a Františky Kinclové, otec Františka 1906.": [
    "1930 als Landarbeiter in Sulkovec Nr. 15 genannt. Weber aus Svitávka, 26 Jahre bei der Heirat 1896. Sohn von Václav Kučera und Františka Kinclová, Vater von František 1906.",
    "Recorded in 1930 as an agricultural laborer in Sulkovec no. 15. Weaver from Svitávka, aged 26 at marriage in 1896. Son of Václav Kučera and Františka Kinclová, father of František in 1906."
  ],
  "V oddacím zápisu dcery Josefy uveden jako domkář v Hlásnici čp. 22.": [
    "Im Heiratseintrag seiner Tochter Josefa als Häusler in Hlásnice Nr. 22 genannt.",
    "Recorded in daughter Josefa's marriage entry as a cottager in Hlásnice no. 22."
  ],
  "Matka Josefy. Oddací zápis dcery přímo uvádí rodné příjmení Peterková a původ z Hlásnice čp. 14.": [
    "Mutter von Josefa. Der Heiratseintrag der Tochter nennt ausdrücklich den Geburtsnamen Peterková und die Herkunft aus Hlásnice Nr. 14.",
    "Mother of Josefa. Her daughter's marriage entry explicitly gives the maiden name Peterková and origins in Hlásnice no. 14."
  ],
  "Narozen v Sulkovci č. 22. Při sňatku 29. 4. 1930 obuvnický pomocník, bydliště Sulkovec č. 15; později dělník. Otec Františka narozeného 1932.": [
    "Geboren in Sulkovec Nr. 22. Bei der Heirat am 29.4.1930 Schuhmachergehilfe, wohnhaft in Sulkovec Nr. 15; später Arbeiter. Vater des 1932 geborenen František.",
    "Born in Sulkovec no. 22. Shoemaker's assistant at his marriage on 29 April 1930, living in Sulkovec no. 15; later a laborer. Father of František born in 1932."
  ],
  "Při sňatku bydlela v Hlásnici čp. 22. Poznámka k narození odkazuje na fol. 108. Matka Františka narozeného 1932.": [
    "Bei der Heirat wohnhaft in Hlásnice Nr. 22. Geburtsvermerk verweist auf Fol. 108. Mutter des 1932 geborenen František.",
    "Living in Hlásnice no. 22 at marriage. Birth note refers to folio 108. Mother of František born in 1932."
  ],
  "Úředník. Syn Františka a Josefy. Narozen v Sulkovci č. 64; matrika sv. IV, roč. 1932, str. 96, č. 2. Sňatek 1956 v Lutíně, sv. 1, str. 69, č. 21. Úmrtní zápis Letovice, sv. 2, roč. 2004, str. 76, č. 86.": [
    "Angestellter. Sohn von František und Josefa. Geboren in Sulkovec Nr. 64; Matrikel Bd. IV, Jg. 1932, S. 96, Nr. 2. Heirat 1956 in Lutín, Bd. 1, S. 69, Nr. 21. Todeseintrag Letovice, Bd. 2, Jg. 2004, S. 76, Nr. 86.",
    "Clerk. Son of František and Josefa. Born in Sulkovec no. 64; register vol. IV, year 1932, p. 96, no. 2. Marriage 1956 in Lutín, vol. 1, p. 69, no. 21. Death record Letovice, vol. 2, year 2004, p. 76, no. 86."
  ],
  "Při sňatku 1896 29 let, Sulkovec č. 13, dcera Ignáce Krčila a Josefy rozené Dvořákové. Matka Františka 1906.": [
    "Bei der Heirat 1896 29 Jahre alt, Sulkovec Nr. 13, Tochter von Ignác Krčil und Josefa geb. Dvořáková. Mutter von František 1906.",
    "Aged 29 at marriage in 1896, Sulkovec no. 13, daughter of Ignác Krčil and Josefa née Dvořáková. Mother of František in 1906."
  ],
  "Otec Josefy Krčilové. Při sňatku vnuka označen jako podruh v Sulkovci.": [
    "Vater von Josefa Krčilová. Bei der Heirat des Enkels als Einlieger in Sulkovec bezeichnet.",
    "Father of Josefa Krčilová. Described as a lodger in Sulkovec at his grandson's marriage."
  ],
  "Matka Josefy Krčilové podle jejího sňatku.": [
    "Mutter von Josefa Krčilová laut deren Heirat.",
    "Mother of Josefa Krčilová according to her marriage record."
  ],
  "Podruh v Rybném č. 59. Při sňatku uvedeno datum narození 26. 2. 1842. Josefův sňatek 1896 uvádí zemřelého otce stejného jména a stejnou matku Františku Kinclovou. Totožnost velmi pravděpodobná.": [
    "Einlieger in Rybné Nr. 59. Bei der Heirat ist das Geburtsdatum 26.2.1842 angegeben. Josefs Heirat 1896 nennt einen verstorbenen Vater gleichen Namens und dieselbe Mutter Františka Kinclová. Identität sehr wahrscheinlich.",
    "Lodger in Rybné no. 59. The marriage records birth on 26 February 1842. Josef's 1896 marriage names a deceased father of the same name and the same mother Františka Kinclová. Identity highly probable."
  ],
  "Františka Kincl, evangelického vyznání. V oddacím zápisu narozena 29. 11. 1832, dcera Jiřího Kincla a Kateřiny. V sňatku Josefa 1896 uvedena jako jeho matka.": [
    "Františka Kincl, evangelisch. Im Heiratseintrag geboren am 29.11.1832, Tochter von Jiří Kincl und Kateřina. Bei Josefs Heirat 1896 als seine Mutter genannt.",
    "Františka Kincl, Protestant. Marriage entry gives birth on 29 November 1832, daughter of Jiří Kincl and Kateřina. Named as Josef's mother in his 1896 marriage."
  ],
  "Podruh v Rybném č. 59, otec Václava narozeného 1842.": [
    "Einlieger in Rybné Nr. 59, Vater des 1842 geborenen Václav.",
    "Lodger at Rybné no. 59, father of Václav born 1842."
  ],
  "Matka Václava narozeného 1842; rodné příjmení je z výřezu nejistě čitelné jako Soblasa. Nutno ověřit.": [
    "Mutter des 1842 geborenen Václav; der Geburtsname ist im Ausschnitt unsicher als Soblasa lesbar. Muss geprüft werden.",
    "Mother of Václav born 1842; the maiden name in the excerpt is uncertainly read as Soblasa. Needs verification."
  ],
  "Chalupník z Damašku č. 14; otec Františky Kinclové.": [
    "Kleinbauer aus Damašek Nr. 14; Vater von Františka Kinclová.",
    "Smallholder from Damašek no. 14; father of Františka Kinclová."
  ],
  "Matka Františky Kinclové. V oddacím výřezu pravděpodobně rozená Vít z Kamence č. 72; čtení ověřit.": [
    "Mutter von Františka Kinclová. Im Heiratsausschnitt vermutlich geb. Vít aus Kamenec Nr. 72; Lesung prüfen.",
    "Mother of Františka Kinclová. In the marriage excerpt probably née Vít from Kamenec no. 72; reading requires verification."
  ],
  "Narozen 11. 10. 1902 v Prostředním Poříčí č. 41. Rodinná linie od Věry k Vincencovi podle soupisu 28. 12. 2026; ověřit originální doklady.": [
    "Geboren am 11.10.1902 in Prostřední Poříčí Nr. 41. Familienlinie von Věra bis Vincenc laut Zusammenstellung vom 28.12.2026; Originaldokumente prüfen.",
    "Born 11 October 1902 in Prostřední Poříčí no. 41. Family line from Věra to Vincenc according to the 28 December 2026 compilation; verify original documents."
  ],
  "Narozen 16. 11. 1871 dle rodinného soupisu. Otec Viléma, syn Fabiána a Antonie podle soupisu; ověřit jednotlivé vazby.": [
    "Geboren am 16.11.1871 laut Familienzusammenstellung. Vater von Vilém, Sohn von Fabián und Antonie laut Zusammenstellung; einzelne Verbindungen prüfen.",
    "Born 16 November 1871 according to family compilation. Father of Vilém, son of Fabián and Antonie according to the compilation; verify individual relationships."
  ],
  "V rodinné linii otec Vincence. Sňatek s Antonií, vlastní křest a rodiče dosud nedoloženi.": [
    "In der Familienlinie Vater von Vincenc. Heirat mit Antonie, eigene Taufe und Eltern noch unbelegt.",
    "Father of Vincenc in the family line. Marriage to Antonie, own baptism and parents not yet documented."
  ],
  "Uváděná matka Vincence. Pravopis rodného příjmení není ověřen.": [
    "Angegebene Mutter von Vincenc. Schreibweise des Geburtsnamens nicht geprüft.",
    "Reported mother of Vincenc. Spelling of maiden name not verified."
  ],
  "Oba rodové směry jsou spojeny přes anonymní výchozí osobu. Veřejná verze neukazuje osobní údaje žijících příbuzných.": [
    "Beide Familienlinien sind über eine anonyme Ausgangsperson verbunden. Die öffentliche Version zeigt keine persönlichen Daten lebender Verwandter.",
    "Both family lines are connected through an anonymous starting person. The public version does not show personal data of living relatives."
  ],
  "Dcera Františka Kučery a Marie Salajové. Veřejný anonymní uzel.": [
    "Tochter von František Kučera und Marie Salajová. Öffentlicher anonymer Knoten.",
    "Daughter of František Kučera and Marie Salajová. Public anonymous node."
  ],
  "Syn Adolfa Hašky a Věry Štěrbové. Veřejný anonymní uzel.": [
    "Sohn von Adolf Haška und Věra Štěrbová. Öffentlicher anonymer Knoten.",
    "Son of Adolf Haška and Věra Štěrbová. Public anonymous node."
  ],
  "Bratr Marie podle rodinné informace, svobodný, zemřel v Boskovicích. Úmrtní zápis Boskovice, sv. 1, roč. 2001, list 2, č. 3.": [
    "Bruder von Marie laut Familienangabe, ledig, gestorben in Boskovice. Todeseintrag Boskovice, Bd. 1, Jg. 2001, Blatt 2, Nr. 3.",
    "Brother of Marie according to family information, unmarried, died in Boskovice. Death record Boskovice, vol. 1, year 2001, sheet 2, no. 3."
  ]
};
export function localSummary(lang:Language,value:string):string {return lang==='cs'?value:personTranslations[value]?.[lang==='de'?0:1]??value;}

Object.assign(personTranslations,{
 "Otec Adolfa 1872, pololáník ve Vítějevsi č. 44. V originále H10 zemřel Jan Haschke, rolník ze stejného domu, 20. 11. 1889 ve věku 71 let; pohřeb 22. 11. 1889. Shoda domu, jména, povolání a věku s H3 a H5 činí totožnost silně pravděpodobnou. Křest H5 (25. 12. 1818) a sňatek H4 (1860) nadále evidujeme s dosavadní jistotou. V H3 označen katolík, v H10 patrně nekatolík; náboženský přechod a jeho datum dosud neověřeny.":["Vater von Adolf (1872), Halbhüfner in Vítějeves Nr. 44. Laut Original H10 starb Jan Haschke, Landwirt aus demselben Haus, am 20.11.1889 im Alter von 71 Jahren; Bestattung am 22.11.1889. Haus, Name, Beruf und Alter stimmen mit H3 und H5 überein, Identität sehr wahrscheinlich. Taufe H5 (25.12.1818) und Heirat H4 (1860) behalten ihren bisherigen Sicherheitsgrad. H3 nennt ihn katholisch, H10 offenbar nichtkatholisch; ein Konfessionswechsel und dessen Datum sind noch nicht bestätigt.","Father of Adolf (1872), half-hide farmer in Vítějeves no. 44. Original H10 records Jan Haschke, farmer of the same house, dying on 20 November 1889 aged 71; burial 22 November 1889. House, name, occupation and age match H3 and H5, making the identification highly probable. Baptism H5 (25 December 1818) and marriage H4 (1860) retain their previous confidence. H3 describes him as Catholic, H10 apparently non-Catholic; a conversion and its date remain unverified."],
 "Dcera Josefa a Johanny podle přepisu křtů. Přepis úmrtí uvádí 30. 1. 1753 Annu Walsch, dceru Josefa, ve věku tří let; jméno, otec i věk souhlasí. Totožnost silně pravděpodobná, originální zápis dosud nenalezen.":["Tochter von Josef und Johanna laut Taufabschrift. Die Sterbeabschrift nennt am 30.1.1753 Anna Walsch, Tochter von Josef, drei Jahre alt; Name, Vater und Alter stimmen überein. Identität sehr wahrscheinlich, Originaleintrag noch nicht gefunden.","Daughter of Josef and Johanna according to the baptism transcription. The death transcription lists Anna Walsch, daughter of Josef, aged three, on 30 January 1753; name, father and age match. Identification highly probable; original entry not yet found."],
 "Matka Adolfa 1872. Pravděpodobně nevěsta 1860. Otcovo jméno vyžaduje ověření: v indexu H4 Johann Meisel, v H3 možná Josef.":["Mutter von Adolf (1872). Wahrscheinlich die Braut von 1860. Der Name ihres Vaters muss geprüft werden: im Index H4 Johann Meisel, in H3 möglicherweise Josef.","Mother of Adolf (1872). Probably the bride of 1860. Her father's name needs verification: Johann Meisel in index H4, possibly Josef in H3."],
 "Matka Josefy. Oddací zápis dcery přímo uvádí rodné příjmení Peterková a původ z Hlásnice čp. 14. Alternativní starší index K4 uváděl jinou Marii; nelze ztotožnit.":["Mutter von Josefa. Der Heiratseintrag der Tochter nennt ausdrücklich den Geburtsnamen Peterková und die Herkunft aus Hlásnice Nr. 14. Der ältere Index K4 nennt eine andere Marie; die Identität ist nicht geklärt.","Mother of Josefa. Her daughter's marriage entry explicitly gives the maiden name Peterková and origin in Hlásnice no. 14. The older index K4 listed another Marie; the identity cannot be established."],
 "Starší stejnojmenná sestra Anny Vahanové 1870, rodiče Josephus Vahan a Johanna Sholth podle G5. Pravděpodobně zemřela 19. 2. 1869; G6 neuvádí rodiče, totožnost podporuje shoda jména a domu.":["Ältere gleichnamige Schwester von Anna Vahanová (1870), Eltern Josephus Vahan und Johanna Sholth laut G5. Wahrscheinlich gestorben am 19.2.1869; G6 nennt keine Eltern, doch Name und Haus stimmen überein.","Older sister of the same name of Anna Vahanová (1870), parents Josephus Vahan and Johanna Sholth according to G5. Probably died on 19 February 1869; G6 does not name parents, but the name and house match."],
 "Dítě uvedené v přepisu křtů Skleného; originální snímek zatím neověřen.":["Kind in der Taufabschrift von Sklené; Originalaufnahme noch nicht überprüft.","Child listed in the Sklené baptism transcription; original image not yet verified."]
});
