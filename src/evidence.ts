import type {Source,SourceExcerpt} from './model.ts';

// Excerpts are taken only from the historical archival material in the research archive.
// Keep precise image identifiers where known; a film or inventory link is not a record permalink.
const img=(file:string,caption:string):SourceExcerpt=>({file:file+'.webp',caption});
const record=(...excerpts:SourceExcerpt[]):Partial<Source>=>({linkKind:'record',excerpts});
const film=(id:string,...excerpts:SourceExcerpt[]):Partial<Source>=>({url:'https://www.familysearch.org/search/film/'+id,linkKind:'film',excerpts});
const map=(...excerpts:SourceExcerpt[]):Partial<Source>=>({linkKind:'map',excerpts});
// The JPEGs remain in the private research archive; this metadata does not expose a download URL.
const privateMeisel=(...files:string[]):Partial<Source>=>({linkKind:'record',privateEvidence:{archive:'meisel-matriky-2026-12-31.zip',files:files.map(file=>file+'.jpg')}});
export const evidence:Record<string,Partial<Source>>={
 D9:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Ducháčkovi',files:['D9_Anna_Duchackova_krest_1774-07-12.jpg']}},
 D10:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Ducháčkovi',files:['D10_kandidat_Jakub_Duchacek_krest_1738-04-07.jpg']}},
 D11:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Ducháčkovi',files:['D11_kandidat_Matej_Duchacek_krest_1740-02-03.jpg']}}, 
 ME1:privateMeisel('03_Terezie_Meisl_narozeni_1838'),
 ME2:privateMeisel('04_Johann_Meisl_Terezie_Weiss_snatek_1820'),
 ME3:privateMeisel('01_Johann_Meisl_narozeni_1791'),
 ME4:privateMeisel('02_Gabriel_Meisel_narozeni_1767'),
 ME5:privateMeisel('09_Gabriel_Meisl_Elisabeth_Weiss_index_snatku_1788'),
 ME6:privateMeisel('05_Martin_Weiss_umrti_1812'),
 ME7:privateMeisel('10_Anna_Weiss_narozeni_1796'),
 W1:record(),
 W2:record(),
 W3:record(),
 W12:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Walsch',files:['W12_Mathias_Walsch_umrti_1836_detail.png','W12_Mathias_Walsch_umrti_1836_cela_strana.png']}},
 G1:record(),
 G2:record(),
 G3:record(),
 G4:record(),
 G5:record(),
 G6:record(),
 K1:{excerpts:[img('K1-par','Snoubenci, rodiče a původ obou rodin'),img('K1-data','Data narození a ohlášky')]},
 H3:privateMeisel('06_Adolf_Haske_narozeni_1872_cela_strana','07_Adolf_Haske_narozeni_1872_detail_rodicu'),
 H4:privateMeisel('08_Johann_Haschke_Terezie_Meisl_snatek_1860'),
 H10:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['H10_Jan_Haschke_umrti_1889_detail.jpg','H10_Jan_Haschke_umrti_1889_kontext.jpg','H3_Adolf_Haske_krest_1872_dum_44.jpg']}},
 H11:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['H11_Jan_Haschke_umrti_1889_rejstrik.jpg']}},
 H12:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['1921-Vitejeves-31-H12-page.jpg','1921-Vitejeves-31-H12-detail.jpg','1921-Vitejeves-31-H12-upper.jpg','1921-Vitejeves-31-H12-lower.jpg']}},
 H13:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['1921-Vitejeves-31-H13-raw.jpg','1921-Vitejeves-31-H13-detail.jpg','1921-Vitejeves-31-H13-kinship.jpg']}},
 H15:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['H15_Terezie_Haskova_1902_rejstrik.jpg']}},
 H16:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['H16_1900_Vitejeves_31_arch.jpg','H16_1900_Vitejeves_31_detail.jpg']}},
 H17:{linkKind:"record",privateEvidence:{archive:"svobodovi-matriky-2026-12-31.zip (soukromá Library)",files:["H17_Frantiska_Svobodova_1878_detail.jpg","H17_Frantiska_Svobodova_1878_sloupce.jpg"]}},
 H18:{linkKind:"record",privateEvidence:{archive:"svobodovi-matriky-2026-12-31.zip (soukromá Library)",files:["H18_Ferdinand_Svoboda_1871_detail.jpg"]}},
 H14:{linkKind:'record',privateEvidence:{archive:'Soukromý archiv rodokmenu – Haschke',files:['1921-Vitejeves-31-H14-house.jpg','1921-Vitejeves-31-H14-cover.jpg']}},
 H6:record(),
 H7:record(),
 H8:record(),
 H9:record(),
 H5:record(img('H5-detail','Křest Johanna Antona 1818 - zápis vpravo')),
 D1:{...record(img('D1-page','Oddací matrika 1907 - spodní řádek')),privateEvidence:{archive:'Soukromý archiv rodokmenu – Ducháček',files:['D1_1907_Josef_Duchacek_satek_rodice.jpg']}},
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


