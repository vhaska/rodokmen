export type Confidence = 'documented' | 'probable' | 'uncertain' | 'family';
export type Branch = 'haska' | 'duchacek' | 'salaj' | 'kucera';
export type Event = { label: string; date: string; place?: string; sources: string[]; note?: string };
export type Person = {
  id: string; name: string; branch: Branch; sex: 'M' | 'F' | 'U'; years: string;
  place?: string; occupation?: string; status: Confidence; summary: string; sources: string[];
  events?: Event[]; aliases?: string[];
};
export type Relationship = { parent: string; child: string; status: Confidence; sources: string[]; note?: string };
export type Union = { a: string; b: string; date?: string; status: Confidence; sources: string[]; note?: string };
export type Source = { id: string; title: string; archive: string; reference: string; description: string; url?: string; type: 'register' | 'family' | 'map' | 'index' };
export const branches: Record<Branch, {name:string;color:string}> = {
  haska:{name:'Haškovi',color:'#376b75'}, duchacek:{name:'Ducháčkovi',color:'#9b694c'},
  salaj:{name:'Salajovi',color:'#7a678f'}, kucera:{name:'Kučerovi',color:'#74834a'}
};
export const confidence: Record<Confidence,string> = {documented:'Doloženo v prameni', probable:'Pravděpodobné', uncertain:'K ověření', family:'Rodinný doklad / údaj'};
