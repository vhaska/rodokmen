import type {Source} from './model.ts';

/** Archive-first citations, independent of relationship certainty. Do not invent missing metadata. */
type CitationData = {custodian:string; collection:string; record:string; digitization:string; accessed:string};
const zamrsk='Státní oblastní archiv v Hradci Králové, Archivní oddělení Zámrsk';
const east='Sbírka matrik Východočeského kraje';
const mza='Moravský zemský archiv v Brně';
const moravia='E 67, Sbírka matrik';
const checked='2026-12-31';
const eastern=(record:string):CitationData=>({custodian:zamrsk,collection:east,record,digitization:'FamilySearch',accessed:checked});
const moravian=(record:string):CitationData=>({custodian:mza,collection:moravia,record,digitization:'Acta Publica',accessed:checked});

// Verified source details recorded during the 31 December 2026 examination of the originals.
// H3's book number is a recorded locator, not a confirmed archival signatura.
const archiveCitations:Record<string,CitationData>={
 K5:{...moravian("Římskokatolická farnost Sulkovec, matrika zemřelých č. 16269 (1838–1949), Sulkovec, tom III, s. 86, snímek 47/119, horní zápis vlevo, č. 1 roku 1945, Úmrtí Josefa Kučery 1945"),accessed:"2027-01-01"},
 H31:{...moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 813 (1842–1903), Rozsíčka, s. 23 (pracovní čtení), snímek 118/131, pravá strana, zápis 23. 5. 1869, Úmrtí Terezie Svobodové 1869"),accessed:"2027-01-01"},
 H32:{...moravian("Římskokatolická farnost Sulíkov, matrika oddaných č. 810 (1835–1903), Petrov, s. 39, snímek 41/169, pravá strana, druhý zápis, 20. 11. 1877, Josef Svoboda a Františka Bednářová, Sňatek Josefa Svobody a Františky Bednářové 1877"),accessed:"2027-01-01"},
 H33:{...moravian("Římskokatolická farnost Sulíkov, rejstřík oddaných č. 817 (1850–1949), B, snímek 4/42, levá strana, odkaz Petrov s. 39; strana rejstříku neověřena, Rejstřík sňatku Josefa Svobody a Františky Bednářové 1877"),accessed:"2027-01-01"},
 H34:{...moravian("Římskokatolická farnost Sulíkov, matrika oddaných č. 810 (1835–1903), Petrov, s. 15, snímek 29/169, pravá strana, první zápis, 20. 11. 1849, Josef Bednář a Terezie Vavrušková, Sňatek Josefa Bednáře a Terezie Vavruškové 1849"),accessed:"2027-01-01"},
 H35:{...moravian("Římskokatolická farnost Sulíkov, rejstřík oddaných č. 815 (1786–1849), snímek 4/130, pravá strana, poslední řádek pod rokem 1849, Petrov, sv. II s. 15, Rejstřík sňatku Bednářových 1849"),accessed:"2027-01-01"},
 H36:{...moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 813 (1842–1903), Petrov, s. 42, snímek 39/131, levá strana, zápis 26. 3. 1881, Úmrtí Terezie Bednářové 1881"),accessed:"2027-01-01"},
 H37:{...moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 813 (1842–1903), Petrov, s. 48, snímek 42/131, levá strana, zápis č. 6, 12. 7. 1891, Úmrtí Josefa Bednáře 1891"),accessed:"2027-01-01"},
 H38:{...moravian("Římskokatolická farnost Sulíkov, rejstřík zemřelých č. 818 (1850–1949), snímek 4/56, vpravo, 26. 3. 1881, Petrov s. 42, Rejstřík úmrtí Terezie Bednářové 1881"),accessed:"2027-01-01"},
 H39:{...moravian("Římskokatolická farnost Sulíkov, rejstřík zemřelých č. 818 (1850–1949), snímek 5/56, vlevo, 12. 7. 1891, Petrov s. 48, Rejstřík úmrtí Josefa Bednáře 1891"),accessed:"2027-01-01"},
 W2:{...eastern("Sklené, matrika oddaných M29-2391, s. 5, snímek 5/90, první zápis vpravo, Sňatek Mathese Walsche a Barbary 1789"),accessed:"2027-01-01"},
 W11:{...eastern("Sklené, matrika křtů M29-2389 (1784–1835), snímek 13/91, pravá strana, šestý zápis; strana nezjištěna, Kandidátní křest Johanny Walschové 1792"),accessed:"2027-01-01"},
 ST3:{...moravian("Římskokatolická farnost Křetín, matrika zemřelých č. 405 (1914–1949), Prostřední Poříčí, s. 152, sn. 35/73, druhý zápis: úmrtí jmenovce Vincence Štěrby 29. 4. 1922"),accessed:"2027-01-01"},
 ST4:{...moravian("Římskokatolická farnost Křetín, matrika zemřelých č. 405 (1914–1949), Prostřední Poříčí, s. 170, sn. 44/73, vlevo druhý zápis: úmrtí Vincence Štěrby 10. 3. 1941"),accessed:"2027-01-01"},
 ST5:{...moravian("Římskokatolická farnost Křetín, matrika zemřelých č. 405 (1914–1949), Prostřední Poříčí, s. 166, sn. 42/73, vlevo druhý zápis: úmrtí Antonie Štěrbové roz. Králové 23. 2. 1936"),accessed:"2027-01-01"},
 ST6:{...moravian("Římskokatolická farnost Křetín, matrika oddaných č. 401 (1845–1904), Prostřední Poříčí, s. 92, sn. 113/155, první zápis roku 1902: sňatek Vincence Štěrby a Antonie Králové 4. 2. 1902"),accessed:"2027-01-01"},
 H26:{...moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 812 (1786–1841), Rozsíčka, s. 52, snímek 158/159, první zápis roku 1838 vlevo, Úmrtí Pavla Svobody 1838"),accessed:"2027-01-01"},
 H27:{...moravian("Římskokatolická farnost Sulíkov, rejstřík zemřelých č. 815 (1786–1849), snímek 122/130, vpravo pod rokem 1838, odkaz Rozsíčka s. 52 (strana rejstříku neověřena), Rejstřík úmrtí Pavla Svobody 1838"),accessed:"2027-01-01"},
 H28:{...moravian("Římskokatolická farnost Sulíkov, rejstřík narozených č. 815 (1786–1849), snímek 78/130, vlevo před rokem 1801, odkaz Rozsíčka (číslo strany ne zcela čitelné), Rejstřík narození Pavla Svobody 1800"),accessed:"2027-01-01"},
 H29:{...moravian("Římskokatolická farnost Sulíkov, matrika narozených č. 805 (1786–1849), Rozsíčka, snímek 264/305, pravá strana, pátý zápis (folio pravděpodobně 25), Narození Pavla Svobody 1800 – silně pravděpodobná totožnost"),accessed:"2027-01-01"},
 H30:{...moravian("Římskokatolická farnost Sulíkov, matrika narozených č. 805 (1786–1849), Rozsíčka, snímek 261/305, druhý zápis vpravo, folio pravděpodobně 19, Křest stejnojmenného Pavla Svobody 1796 – odlišný kandidát"),accessed:"2027-01-01"},

 H21:moravian("Římskokatolická farnost Sulíkov, rejstřík zemřelých č. 818 (1850–1949), snímek 45/56, levá strana, rok 1905, odkaz tom. III, s. 2 (strana rejstříku neověřena), Rejstřík úmrtí Josefa Svobody 1905"),
 H22:moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 814 (1904–1949), Rozsíčka, s. 2, snímek 63/122, č. 2 vlevo, Úmrtí Josefa Svobody 1905"),
 H23:moravian("Římskokatolická farnost Sulíkov, matrika oddaných č. 810 (1835–1903), Rozsíčka, s. 13, snímek 57/169, první zápis vpravo roku 1848, Sňatek Josefa Svobody a Mariany Macháčkové 1848"),
 H24:moravian("Římskokatolická farnost Sulíkov, matrika zemřelých č. 814 (1904–1949), Rozsíčka, s. 5, snímek 64/122, č. 7 vpravo, Úmrtí Marie Svobodové 1908"),
 H25:moravian("Římskokatolická farnost Sulíkov, matrika narozených č. 805 (1786–1849), Rozsíčka, s. 59, snímek 281/305, první vlastní zápis vpravo roku 1824, Narození Josefa Svobody 1824"),
 H19:moravian("Římskokatolická farnost Sulíkov, rejstřík oddaných č. 817 (1850–1949), 28. 6. 1897, snímek 32/42, pravá strana, odkaz s. 60 (strana rejstříku neověřena), Františka Svobodová a Adolf Haške"),
 H20:moravian("Římskokatolická farnost Sulíkov, matrika oddaných č. 810 (1835–1903), oddíl Rozsíčka, 28. 6. 1897, s. 60, snímek 81/169, první zápis vlevo, Adolf Haške a Františka Svobodová"),
 D9:eastern('Římskokatolická farnost Bělá nad Svitavou, matrika křtů 1771–1784, kniha 13-60 (archivní signaturu ověřit), Vítějeves č. 66, 12. 7. 1774, Anna Ducháčková, str. 24, snímek 15/83, první zápis vlevo'),
 D10:eastern('Římskokatolická farnost Bělá nad Svitavou, matrika N/O/Z 1738–1770, kniha 13-6 (archivní signaturu ověřit), Vítějeves, 7. 4. 1738, křest Jakuba, rejstříková str. 2, snímek 6/184, druhý viditelný zápis vlevo'),
 D11:eastern('Římskokatolická farnost Bělá nad Svitavou, matrika N/O/Z 1738–1770, kniha 13-6 (archivní signaturu ověřit), Vítějeves, 3. 2. 1740, křest Matěje, rejstříková str. 5, snímek 9/184, pravá strana, první únorový zápis'),

 H17:moravian("Římskokatolická farnost Sulíkov, matrika narozených č. 807 (1875–1914), oddíl Rozsíčka, 5. 11. 1878, snímek 113/247, první zápis vpravo (číslo strany neověřeno), Františka Svobodová, Rozsíčka č. 2"),
 H18:moravian("Římskokatolická farnost Sulíkov, matrika oddaných č. 810 (1835–1903), 12. 2. 1871, s. 36, snímek 69/169, první zápis vlevo, Ferdinand Svoboda a Františka Bednářová"),
 W12:eastern('Římskokatolická farnost Sklené, matrika zemřelých, sign. M29-2392 (1784–1856), 8. 4. 1836, Mathias Walsch, čp. 6, snímek 62/89, levá strana, třetí zápis v dubnu'),
 H10:eastern('Římskokatolická farnost Bělá nad Svitavou, Vítějeves, matrika zemřelých 1846–1897, kniha č. 254942 (archivní signaturu ještě ověřit), 20. 11. 1889, Jan Haschka/Haschke, čp. 44, snímek 67/102, čtvrtý zápis vlevo, rejstříkový odkaz A, s. 62'),
 H11:eastern('Římskokatolická farnost Bělá nad Svitavou, rejstřík zemřelých 1835–1936, sign. 130-4334, 20. 11. 1889, Jan Haschka/Haschke, Vítějeves čp. 44, snímek 40/104, levá strana, řádek po 13. listopadu'),
 H12:{custodian:zamrsk,collection:'Sčítací operáty Polička (přesný archivní fond ověřit)',record:'Vítějeves čp. 31, byt č. 1, sčítání 16. 2. 1921, 232-kar162, DGS 100471109, snímek 115/515, řádky 1–8',digitization:'FamilySearch',accessed:checked},
 H13:{custodian:zamrsk,collection:'Sčítací operáty Polička (přesný archivní fond ověřit)',record:'Vítějeves čp. 31, byt č. 1, sčítání 16. 2. 1921, 232-kar162, DGS 100471109, snímek 116/515, řádky 9–10',digitization:'FamilySearch',accessed:checked},
 H14:{custodian:zamrsk,collection:'Sčítací operáty Polička (přesný archivní fond ověřit)',record:'Vítějeves čp. 31, přehled domu, sčítání 16. 2. 1921, 232-kar162, DGS 100471109, snímek 114/515',digitization:'FamilySearch',accessed:checked},
 H15:eastern('Římskokatolická farnost Bělá nad Svitavou, rejstřík zemřelých 1835–1936, sign. 130-4334, 8. 8. 1902, Haškova Terezie, Vítějeves čp. 34, snímek 41/104, levá strana, odkaz kniha E, s. 12; totožnost otevřená'),
 H16:{custodian:zamrsk,collection:'Sčítací operáty Polička (přesný archivní fond ověřit)',record:'Vítějeves čp. 31, 31. 12. 1900, 157-kar97, DGS 100528201, snímek 92/364, řádky 1–2',digitization:'FamilySearch',accessed:checked},
 D1:eastern('Římskokatolická farnost Bělá nad Svitavou, Vítějeves, matrika oddaných, sign. 130-4326, Josef Ducháček a Leopoldina Janků, 17. 9. 1907, snímek 68, spodní řádek'),
 H3:eastern('Římskokatolická farnost Bělá nad Svitavou, Vítějeves, matrika narozených, 10. 12. 1872, Adolf Haške, čp. 44, kniha č. 40910 (archivní signaturu ještě ověřit), snímek 39/131, třetí zápis'),
 H4:eastern('Římskokatolická farnost Křenov, matrika oddaných, sign. M7-1616, 12. 6. 1860, Johann Haschke a Theresia Meisel, s. 256, snímek 107/138, třetí zápis vlevo'),
 ME1:eastern('Římskokatolická farnost Křenov, Březina čp. 54, matrika narozených, sign. M7-1613, 15. 11. 1838, Theresia Meisel, snímek 54/298, pravá strana, předposlední zápis'),
 ME2:moravian('Římskokatolická farnost Roubanina, oddíl Slatina, matrika oddaných, kniha č. 751, 14. 11. 1820, Johann Meißl a Theresia Weiß, snímek 75/120, poslední zápis vpravo'),
 ME3:eastern('Římskokatolická farnost Křenov, Březina čp. 54, matrika narozených, sign. M7-1612, 22. 6. 1791, Johann Meisl, s. 130, snímek 66/343, třetí zápis vlevo'),
 ME4:eastern('Římskokatolická farnost Křenov, Březina, matrika narozených, oddaných a zemřelých, sign. M7-1610, narození 27. 3. a křest 28. 3. 1767, Gabriel Meisel, fol. 124a, snímek 181/365, druhý řádek vlevo'),
 ME5:eastern('Římskokatolická farnost Křenov, Březina čp. 54, rejstřík oddaných, sign. M7-1623, 18. 11. 1788, Gabriel Maysel a Elisabeth Weis, snímek 55/112, vlevo, odkaz na sv. III, s. 25 (jen rejstříkový zápis)'),
 ME6:moravian('Římskokatolická farnost Roubanina, oddíl Slatina čp. 38, matrika zemřelých, kniha č. 755, 13. 7. 1812, Martin Weiß, snímek 59/91, třetí zápis vpravo v roce 1812'),
 ME7:moravian('Římskokatolická farnost Roubanina, oddíl Slatina čp. 38, matrika narozených, kniha č. 748, 14. 1. 1796 (pracovní čtení data), Anna Weiß, snímek 85/157, první zápis vpravo v roce 1796')
};

/** True only for deliberately classified direct links to a particular archival image. */
export function hasExactImage(source:Source):boolean{
 if(source.linkKind!=='record'||!source.url)return false;
 try{
  const url=new URL(source.url);
  if(url.protocol!=='https:')return false;
  return (url.hostname==='www.familysearch.org'&&url.pathname.startsWith('/ark:/61903/3:1:'))||
    (url.hostname==='www.mza.cz'&&/^\/actapublica\/matrika\/detail\/\d+$/.test(url.pathname)&&/^[\w-]+\.jp2$/.test(url.searchParams.get('image')||''));
 }catch{return false;}
}
export const needsExactImage=(source:Source)=>(source.type==='register'||source.type==='index')&&source.archive!=='Veřejný rejstřík'&&!hasExactImage(source);

export function sourceCitation(source:Source){
 const meta=archiveCitations[source.id];
 const exact=hasExactImage(source);
 const archive=meta?.custodian??source.archive;
 const display=meta
   ? `${archive}, ${meta.collection}, ${meta.record}. Digitalizát: ${meta.digitization} [cit. ${meta.accessed}].`
   : `${archive}. ${source.title}. ${source.reference}.`.replace(/\.\.+/g,'.');
 const link=source.url
    ? `${exact?'Přímý odkaz na snímek':needsExactImage(source)?'Dostupný odkaz (nikoli ověřený přímý snímek)':'Odkaz na zdroj'}: ${source.url}.`
    : source.type==='family'?'Neveřejný rodinný pramen.':'Přímý odkaz zatím nedoložen.';
 const note=needsExactImage(source)?' Přesný odkaz na originální záznam je třeba doplnit.':'';
 return {display,text:`${display} ${link}${note}`,exact,archive,hasVerifiedArchiveDetails:!!meta,accessed:meta?.accessed};
}
