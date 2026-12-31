export type Confidence = 'documented' | 'probable' | 'uncertain' | 'family';
export type Branch = 'haska' | 'duchacek' | 'salaj' | 'kucera' | 'gazda' | 'sterba' | 'root';
export type EventKind = 'birth' | 'baptism' | 'birth-baptism' | 'death' | 'burial' | 'marriage' | 'residence' | 'other';
/** Event-level provenance: place belongs to this event, not to the person's general locality. */
export type Event = { kind: EventKind; label: string; date: string; place?: string; sources: string[]; note?: string; status: Confidence };
export type Person = {
  id: string; name: string; branch: Branch; sex: 'M' | 'F' | 'U'; years: string;
  place?: string; occupation?: string; status: Confidence; summary: string; sources: string[];
  events?: Event[]; aliases?: string[]; birthName?: string; placeholder?: boolean;
};
export type Relationship = { parent: string; child: string; status: Confidence; sources: string[]; note?: string };
export type Union = { a: string; b: string; date?: string; place?: string; status: Confidence; sources: string[]; note?: string };
export type SourceLinkKind = 'record' | 'film' | 'inventory' | 'map' | 'profile';
export type SourceExcerpt = { file:string; caption:string };
export type Source = { id: string; title: string; archive: string; reference: string; description: string; url?: string; linkKind?: SourceLinkKind; excerpts?: SourceExcerpt[]; privateEvidence?: {archive:string;files:string[]}; type: 'register' | 'family' | 'map' | 'index' };
export const branches: Record<Branch, {name:string;color:string}> = {
  haska:{name:'Haškovi',color:'#376b75'}, duchacek:{name:'Ducháčkovi',color:'#9b694c'},
  salaj:{name:'Salajovi',color:'#7a678f'}, kucera:{name:'Kučerovi a Peterkovi',color:'#74834a'},
  gazda:{name:'Gazdovi / Jakdovi',color:'#b78243'}, sterba:{name:'Štěrbovi',color:'#467caa'}, root:{name:'Současná generace',color:'#52685f'}
};
export const confidence: Record<Confidence,string> = {documented:'Doloženo v prameni', probable:'Pravděpodobné', uncertain:'K ověření', family:'Rodinný doklad / údaj'};

/** A person's status concerns the evidence for that person, not every detail or ancestral link. */
export const confidenceVisual: Record<Confidence,{marker:string;color:string;dash?:string}> = {
  documented:{marker:'✓',color:'#397e58'},
  family:{marker:'R',color:'#3576a4'},
  probable:{marker:'≈',color:'#b17313',dash:'7 4'},
  uncertain:{marker:'?',color:'#b84540',dash:'3 4'}
};
export const confidenceOrder:Confidence[] = ['documented','family','probable','uncertain'];
export const evidenceStroke=(status:Confidence)=>'var(--evidence-'+status+', '+confidenceVisual[status].color+')';


// The detailed years field also stores archival mentions and broad research notes.
// Compact cards and diagrams may only show the person's own life-date labels.
export function lifeDates(p:Pick<Person,'years'>):string {
  const value=p.years.trim();
  const birthOnly=value.match(/^nar\.\s+(\d{4})$/);
  if(birthOnly)return birthOnly[1]+'–?';
  if(/^(?:zemřel[ay]?|úmrtí)\s+\d{4}$/i.test(value))return value;
  if(/^křest\s+\d{4}\?$/i.test(value))return value;
  return /^(?:(?:nar\.|křest|asi)\s+)?\d{4}(?:\s*\/\s*\d{4})?(?:\s*[–-]\s*(?:(?:před|asi)\s+)?\d{4})?$/.test(value)?value:'';
}

/** Display existing life dates next to a person's name without treating archival mentions as life dates. */
export function nameWithLifeDates(p:Pick<Person,'name'|'years'>|undefined):string {
  if(!p)return '';
  const dates=lifeDates(p);
  return dates?p.name+' ('+dates+')':p.name;
}

