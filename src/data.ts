import type { Person, Relationship, Union, Source, Confidence } from './model.ts';
import {evidence} from './evidence.ts';
const fs = (id:string, title:string, reference:string, description:string, ark:string, type:Source['type']='register'):Source => ({id,title,reference,description,archive:'FamilySearch',url:'https://www.familysearch.org/ark:/61903/3:1:'+ark,type});
const s = (id:string,title:string,archive:string,reference:string,description:string,type:Source['type']='register',url?:string):Source => ({id,title,archive,reference,description,type,url});
const sourceBase: Source[] = [
  s('H1','Rodný list Adolfa (1934)','Rodinný archiv','Rodinný doklad, přepis v soupisu z 27. 12. 2026','Uvádí narození otce Adolfa 11. 5. 1905 a jeho rodiče Adolfa a Františku. Soukromý sken není publikován.','family'),
  s('H2','Rodinný náhrobek Haškových','Rodinný archiv','Fotografie náhrobku','Uvádí u mladšího Adolfa rok 1909, v rozporu s H1; dále data Adolfa staršího, Františky, Adolfa 1934 a Věry.','family'),
  fs('H3','Narození a křest Adolfa Haške','Bělá nad Svitavou, kniha 40910, snímek 39/131, třetí řádek','10. 12. 1872. Jan, pololáník, syn učitele Jana Haške ve Skleném č. 16 a Johany Válšové; matka Terezie Meisl.','3QS7-L9S1-V94X?i=38'),
  fs('H4','Sňatek Johanna Haschke a Theresie','Křenov, snímek 107/138, str. 256, třetí řádek vlevo','12. 6. 1860. Ženich 41 let, vdovec. Totožnost s Janem Antonínem je silně pravděpodobná, otec nevěsty nejistý.','33SQ-G51B-6BF'),
  fs('H5','Křest Johanna Antona Haschke','Sklené, M29-2389, snímek 56/91, str. 107, první řádek vpravo','25. 12. 1818. Otec Johann Haschke, učitel; matka Johanna, dcera Mathiase Walsche.','33SQ-G5DP-98SV?i=55'),
  fs('D1','Sňatek Josefa Ducháčka a Leopoldiny Janků','Kniha 130-4326, snímek 68, spodní řádek','17. 9. 1907. Josef narozen 20. 5. 1876, Leopoldina 16. 2. 1887.','3QSQ-G9S1-VCDL?i=67'),
  fs('D2','Křest Josefa Ducháčka','Vítějeves č. 82, snímek 61, druhý řádek','Narozen 20. 5., křest 21. 5. 1876. Rodiče Josef Ducháček a Veronika Kovářová.','3QS7-L9S1-V9WD?i=60'),
  fs('D3','Sňatek Josefa Ducháčka a Veroniky Kovářové','Snímek 93, strana 90, první řádek','11. 2. 1873. Josef obuvník. Veronika narozená 7. 10. 1845.','3QSQ-G9S1-JT3D?i=92'),
  fs('D4','Křest Josefa Ducháčka','Vítějeves č. 86, snímek 73, první řádek','19. 3. 1847. Rodiče Jakub Ducháček a Kateřina Kovářová.','3QSQ-G9S1-JJYC?i=72'),
  fs('D5','Sňatek Jakuba Ducháčka a Kateřiny Kovářové','Snímek 14, druhý řádek','4. 2. 1840. Jakub asi 35 let, domkář č. 86, syn Daniela a Anny.','3QS7-89S1-J5H9?i=13'),
  fs('D6','Sňatek Daniela a Anny Ducháčkových','Snímek 24, poslední řádek','22. 7. 1799. Daniel asi 23 let, Anna asi 25 let, dcera Matěje domkáře č. 66.','3QS7-L9S1-J2V5?i=23'),
  fs('D7','Křest Daniela Ducháčka','Snímek 20, strana 35, první zápis 1776 vpravo','2. 1. 1776. Rodiče Jakub, domkář č. 86, a Marina (nejisté čtení).','3QS7-L9S1-J46Q?i=19'),
  fs('D8','Jmenný rejstřík křtů 1670–1834','M-20 5592, snímek 19','Pomocný pramen; vlastní matrika D7 má vyšší důkazní váhu.','3QS7-99S1-JSKV?i=18','index'),
  s('S1','Sňatek Petra Salaje a Veroniky Kuraňové','FamilySearch','Huty, sv. 288, film 004945131, zápis č. 4','30. 1. 1871. Petrus Szalay, 26 let, Huty č. 64; Veronica Kurany, 17 let, Malé Borové č. 24; oba svobodní a římskokatolického vyznání. Svědci Adamus Gajdos a Adamus Jurovcsin (čtení nejisté), trojí ohlášky, poznámka o pěším pluku patrně č. 70 a 7. rotě. Jméno Paulus v jiném záznamu 1870 označuje svědka, nikoliv tohoto ženicha. Přesný odkaz na konkrétní snímek zatím není evidován; odkaz vede na celý film.'),
  s('S2','Křest Pétera Szalaye','FamilySearch','Huty, sv. 288, film 004945130','19. 3. 1845. Rodiče János Szalay a Mária Piszon, římskokatolíci. Kmotři pravděpodobně Tholt László a Mária Vakanová; farář Szurmay János. Totožnost s ženichem 1871 velmi pravděpodobná.'),
  s('S3','Křest Tomáše Salaje','FamilySearch','Huty, sv. 289, film 004945131, zápis č. 51','Narozen 21. 12. 1894, křest 23. 12. 1894, Huty č. 59. Rodiče Petrus Szalay, sklenář, a Veronica Kuran, prostého stavu; římskokatolíci. Kmotři Petrus Mikula, sklenář v Hutech, a Catharina Szalay (patrně Novoť); jejich příbuznost nedoložena. Přípis: sňatek s vdovou Annou (patrně Fuzia, dříve čteno Jurina) 15. 5. 1923 v Hutech; rodné příjmení neuvádí.'),
  s('S4','Rodinné matriční doklady Salajových a Kučerových','Rodinný archiv','Rodné, oddací a úmrtní doklady; soupis z 26. 12. 2026','Originály z rodinného archivu znovu přečteny 30. 12. 2026. Rodný list Marie, Slatinice, sv. V, 1930, str. 117, č. 4, vydán 24. 11. 1956: matka Anna Salajová, narozená 6. 2. 1894, v domácnosti; její rodiče v přepisu „Michal Jakda a jeho manželka Anna Vakano… v Kutách na Slovensku“. Oddací list, Lutín, sv. 1, 1956, str. 69, č. 21, 29. 12. 1956: matka nevěsty „Anna roz. Gyzdová nar. 6.2.1894.“ Úmrtní listy Marie (13. 10. 2012), Františka (19. 4. 2004) a Tomáše (5. 7. 2001) znovu ověřeny, data odpovídají. Soukromé skeny nejsou publikovány.','family'),
  fs('G1','Narození a křest Anny Gazdové','Huty, DGS 004945131, item 2, snímek 44/58, zápis č. 4 roku 1894','Narozena 6. 2. 1894, pokřtěna 7. 2. 1894, Huty. Rodiče Michael Gazda a Anna Vahan, římskokatolíci. Přesná shoda dne narození s rodinnými doklady S4 potvrzuje identitu a opravuje dřívější přepisy Jakda/Gyzda a Vakano. Originální snímek ověřen 30. 12. 2026.','33S7-9RQW-BXH'),
  fs('G2','Sňatek Michala Gazdy a Anny Vahanové','Huty, DGS 004945131, item 3, snímek 10/49, str. 13, zápis č. 12','9. 5. 1892. Michael Gazda, 27 let, Anna Vahan, 22 let; oba z Hut a římskokatolíci. Přibližné roky narození 1865 a 1870 jsou odvozeny z věku, nikoli z křestních zápisů. Originální snímek ověřen 30. 12. 2026.','33S7-9RQW-BCC'),
  s('S5','Sňatek Jána Szalaye a Márie Piszonyové','FamilySearch','Huty, sv. 287, film 004945130','8. 2. 1824. Joan. Szallay 24 let, Mária Piszony 18 let, oba svobodní. Svědci Joannes Szivak a Michael Polešan (čtení nejisté). Dispenz pokrevní příbuznosti ve čtvrtém rovném stupni; společný předek není jmenován.'),
  s('S6','Možný křest Jána Szalaye','FamilySearch','Huty, sv. 287, film 004945130','26. 12. 1800. Joannes, rodiče Math. Szalay a Mar. Viparina, římskokatolíci. Kmotři pravděpodobně Josephus Kucsmik a Susanna Doru(y)ak. Při sňatku 1824 by mu bylo 23 let a měsíc, matrika uvádí 24 let. Totožnost není jistá.'),
  s('S7','Sňatek Matyáše Szalaje a Márie Vipariny','FamilySearch','Huty, sv. 287, film 004945130','30. 1. 1797. Mathias Szalaj 25 let, Maria Viperina / Viparina 21 let, katolíci, svobodní. Svědci patrně Mathias Figus a Joannes Figus, oddával kaplan, bez dispenzu (sine). Vazba na přímou větev čeká na ověření.'),
  s('S8','Možný křest Matyáše Szalaje','FamilySearch','Kvačany, sv. 408, 16. 5. 1769','Rodiče Adam a Sofie; příjmení může být Sally nebo Pally, nelze bezpečně určit. Kmotři předběžně Joannes Adami a Maria Revelly; lokalita patrně Dlhá Lúka (Hosszúrét). Při sňatku 1797 by mu bylo 27 let a 8 měsíců, zápis uvádí 25. Sousední křest Josefa 12. 5. uvádí kmotra Adama Viparinu; není to důkaz příbuznosti.'),
  s('K1','Sňatek Františka Kučery a Josefy Peterkové','Matrika oddaných','Svojanov, sign. 8211, snímek 86, str. 83, č. 3, 29. 4. 1930','Farní kostel ve Svojanově. Přepis rubriky Ženich a nevěsta a části poznámek: František Kučera, obuvnický pomocník v Sulkovci čp. 15, narozený v Sulkovci čp. 22, soudní okres Kunštát, politický okres Boskovice na Moravě, manželský syn katolických rodičů: Josefa Kučery, zemědělského dělníka v Sulkovci čp. 15, a Josefy, manželské dcery Ignáce Krčila, podruha v Sulkovci. Josefa Peterková, dělnice ve tkalcovské továrně, bytem v Hlásnici čp. 22, narozená v Hlásnici čp. 22, soudní a politický okres Polička, manželská dcera katolických rodičů: Václava Peterky, domkáře v Hlásnici čp. 22, a Marie, rodem Peterkové z Hlásnice čp. 14. Ženich narozen v Sulkovci čp. 22 dne: 2. března 1906. Rodný a křestní list z farního úřadu v Sulkovci ddto 9. IV. 1930, čís. 50. Nevěsta narozena v Hlásnici čp. 22 dne: 26. ledna 1907. /: Matr. L, fol. 108 :/'),
  s('K2','Sňatek Josefa Kučery a Josefy Krčilové','Matrika oddaných','Sulkovec, kniha 16268, str. 50, snímek 32; přepis 28. 12. 2026','6. 10. 1896. Josef, 26 let, tkadlec ze Svitávky, syn zemřelého Václava Kučery, podruha z Damašku, a Františky rozené Kinclové. Josefa, 29 let, Sulkovec č. 13, dcera Ignáce Krčila a Josefy rozené Dvořákové. Přesný odkaz dosud nezachycen.'),
  s('K3','Sňatek Václava Kučery a Františky Kinclové','Matrika oddaných','4. 10. 1868, Rybné; tři archivní výřezy poskytnuté 28. 12. 2026','Václav Kučera, podruh v Rybném č. 59, nar. 26. 2. 1842, manželský syn Václava Kučery, podruha tamtéž, a Kateřiny rozené pravděpodobně Soblasa (?) z Hlubokého. Františka Kinclová nar. 29. 11. 1832, evangelického vyznání, dcera Jiřího Kincla, chalupníka z Damašku č. 14, a Kateřiny rozené Vít (?) z Kamence č. 72 (čtení k ověření). Ohlášky 13., 20. a 27. 9. 1868; kopulační akta jsou dle poznámky v telecím farním archivu, fasc. 11 pro rok 1868. Signaturu knihy i přesný odkaz nutno doplnit.'),
  s('ST1','Rodinná linie Štěrbových','Rodinný výzkum','Soupis a rodinné údaje z 28. 12. 2026','Věra Štěrbová, Vilém (*11. 10. 1902, Prostřední Poříčí č. 41), Vincenc (*16. 11. 1871), Fabián Štěrba a Antonie Škrobová (pravopis nejistý). Přímá linie dle rodinného soupisu; přesné odkazy a každou rodičovskou vazbu je třeba ještě doložit.','family'),
  s('ST2','Starší sňatky Štěrbových – vodítka','Matriční index','Křetín, kniha 392','Ondřej Štěrba – Růžena Kolářová (1708, Veselka, str. 102); Jan – Mariana Kolářová (1715, Veselka, str. 107); Tomáš – Růžena Škaroupková (1716, Veselka, str. 108); Jan – Veronika Tomášová (1734, Poříčí, str. 122); Josef – Mariana Rektorová (1737, Veselka, str. 123). Neprokázaná návaznost na Fabiána.','index'),
  s('S9','WikiTree – vodítka Szalay','WikiTree','Péter Szalay, profil Szalay-13, srovnání v soupisu z 26. 12. 2026','Možný Paul (*7. 1. 1827) jako starší syn Jána a Márie. Možní sourozenci Tomáše 1894: Eva (*13. 1. 1875), Maria (*3. 1. 1876), Anna (*13. 9. 1878), Josephzus a Josephus (možná dvě či duplicitní položky), Francisca Sziváková (*23. 1. 1886), Josephina, Agnes (*21. 3. 1890). Nepotvrzeno v matrikách; jde o výzkumné hypotézy.','index','https://www.wikitree.com/wiki/Szalay-13'),
  s('R1','Rodinný přehled – propojení obou stran','Rodinný archiv','Celý rodokmen, 26. 12. 2026','Propojuje dědečky a babičky s výchozí osobou prostřednictvím anonymních uzlů matky a otce. Jména a data žijících příbuzných nejsou publikována.','family'),
  ...[1,2,3].map(n=>s('M'+n,'Vítějeves – originální mapa '+n,'ČÚZK','Stabilní katastr, 1839','Územní kontext; není důkazem vlastnictví konkrétní parcely.','map','https://ags.cuzk.cz/archiv/openmap.html?typ=orm&idrastru=B2_a_4C_8265_'+n)),
  s('M4','Vítějeves – císařský povinný otisk I + VI','ČÚZK','1839','Územní kontext.','map','https://ags.cuzk.cz/archiv/openmap.html?typ=cioc&idrastru=B2_a_6C_8619-1_1'),
  s('M5','Vítějeves – císařský povinný otisk III','ČÚZK','1839','Územní kontext.','map','https://ags.cuzk.cz/archiv/openmap.html?typ=cioc&idrastru=B2_a_6C_8619-1_3'),
  s('M6','Sklené – indikační skica, čp. 16','Moravský zemský archiv','MZA D9, 1835, sign. 0579, MOR057918350','Čp. 16, stavební parcela 42. Není prokázáno, že šlo o školu nebo vlastnictví Haškových.','map','https://www.mza.cz/indikacniskici/skica/detail/MOR057918350')
];
export const sources:Source[]=sourceBase.map(source=>({...source,...evidence[source.id]}));
const p = (id: string,name:string,branch:Person['branch'],sex:Person['sex'],years:string,place:string,status:Confidence,summary:string,src:string[],occupation?:string,events?:Person['events']):Person=>({id,name,branch,sex,years,place,status,summary,sources:src,occupation,events});
const e = (label:string,date:string,sources:string[],place?:string,note?:string)=>({label,date,sources,place,note});
export const directPeople:Person[]=[
  p('mathias-walsch','Mathias Walsch','haska','M','doložen 1818','Sklené','documented','Otec Johanny, uveden v křtu jejího syna roku 1818.',['H5']),
  p('johann-ucitel','Johann Haschke','haska','M','doložen 1818','Sklené','documented','Učitel. V retrospektivním zápisu 1872 uvedeno Sklené č. 16. Jeho původ nebyl zatím zjištěn.',['H3','H5','M6'],'učitel'),
  p('johanna-walsch','Johanna Walsch','haska','F','doložena 1818','Sklené','documented','Také Johana Válšová. Dcera Mathiase Walsche, matka Jana Antonína.',['H3','H5']),
  p('jan-1818','Johann Anton Haschke','haska','M','křest 1818','Sklené / Vítějeves','probable','Shoda s Janem Haške, pololáníkem roku 1872, je silná, nikoli definitivní. Pravděpodobně vdovec při sňatku 1860.',['H3','H4','H5'],'pololáník',[e('Křest','25. 12. 1818',['H5'],'Sklené')]),
  p('terezie-meisl','Terezie Meisl','haska','F','doložena 1872','Vítějeves','probable','Matka Adolfa 1872. Pravděpodobně nevěsta 1860. Otcovo jméno vyžaduje ověření.',['H3','H4']),
  p('adolf-1872','Adolf Haške','haska','M','1872–1941','Vítějeves','documented','Rolník ve Vítějevsi č. 31. Rodiče Jan a Terezie.',['H1','H2','H3'],'rolník',[e('Narození a křest','10. 12. 1872',['H3'],'Vítějeves'),e('Úmrtí','18. 5. 1941',['H2'])]),
  p('frantiska-svobodova','Františka Svobodová','haska','F','1878–1946','Vítějeves','family','Matka mladšího Adolfa. Sňatek je zatím nedoložen samostatnou matrikou.',['H1','H2'],undefined,[e('Narození','5. 11. 1878',['H2']),e('Úmrtí','26. 3. 1946',['H2'])]),
  p('adolf-1905','Adolf Haške','haska','M','1905 / 1909–1937','Vítějeves','uncertain','Rodný list syna uvádí 11. 5. 1905, náhrobek 11. 5. 1909. Rozpor nelze rozhodnout bez matriky narození.',['H1','H2'],'rolník',[e('Narození (doklad)','11. 5. 1905',['H1'],'Vítějeves'),e('Narození (náhrobek)','11. 5. 1909',['H2']),e('Úmrtí','20. 12. 1937',['H2'])]),
  p('adolf-1934','Adolf Haške / Haška','haska','M','1934–1988','Vítějeves','family','Syn Adolfa a Marie. Dřívější přepis uvádí změnu příjmení 6. 9. 1974.',['H1','H2'],undefined,[e('Narození','31. 1. 1934',['H1','H2'],'Vítějeves'),e('Úmrtí','29. 6. 1988',['H2'])]),
  p('vera-1940','Věra Štěrbová / Hašková','sterba','F','1940–1993','Bohuňov / Vítějeves','family','Rodinný údaj o původu z Bohuňova. Linie Viléma, Vincence a Fabiána Štěrbových dle soupisu z 28. 12.; vazby čekají na přesné matriční doklady.',['H2','ST1'],undefined,[e('Narození','10. 9. 1940',['H2']),e('Úmrtí','23. 7. 1993',['H2'])]),
  p('jakub-1700','Jakub Ducháček','duchacek','M','doložen 1776','Vítějeves','documented','Domkář č. 86, otec Daniela, datum narození a sňatku zatím neznámé.',['D7'],'domkář'),
  p('marina','Marina (?)','duchacek','F','doložena 1776','Vítějeves','uncertain','Matka Daniela. Čtení křestního jména je nejisté.',['D7']),
  p('matej-duchacek','Matěj Ducháček','duchacek','M','doložen 1799','Vítějeves','documented','Domkář č. 66, otec Anny.',['D6'],'domkář'),
  p('daniel-1776','Daniel Ducháček','duchacek','M','1776–před 1840','Vítějeves','documented','Domkář č. 86. Zemřel před 4. 2. 1840.',['D5','D6','D7','D8'],'domkář',[e('Křest','2. 1. 1776',['D7'],'Vítějeves')]),
  p('anna-duchackova','Anna Ducháčková','duchacek','F','asi 1774','Vítějeves','documented','Při sňatku asi 25 let, dcera Matěje. Rok narození je odhad.',['D6','D5']),
  p('frantisek-kovar','František Kovář','duchacek','M','doložen 1840','Vítějeves','documented','Otec Kateřiny. Číslo domu 72 nebo 74 je nejisté.',['D4','D5']),
  p('jakub-1805','Jakub Ducháček','duchacek','M','asi 1804–1805','Vítějeves','documented','Domkář č. 86. Věk asi 35 let při sňatku 1840; vlastní křest zatím nenalezen.',['D4','D5'],'domkář'),
  p('katerina-kovarova','Kateřina Kovářová','duchacek','F','doložena 1840','Vítějeves','documented','Dcera Františka Kováře.',['D4','D5']),
  p('josef-1847','Josef Ducháček','duchacek','M','nar. 1847','Vítějeves','documented','Obuvník 1873, čtvrtláník 1876. Datum úmrtí 20. 10. 1938 se zatím nepotvrdilo.',['D2','D3','D4'],'obuvník / čtvrtláník',[e('Narození a křest','19. 3. 1847',['D4'],'Vítějeves')]),
  p('veronika-kovarova','Veronika Kovářová','duchacek','F','nar. 1845','Vítějeves','documented','V oddacím zápisu uvedena jako 28letá, podle data narození jí bylo 27 let.',['D2','D3'],undefined,[e('Narození','7. 10. 1845',['D3'])]),
  p('josef-1876','Josef Ducháček','duchacek','M','nar. 1876','Vítějeves','documented','Narozen v domě č. 82. Syn Josefa a Veroniky.',['D1','D2'],undefined,[e('Narození','20. 5. 1876',['D2'],'Vítějeves'),e('Křest','21. 5. 1876',['D2'],'Vítějeves')]),
  p('leopoldina-janku','Leopoldina Janků','duchacek','F','nar. 1887','Vítějeves','documented','Narození uvádí oddací zápis, vlastní křest zatím není dohledán v tomto soupisu.',['D1'],undefined,[e('Narození','16. 2. 1887',['D1'],'Vítějeves')]),
  p('marie-1910','Marie Ducháčková','duchacek','F','nar. 1910','Vítějeves','family','Matka Adolfa narozeného 1934. Datum narození dle dřívějšího rodinného přepisu, vlastní křest dosud neověřen.',['H1'],undefined,[e('Narození','20. 1. 1910',['H1'],'Vítějeves')]),
  p('adam-kandidat','Adam','salaj','M','doložen 1769','Dlhá Lúka (?)','uncertain','Otec kandidáta Matyáše; příjmení nejisté. Není potvrzeným předkem.',['S8']),
  p('sofie-kandidat','Sofie','salaj','F','doložena 1769','Dlhá Lúka (?)','uncertain','Matka kandidáta Matyáše, rodné příjmení neznámé.',['S8']),
  p('matyas-szalay','Matyáš Szalay','salaj','M','asi 1771–1772','Huty','uncertain','Oddací zápis uvádí 25 let. Možný křest 16. 5. 1769, totožnost nejistá.',['S6','S7','S8']),
  p('maria-viparina','Mária Viparina','salaj','F','asi 1775–1776','Huty','uncertain','Také Viperina. Sňatek doložen, příslušnost k přímé rodové větvi závisí na ověření Jána.',['S6','S7']),
  p('jan-szalay','Ján Szalay','salaj','M','asi 1799–1800','Huty','probable','Sňatek z roku 1824 je doložen; možný křest 26. 12. 1800 není definitivně přiřazen.',['S2','S5','S6']),
  p('maria-piszony','Mária Piszonyová','salaj','F','asi 1805–1806','Huty','probable','V křtu Petra jako Mária Piszon. Její sňatek je doložen.',['S2','S5']),
  p('petr-salaj','Petr Salaj','salaj','M','křest 1845','Huty','probable','Petrus / Péter Szalay. Sklenář, při sňatku bydlel v Hutech č. 64. Křest 1845 je velmi pravděpodobně jeho. Možní další potomci jsou uvedeni u pramene S9.',['S1','S2','S3','S9'],'sklenář',[e('Křest (pravděpodobný)','19. 3. 1845',['S2'],'Huty')]),
  p('veronika-kuranova','Veronika Kuraňová','salaj','F','asi 1853–1854','Malé Borové','documented','Veronica Kurany / Kuran. Při sňatku 1871 jí bylo 17 let, bydliště Malé Borové č. 24. Vlastní křest hledáme ve sv. 288, str. 1–159.',['S1','S3']),
  p('michal-jakda','Michal Gazda','gazda','M','asi 1865','Huty','documented','Michael Gazda v křtu dcery 1894 a sňatku 1892; při sňatku 27 let. Rodinný rodný list z roku 1956 uváděl přepis Michal Jakda. Datum narození a úmrtí zatím neověřeno.',['G1','G2','S4'],undefined,[e('Narození (odhad)','asi 1865',['G2'],undefined,'Odvozeno z věku 27 let při sňatku, nikoliv křest.'),e('Sňatek','9. 5. 1892',['G2'],'Huty')]),
  p('anna-vakano','Anna Vahanová','gazda','F','asi 1870','Huty','documented','V původních zápisech Anna Vahan; při sňatku 22 let. Rodinný doklad z roku 1956 uváděl nejisté čtení Vakano… Narození a úmrtí zatím neověřeno.',['G1','G2','S4'],undefined,[e('Narození (odhad)','asi 1870',['G2'],undefined,'Odvozeno z věku 22 let při sňatku, nikoliv křest.'),e('Sňatek','9. 5. 1892',['G2'],'Huty')]),
  p('tomas-1894','Tomáš Salaj','salaj','M','nar. 1894','Huty / Slatinice','documented','Sklenář ve Slatinicích, narozen v Hutech čp. 59. Křestní přípis uvádí sňatek s vdovou Annou 1923 (patrně Fuzia). Možné sourozence podle WikiTree je nutno ověřit v matrikách.',['S3','S4','S9'],'sklenář',[e('Narození','21. 12. 1894',['S3'],'Huty'),e('Křest','23. 12. 1894',['S3'],'Huty')]),
  p('anna-gazdova','Anna Gazdová','gazda','F','nar. 1894','Huty','documented','Narozena 6. 2. 1894, pokřtěna 7. 2. 1894 v Hutech; rodiče Michal Gazda a Anna Vahan. Přesné datum narození se shoduje s rodinnými doklady z roku 1956 (Gyzdová, Jakda, Vakano…); původní křestní zápis upřesňuje pravopis. Totožnost s vdovou z přípisu 1923 zbývá doložit. Úmrtí neznámé.',['G1','G2','S3','S4'],undefined,[e('Narození','6. 2. 1894',['G1','S4'],'Huty'),e('Křest','7. 2. 1894',['G1'],'Huty')]),
  p('marie-1930','Marie Kučerová, roz. Salajová','salaj','F','1930–2012','Slatinice / Rozhraní','family','Dcera Tomáše a Anny, zdravotní sestra. Rodný list: Slatinice, sv. V, roč. 1930, str. 117, č. 4, vydán 24. 11. 1956. Sňatek v Lutíně, sv. 1, roč. 1956, str. 69, č. 21. Úmrtní zápis Brněnec, sv. 1, roč. 2012, str. 21, č. 3.',['S4'],'zdravotní sestra',[e('Narození','28. 5. 1930',['S4'],'Slatinice'),e('Úmrtí','13. 10. 2012',['S4'],'Rozhraní')]),
  p('josef-kucera','Josef Kučera','kucera','M','asi 1869–1870','Svitávka / Sulkovec','documented','V roce 1930 uveden jako zemědělský dělník v Sulkovci čp. 15. Tkadlec ze Svitávky, 26 let při sňatku 1896. Syn Václava Kučery a Františky Kinclové, otec Františka 1906.',['K1','K2'],'tkadlec'),
  p('vaclav-peterka','Václav Peterka','kucera','M','doložen 1930','Hlásnice','documented','V oddacím zápisu dcery Josefy uveden jako domkář v Hlásnici čp. 22.',['K1'],'domkář'),
  p('marie-peterkova','Marie Peterková, roz. Peterková','kucera','F','doložena 1930','Hlásnice','documented','Matka Josefy. Oddací zápis dcery přímo uvádí rodné příjmení Peterková a původ z Hlásnice čp. 14.',['K1']),
  p('frantisek-1906','František Kučera','kucera','M','nar. 1906','Sulkovec','documented','Narozen v Sulkovci č. 22. Při sňatku 29. 4. 1930 obuvnický pomocník, bydliště Sulkovec č. 15; později dělník. Otec Františka narozeného 1932.',['K1','S4'],'obuvnický pomocník / dělník',[e('Narození','2. 3. 1906',['K1'],'Sulkovec čp. 22')]),
  p('josefa-peterkova','Josefa Peterková','kucera','F','nar. 1907','Hlásnice','documented','Při sňatku bydlela v Hlásnici čp. 22. Poznámka k narození odkazuje na fol. 108. Matka Františka narozeného 1932.',['K1','S4'],'dělnice ve tkalcovské továrně',[e('Narození','26. 1. 1907',['K1'],'Hlásnice čp. 22')]),
  p('frantisek-1932','František Kučera','kucera','M','1932–2004','Sulkovec / Rozhraní','family','Úředník. Syn Františka a Josefy. Narozen v Sulkovci č. 64; matrika sv. IV, roč. 1932, str. 96, č. 2. Sňatek 1956 v Lutíně, sv. 1, str. 69, č. 21. Úmrtní zápis Letovice, sv. 2, roč. 2004, str. 76, č. 86.',['S4'],'úředník',[e('Narození','9. 9. 1932',['S4'],'Sulkovec'),e('Úmrtí','19. 4. 2004',['S4'],'Letovice')]),
  p('josefa-krcilova','Josefa Krčilová','kucera','F','asi 1866–1867','Sulkovec','documented','Při sňatku 1896 29 let, Sulkovec č. 13, dcera Ignáce Krčila a Josefy rozené Dvořákové. Matka Františka 1906.',['K1','K2']),
  p('ignac-krcil','Ignác Krčil','kucera','M','doložen 1896','Sulkovec','documented','Otec Josefy Krčilové. Při sňatku vnuka označen jako podruh v Sulkovci.',['K1','K2']),
  p('josefa-dvorakova','Josefa Dvořáková','kucera','F','doložena 1896','Sulkovec','documented','Matka Josefy Krčilové podle jejího sňatku.',['K2']),
  p('vaclav-kucera-1842','Václav Kučera','kucera','M','1842 – před 1896','Rybné / Damašek','probable','Podruh v Rybném č. 59. Při sňatku uvedeno datum narození 26. 2. 1842. Josefův sňatek 1896 uvádí zemřelého otce stejného jména a stejnou matku Františku Kinclovou. Totožnost velmi pravděpodobná.',['K2','K3'],'podruh',[e('Narození','26. 2. 1842',['K3'])]),
  p('frantiska-kinclova','Františka Kinclová','kucera','F','nar. 1832','Damašek / Rybné','probable','Františka Kincl, evangelického vyznání. V oddacím zápisu narozena 29. 11. 1832, dcera Jiřího Kincla a Kateřiny. V sňatku Josefa 1896 uvedena jako jeho matka.',['K2','K3'],undefined,[e('Narození','29. 11. 1832',['K3'])]),
  p('vaclav-kucera-st','Václav Kučera (starší)','kucera','M','doložen 1868','Rybné','documented','Podruh v Rybném č. 59, otec Václava narozeného 1842.',['K3'],'podruh'),
  p('katerina-kucerova','Kateřina Soblasa (?)','kucera','F','doložena 1868','Hluboké / Rybné','uncertain','Matka Václava narozeného 1842; rodné příjmení je z výřezu nejistě čitelné jako Soblasa. Nutno ověřit.',['K3']),
  p('jiri-kincl','Jiří Kincl','kucera','M','doložen 1868','Damašek','documented','Chalupník z Damašku č. 14; otec Františky Kinclové.',['K3'],'chalupník'),
  p('katerina-vit','Kateřina Vítová (?)','kucera','F','doložena 1868','Kamenec (?) / Damašek','uncertain','Matka Františky Kinclové. V oddacím výřezu pravděpodobně rozená Vít z Kamence č. 72; čtení ověřit.',['K3']),
  p('vilem-sterba','Vilém Štěrba','sterba','M','nar. 1902','Prostřední Poříčí','family','Narozen 11. 10. 1902 v Prostředním Poříčí č. 41. Rodinná linie od Věry k Vincencovi podle soupisu 28. 12. 2026; ověřit originální doklady.',['ST1'],undefined,[e('Narození','11. 10. 1902',['ST1'],'Prostřední Poříčí č. 41')]),
  p('vincenc-sterba','Vincenc Štěrba','sterba','M','nar. 1871','Prostřední Poříčí','family','Narozen 16. 11. 1871 dle rodinného soupisu. Otec Viléma, syn Fabiána a Antonie podle soupisu; ověřit jednotlivé vazby.',['ST1'],undefined,[e('Narození','16. 11. 1871',['ST1'])]),
  p('fabian-sterba','Fabián Štěrba','sterba','M','19. století','oblast Křetína','family','V rodinné linii otec Vincence. Sňatek s Antonií, vlastní křest a rodiče dosud nedoloženi.',['ST1','ST2']),
  p('antonie-skrobova','Antonie Škrobová (?)','sterba','F','19. století','oblast Křetína','uncertain','Uváděná matka Vincence. Pravopis rodného příjmení není ověřen.',['ST1']),
  {...p('public-root','Výchozí osoba','root','U','současnost','','family','Oba rodové směry jsou spojeny přes anonymní výchozí osobu. Veřejná verze neukazuje osobní údaje žijících příbuzných.',['R1']),placeholder:true},
  {...p('public-mother','Maminka','root','F','mateřská větev','','family','Dcera Františka Kučery a Marie Salajové. Veřejný anonymní uzel.',['R1']),placeholder:true},
  {...p('public-father','Tatínek','root','M','otcovská větev','','family','Syn Adolfa Hašky a Věry Štěrbové. Veřejný anonymní uzel.',['R1']),placeholder:true}
];
// Kept separately from the direct pedigree; never inferred from surname.
export const collateralPeople:Person[]=[
  p('tomas-1927','Tomáš Salaj','salaj','M','1927–2001','Huty / Rozhraní','family','Bratr Marie podle rodinné informace, svobodný, zemřel v Boskovicích. Úmrtní zápis Boskovice, sv. 1, roč. 2001, list 2, č. 3.',['S4'],undefined,[e('Narození','19. 2. 1927',['S4'],'Huty'),e('Úmrtí','5. 7. 2001',['S4'],'Boskovice')])
];
export const people:Person[]=[...directPeople,...collateralPeople];
export const collateralIds=new Set(collateralPeople.map(p=>p.id));
const r=(parent:string,child:string,status:Confidence,sources:string[],note?:string):Relationship=>({parent,child,status,sources,note});
export const directRelationships:Relationship[]=[
  r('mathias-walsch','johanna-walsch','documented',['H5']),
  r('johann-ucitel','jan-1818','documented',['H5']),r('johanna-walsch','jan-1818','documented',['H5']),
  r('jan-1818','adolf-1872','probable',['H3','H5'],'Totožnost Jana z roku 1872 s Janem Antonínem 1818 je silně pravděpodobná.'),
  r('terezie-meisl','adolf-1872','documented',['H3']),r('adolf-1872','adolf-1905','family',['H1']),r('frantiska-svobodova','adolf-1905','family',['H1']),
  r('adolf-1905','adolf-1934','family',['H1']),r('marie-1910','adolf-1934','family',['H1']),
  r('jakub-1700','daniel-1776','documented',['D7']),r('marina','daniel-1776','documented',['D7'],'Nejisté je čtení jména, nikoli existence matky.'),
  r('matej-duchacek','anna-duchackova','documented',['D6']),
  r('daniel-1776','jakub-1805','documented',['D5']),r('anna-duchackova','jakub-1805','documented',['D5']),r('frantisek-kovar','katerina-kovarova','documented',['D5']),
  r('jakub-1805','josef-1847','documented',['D4']),r('katerina-kovarova','josef-1847','documented',['D4']),
  r('josef-1847','josef-1876','documented',['D2']),r('veronika-kovarova','josef-1876','documented',['D2']),
  r('josef-1876','marie-1910','family',['H1','D1'],'Rodinný soupis; vlastní křest Marie chybí.'),r('leopoldina-janku','marie-1910','family',['H1','D1']),
  r('adam-kandidat','matyas-szalay','uncertain',['S8']),r('sofie-kandidat','matyas-szalay','uncertain',['S8']),
  r('matyas-szalay','jan-szalay','uncertain',['S6','S7']),r('maria-viparina','jan-szalay','uncertain',['S6','S7']),
  r('jan-szalay','petr-salaj','probable',['S2']),r('maria-piszony','petr-salaj','probable',['S2']),
  r('petr-salaj','tomas-1894','documented',['S3']),r('veronika-kuranova','tomas-1894','documented',['S3']),
  r('michal-jakda','anna-gazdova','documented',['G1','S4']),r('anna-vakano','anna-gazdova','documented',['G1','S4']),
  r('tomas-1894','marie-1930','family',['S4']),r('anna-gazdova','marie-1930','family',['S4']),
  r('josef-kucera','frantisek-1906','documented',['K1']),r('marie-peterkova','josefa-peterkova','documented',['K1']),r('vaclav-peterka','josefa-peterkova','documented',['K1']),
  r('frantisek-1906','frantisek-1932','family',['S4']),r('josefa-peterkova','frantisek-1932','family',['S4']),
  r('josefa-krcilova','frantisek-1906','documented',['K1','K2']),
  r('ignac-krcil','josefa-krcilova','documented',['K2']),r('josefa-dvorakova','josefa-krcilova','documented',['K2']),
  r('vaclav-kucera-1842','josef-kucera','probable',['K2','K3'],'Shoda rodičů ve sňatcích 1868 a 1896; křest Josefa ještě hledáme.'),
  r('frantiska-kinclova','josef-kucera','probable',['K2','K3']),
  r('vaclav-kucera-st','vaclav-kucera-1842','documented',['K3']),r('katerina-kucerova','vaclav-kucera-1842','documented',['K3'],'Rodné příjmení matky nejisté.'),
  r('jiri-kincl','frantiska-kinclova','documented',['K3']),r('katerina-vit','frantiska-kinclova','documented',['K3'],'Čtení rodného příjmení nejisté.'),
  r('vilem-sterba','vera-1940','family',['ST1']),r('vincenc-sterba','vilem-sterba','family',['ST1']),
  r('fabian-sterba','vincenc-sterba','family',['ST1']),r('antonie-skrobova','vincenc-sterba','family',['ST1']),
  r('frantisek-1932','public-mother','family',['R1']),r('marie-1930','public-mother','family',['R1']),
  r('adolf-1934','public-father','family',['R1']),r('vera-1940','public-father','family',['R1']),
  r('public-mother','public-root','family',['R1']),r('public-father','public-root','family',['R1'])
];
export const collateralRelationships:Relationship[]=[
  r('tomas-1894','tomas-1927','family',['S4']),r('anna-gazdova','tomas-1927','family',['S4'])
];
export const relationships:Relationship[]=[...directRelationships,...collateralRelationships];
const u=(a:string,b:string,status:Confidence,sources:string[],date?:string,note?:string):Union=>({a,b,status,sources,date,note});
export const unions:Union[]=[
 u('johann-ucitel','johanna-walsch','documented',['H5']),u('jan-1818','terezie-meisl','probable',['H4'],'12. 6. 1860'),
 u('adolf-1872','frantiska-svobodova','family',['H1','H2']),u('adolf-1905','marie-1910','family',['H1']),u('adolf-1934','vera-1940','family',['H2']),
 u('jakub-1700','marina','documented',['D7']),u('daniel-1776','anna-duchackova','documented',['D6'],'22. 7. 1799'),
 u('jakub-1805','katerina-kovarova','documented',['D5'],'4. 2. 1840'),u('josef-1847','veronika-kovarova','documented',['D3'],'11. 2. 1873'),
 u('josef-1876','leopoldina-janku','documented',['D1'],'17. 9. 1907'),
 u('matyas-szalay','maria-viparina','documented',['S7'],'30. 1. 1797'),u('jan-szalay','maria-piszony','documented',['S5'],'8. 2. 1824'),
 u('petr-salaj','veronika-kuranova','documented',['S1'],'30. 1. 1871'),
 u('tomas-1894','anna-gazdova','uncertain',['S3','S4'],'15. 5. 1923?','Přípis uvádí vdovu Annu, pravděpodobně Fuzia.'),
 u('michal-jakda','anna-vakano','documented',['G2'],'9. 5. 1892'),u('vaclav-peterka','marie-peterkova','documented',['K1']),u('frantisek-1906','josefa-peterkova','documented',['K1'],'29. 4. 1930'),
 u('frantisek-1932','marie-1930','family',['S4'],'29. 12. 1956'),
 u('josef-kucera','josefa-krcilova','documented',['K2'],'6. 10. 1896'),
 u('vaclav-kucera-1842','frantiska-kinclova','documented',['K3'],'4. 10. 1868'),
 u('vaclav-kucera-st','katerina-kucerova','documented',['K3']),
 u('jiri-kincl','katerina-vit','documented',['K3']),
 u('ignac-krcil','josefa-dvorakova','documented',['K2']),
 u('fabian-sterba','antonie-skrobova','family',['ST1']),
 u('public-mother','public-father','family',['R1'])
];
export const research = [
 {title:'Haškovi',items:['Najít originální křest Adolfa 1905 / 1909.','Ověřit sňatek Johanna a Johanny před rokem 1818 (Sklené, M29-2391) a pohřby M29-2392.','Zjistit původ učitele Johanna. Šnekov není prokázaný.']},
 {title:'Ducháčkovi',items:['Sňatek Jakuba a Mariny před 1776 (13-7530, případně 13-6).','Najít křest Jakuba kolem 1804–1805 a vlastní křest Marie 1910.','Ověřit křest Leopoldiny Janků a rozšířit její větev.']},
 {title:'Salajovi',items:['Ověřit kandidáty Matyáše a Jána, rodiče Veroniky a spornou identitu Anny.','Najít oddací zápis z 15. 5. 1923 a doplnit odkazy na jednotlivé snímky.']},
 {title:'Kučerovi a Peterkovi',items:['Sňatky 1930, 1896 a 1868 přepsány. Dohledat přesné odkazy na snímky (K1–K3), křty Josefa a jeho rodičů a další generace Václava a Kateřiny.','Ověřit čtení příjmení Kateřiny Soblasa a Kateřiny Vít a lokalitu Kamenec.','Najít narození Josefy Peterkové a rozšířit větev Václava Peterky.']},
 {title:'Gazdovi / Vahanovi',items:['Narození Anny 6. 2. 1894 a sňatek rodičů 9. 5. 1892 ověřeny v Hutech. Najít křty a úmrtí Michala a Anny Vahanové, určit jejich rodiče a doložit sňatek Anny Gazdové s Tomášem 15. 5. 1923.']},
 {title:'Štěrbovi',items:['Doložit jednotlivé rodičovské vazby, sňatek Fabiána a Antonie, pravopis jejího jména.','Křetín 392: starší sňatky 1708–1737 jsou evidovány u ST2 pouze jako vodítka, ne jako přímí předci.']},
 {title:'Salajovi – vedlejší linie',items:['Paul Szalay (*7. 1. 1827) možný starší syn Jána a Márie. Eva, Maria, Anna, Josephzus/Josephus, Francisca, Josephina a Agnes jsou možní sourozenci Tomáše podle S9. Datované údaje jsou v prameni S9; nepřidáváme je jako jisté příbuzné.','Sňatek Marie 1956: svědci Jaroslav Jílek (rolník) a František Salaj (veterinární lékař); přesná příbuznost druhého svědka není doložena.','Sňatek Adama a Sofie hledej ve sv. 408 Kvačany, str. 159–245, od května 1769 zpět až k 11. 10. 1760.']}
];

