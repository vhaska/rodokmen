import type {Source,SourceExcerpt} from './model.ts';

// Excerpts are taken only from the historical archival material in the research archive.
// Keep precise image identifiers where known; a film or inventory link is not a record permalink.
const img=(file:string,caption:string):SourceExcerpt=>({file:file+'.webp',caption});
const record=(...excerpts:SourceExcerpt[]):Partial<Source>=>({linkKind:'record',excerpts});
const film=(id:string,...excerpts:SourceExcerpt[]):Partial<Source>=>({url:'https://www.familysearch.org/search/film/'+id,linkKind:'film',excerpts});
const map=(...excerpts:SourceExcerpt[]):Partial<Source>=>({linkKind:'map',excerpts});
export const evidence:Record<string,Partial<Source>>={
 W1:record(),
 W2:record(),
 W3:record(),
 G1:record(),
 G2:record(),
 G3:record(),
 G4:record(),
 G5:record(),
 G6:record(),
 K1:{excerpts:[img('K1-par','Snoubenci, rodiče a původ obou rodin'),img('K1-data','Data narození a ohlášky')]},
 H3:record(img('H3-detail','Křest Adolfa 1872 - výřez zápisu s rodiči')),
 H4:record(img('H4-detail','Oddací záznam z roku 1860 - ženich, nevěsta a rodinné údaje')),
 H6:record(),
 H7:record(),
 H8:record(),
 H9:record(),
 H5:record(img('H5-detail','Křest Johanna Antona 1818 - zápis vpravo')),
 D1:record(img('D1-page','Oddací matrika 1907 - spodní řádek')),
 D2:record(img('D2-page','Křestní matrika 1876 - druhý řádek')),
 D3:record(img('D3-page','Oddací matrika 1873 - první řádek')),
 D4:record(img('D4-page','Křestní matrika 1847 - první řádek')),
 D5:record(img('D5-page','Oddací matrika 1840 - druhý řádek')),
 D6:record(img('D6-page','Oddací matrika 1799 - poslední řádek')),
 D7:record(img('D7-page','Křestní matrika - první zápis roku 1776 vpravo')),
 D8:record(img('D8-page','Jmenný rejstřík křtů - pomocný pramen')),
 S1:film('004945131',img('S1-couple','Ženich a nevěsta, věk a bydliště'),img('S1-witnesses','Svědci, ohlášky a poznámka')),
 S2:film('004945130',img('S2-detail','Křest Pétera - řádek 19. března 1845')),
 S3:film('004945131',img('S3-baptism','Datum narození a křtu, rodiče'),img('S3-parents','Bydliště, kmotři a přípis'),img('S3-note','Detail přípisu o sňatku v roce 1923')),
 S5:film('004945130',img('S5-detail','Sňatek Jána a Márie, věk, svědci a dispenz'),img('S5-page','Kontext stránky oddací matriky 1824')),
 S6:film('004945130',img('S6-detail','Kandidát na křest Jána 26. 12. 1800 - totožnost nejistá'),img('S6-page','Kontext stránky křestní matriky')),
 S7:film('004945130',img('S7-detail','Matyáš a Mária - zápis 30. ledna 1797')),
 S8:{url:'https://www.minv.sk/swift_data/source/verejna_sprava/sa_v_ziline/archiv_zilina/inventare/Zbierka%20cirkevnych%20matrik%201%20cast.pdf#page=178',linkKind:'inventory',excerpts:[img('S8-detail','Kandidát Matyáš 1769 - příjmení a totožnost nejisté')]},
 S9:{linkKind:'profile'},
 K3:{excerpts:[img('K3-groom','Ženich Václav Kučera a jeho rodiče'),img('K3-bride','Nevěsta Františka Kinclová a její rodiče'),img('K3-note','Svědci a poznámka o kopulačních aktech')]},
 M1:map(img('M1-map','Vítějeves, originální mapa I')),
 M2:map(img('M2-map','Vítějeves, originální mapa II')),
 M3:map(img('M3-map','Vítějeves, originální mapa III')),
 M4:map(img('M4-map','Císařský povinný otisk I + VI')),
 M5:map(img('M5-map','Císařský povinný otisk III')),
 M6:map(img('M6-map','Sklené, územní kontext indikační skici'),img('M6-detail','Detail mapy v okolí čp. 16 a parcely 42')),
};


