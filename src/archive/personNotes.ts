import type { Confidence } from '../model.ts';

// A note describes precisely one person. Date is when the information is attested,
// not an inferred date of a change (e.g. conversion, acquiring a house or a job).
export const noteCategories = ['Vyznání','Povolání a společenský stav','Bydliště a majetek','Vzdělání a gramotnost','Vojenská služba','Zdraví a příčina úmrtí','Rodinný stav','Kmotři a svědci','Jméno a jazyk','Stěhování','Rodinná vzpomínka','Jiné'] as const;
export type PersonNote = {id:string;personId:string;category:typeof noteCategories[number];text:string;attested?:string;place?:string;status:Confidence;sources:string[]};
const n=(id:string,personId:string,category:PersonNote['category'],text:string,attested:string,place:string|undefined,status:Confidence,sources:string[]):PersonNote=>({id,personId,category,text,attested,place,status,sources});

// Extracted from already catalogued records. A secondary transcription or unidentified
// candidate is not promoted to confirmed evidence. We do not infer religion from relatives.
export const personNotes:PersonNote[]=[
 n('adolf-1872-1900-house','adolf-1872','Bydliště a majetek','Majitel bytu, čp. 31.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('adolf-1872-1900-married','adolf-1872','Rodinný stav','Ženatý s Františkou; sňatek nejpozději k datu sčítání, vlastní oddací zápis ještě chybí.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('adolf-1872-1900-religion','adolf-1872','Vyznání','Katolík podle sčítacího archu.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('adolf-1872-1900-work','adolf-1872','Povolání a společenský stav','Polní hospodářství, postavení majitel.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('adolf-1872-1900-language','adolf-1872','Jméno a jazyk','Adolf Haschka, obcovací řeč česká. V rubrice narození patrně 11. 12. 1872; původní matrika H3 a H12 mají 10. 12. 1872, toto datum ponecháno.','31. 12. 1900','Vítějeves č. 31','probable',['H16','H3','H12']),
 n('frantiska-1900-origin','frantiska-svobodova','Stěhování','Rodiště Rosíčka, politický okres Boskovice, Morava; narození 5. 11. 1878. Bydlí již v domě č. 31.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('frantiska-1900-married','frantiska-svobodova','Rodinný stav','Vdaná, manželka Adolfa. Manželství bylo uzavřeno nejpozději k datu sčítání.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('frantiska-1900-religion','frantiska-svobodova','Vyznání','Katolička podle sčítacího archu.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('frantiska-1900-work','frantiska-svobodova','Povolání a společenský stav','Polní hospodářství, hospodyně.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('frantiska-1900-language','frantiska-svobodova','Jméno a jazyk','Františka Haschkova, obcovací řeč česká.','31. 12. 1900','Vítějeves č. 31','documented',['H16']),
 n('josef-1847-1907-farm','josef-1847','Povolání a společenský stav','V oddacím zápisu syna Josefa označen jako rolník ve Vítějevsi č. 2. Není označen za zemřelého, ale samotný zápis neprokazuje, že ještě žil.','17. 9. 1907','Vítějeves č. 2','documented',['D1']),
 n('veronika-1907-origin','veronika-kovarova','Bydliště a majetek','V oddacím zápisu syna Josefa uvedena rozená Kovářová z Vítějevse č. 8; nejde o důkaz bydliště roku 1907.','17. 9. 1907','Vítějeves č. 8','documented',['D1']),
 n('josef-1876-1907-religion','josef-1876','Vyznání','Katolík podle vlastního oddacího zápisu.','17. 9. 1907','Vítějeves','documented',['D1']),

 n('adolf-1872-census-religion','adolf-1872','Vyznání','Římskokatolické vyznání při sčítání, nikoli odhad podle příbuzných.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1872-census-farm','adolf-1872','Povolání a společenský stav','Rolnictví, postavení majitel; majitel bytu.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1872-census-house','adolf-1872','Bydliště a majetek','Majitel domu čp. 31, dva obývané byty, v jeho bytě 10 osob a ve druhém 3, celkem 13 přítomných.','16. 2. 1921','Vítějeves č. 31','documented',['H12','H14']),
 n('adolf-1872-census-kin','adolf-1872','Rodinný stav','Ženatý; domácnost s manželkou, syny, dcerami a nevlastní dcerou. Arch uvádí vztahy k majiteli bytu, nikoli biologické mateřství všech dětí. Úplný přepis členů je v soukromém archivu.','16. 2. 1921','Vítějeves č. 31','documented',['H12','H13','H14']),
 n('adolf-1872-census-language','adolf-1872','Jméno a jazyk','Zapsán jako Adolf Haška; národnost (mateřský jazyk) česká, domovská příslušnost Vítějeves.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1872-census-literacy','adolf-1872','Vzdělání a gramotnost','Uměl číst a psát.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('frantiska-census-religion','frantiska-svobodova','Vyznání','Římskokatolické vyznání dle sčítání.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('frantiska-census-job','frantiska-svobodova','Povolání a společenský stav','Rolnictví a domácí služby; vede domácnost.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('frantiska-census-origin','frantiska-svobodova','Stěhování','Rodiště Rosíčka, soudní okres Kunštát, Morava (opravený zápis); v obci Vítějeves uveden patrně rok 1907. H16 však potvrzuje její bydliště v domě č. 31 a manželství k 31. 12. 1900. Čtení roku 1907 a význam rubriky ověřit; nejde o datum sňatku ani první příchod.','16. 2. 1921','Vítějeves č. 31','probable',['H12','H16']),
 n('frantiska-census-language','frantiska-svobodova','Jméno a jazyk','Zapsána jako Františka Hašková, národnost (mateřský jazyk) česká; domovská příslušnost Vítějeves.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('frantiska-census-literacy','frantiska-svobodova','Vzdělání a gramotnost','Uměla číst a psát.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('frantiska-census-married','frantiska-svobodova','Rodinný stav','Vdaná, manželka majitele bytu Adolfa Hašky. Nevlastní dcera majitele bytu má stejné rodné příjmení a rodiště jako Františka; možné mateřství vyžaduje samostatný důkaz.','16. 2. 1921','Vítějeves č. 31','documented',['H12','H13']),
 n('adolf-1905-census-religion','adolf-1905','Vyznání','V roce 1921 výslovně římskokatolík. Rodinná vzpomínka na evangelické vyznání může souviset s pozdějším obdobím; křest ani případná konverze neověřeny.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1905-census-language','adolf-1905','Jméno a jazyk','Zapsán Adolf Haška, česká národnost (mateřský jazyk), domovská příslušnost Vítějeves.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1905-census-literacy','adolf-1905','Vzdělání a gramotnost','Uměl číst a psát.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('adolf-1905-census-kin','adolf-1905','Rodinný stav','Zapsán jako svobodný syn majitele bytu Adolfa; datum narození 11. 5. 1909 (preferovaná varianta proti 1905). V archu není uvedeno povolání.','16. 2. 1921','Vítějeves č. 31','documented',['H12']),
 n('jan-1818-religion-1872','jan-1818','Vyznání','V zápisu o narození Adolfa uveden jako katolík.','10. 12. 1872','Vítějeves č. 44','documented',['H3']),
 n('jan-1818-religion-1889','jan-1818','Vyznání','V kandidátním úmrtním zápisu patrně nekatolík. Konkrétní konfese ani případná konverze nejsou potvrzeny.','20. 11. 1889','Vítějeves č. 44','uncertain',['H10','H3']),
 n('jan-1818-widower','jan-1818','Rodinný stav','Ženich uveden jako vdovec, 41 let; totožnost s Janem Antonínem silně pravděpodobná. První manželství zatím neověřeno.','12. 6. 1860','Křenov','probable',['H4']),
 n('jan-1818-farmer-1872','jan-1818','Povolání a společenský stav','V křtu syna uveden jako pololáník; nepředpokládáme automaticky vlastnictví celé usedlosti.','10. 12. 1872','Vítějeves č. 44','documented',['H3']),
 n('johann-ucitel-job-1818','johann-ucitel','Povolání a společenský stav','Učitel ve Skleném; úmrtní zápis jej označuje „Schullehrer von hier“.','1818–1819','Sklené','documented',['H5','H9']),
 n('johann-ucitel-cause','johann-ucitel','Zdraví a příčina úmrtí','Lungensucht, dobové označení plicní choroby. Přesnou moderní diagnózu z tohoto zápisu neodvozujeme.','23. 10. 1819','Sklené','documented',['H9']),
 n('jan-1818-cause','jan-1818','Zdraví a příčina úmrtí','Příčina „záduch“ v úmrtním zápisu; totožnost zemřelého silně pravděpodobná.','20. 11. 1889','Vítějeves č. 44','probable',['H10']),
 n('mathias-walsch-retired','mathias-walsch','Povolání a společenský stav','Bauernauszügler (výměnkář). Přesná data předání usedlosti ani majetkové poměry nejsou známy.','8. 4. 1836','Sklené č. 6','probable',['W12']),
 n('johanna-walsch-religion','johanna-walsch','Vyznání','Kandidátní křestní zápis označuje katolické vyznání; přiřazení ke skutečné předkyni a přesný snímek ještě ověřit.','21. 5. 1792','Sklené č. 6','probable',['W11']),
 n('petr-salaj-religion','petr-salaj','Vyznání','Římskokatolík podle oddacího zápisu.','30. 1. 1871','Huty','documented',['S1']),
 n('petr-salaj-army','petr-salaj','Vojenská služba','Oddací přepis obsahuje zmínku o pěším pluku patrně č. 70 a 7. rotě. Přečtení i vztah k ženichově službě vyžadují kontrolu originálu.','30. 1. 1871','Huty','uncertain',['S1']),
 n('petr-salaj-job','petr-salaj','Povolání a společenský stav','V křestním zápisu Tomáše uveden jako sklenář.','23. 12. 1894','Huty č. 59','documented',['S3']),
 n('veronika-kuranova-religion','veronika-kuranova','Vyznání','Římskokatolička podle oddacího zápisu.','30. 1. 1871','Huty','documented',['S1']),
 n('jan-szalay-religion','jan-szalay','Vyznání','V pravděpodobném křestním zápisu Petra uveden otec János Szalay jako římskokatolík.','19. 3. 1845','Huty','probable',['S2']),
 n('maria-piszony-religion','maria-piszony','Vyznání','V pravděpodobném křestním zápisu Petra uvedena matka Mária Piszon jako římskokatolička.','19. 3. 1845','Huty','probable',['S2']),
 n('michal-gazda-religion','michal-jakda','Vyznání','Římskokatolík podle sňatku a křtu dcery Anny.','9. 5. 1892','Huty','documented',['G2','G1']),
 n('michal-gazda-widower','michal-jakda','Rodinný stav','Při sňatku s Annou Vahanovou uveden jako vdovec; první sňatek dosud neověřen.','9. 5. 1892','Huty č. 87','documented',['G2']),
 n('anna-vahan-religion','anna-vakano','Vyznání','Římskokatolička podle sňatku a křtu dcery Anny.','9. 5. 1892','Huty','documented',['G2','G1']),
 n('frantiska-kinclova-religion','frantiska-kinclova','Vyznání','V oddacím zápisu Františka Kinclová evangelického vyznání; konkrétní konfesi přepis neupřesňuje.','4. 10. 1868','Rybné','probable',['K3']),
 n('vaclav-kucera-1842-job','vaclav-kucera-1842','Povolání a společenský stav','Podruh v Rybném č. 59 podle oddacího zápisu.','4. 10. 1868','Rybné č. 59','probable',['K3']),
 n('josef-walsch-godparents','josef-walsch-1725','Kmotři a svědci','Podle přepisu křtu kmotři Peter Sulke a Walburga Echele, žena Georga Echele. Původní zápis ještě ověřit.','19. 3. 1725','Sklené','probable',['W5']),
 n('tomas-salaj-godparents','tomas-1894','Kmotři a svědci','Kmotři Petrus Mikula, sklenář v Hutech, a Catharina Szalay (patrně Novoť). Jejich příbuznost s Tomášem není doložena.','23. 12. 1894','Huty','probable',['S3']),
];
export const personNotesFor=(personId:string)=>personNotes.filter(n=>n.personId===personId);
