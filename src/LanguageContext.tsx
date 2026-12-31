import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {languages,translate,localYears,localPlace,localTimelineNote,type Language} from './i18n';
import {lifeDates,type Person} from './model';
import {localSummary} from './personTranslations';

const LanguageContext = createContext<Language>('cs');
export function useLanguage(){
 const lang=useContext(LanguageContext);
 return {lang,t:(value:string)=>translate(lang,value),years:(value:string)=>localYears(lang,value),place:(value:string)=>localPlace(lang,value),timelineNote:(value:string)=>localTimelineNote(lang,value),summary:(value:string)=>localSummary(lang,value),displayName:(p:Person|undefined)=>{if(!p)return "";const name=p.placeholder?translate(lang,p.name):p.name;const dates=localYears(lang,lifeDates(p));return dates?name+" ("+dates+")":name}};
}
export function useLanguageSelection(){
 const [lang,setLang]=useState<Language>(()=>{try{const saved=localStorage.getItem('rodokmen-language');if(languages.includes(saved as Language))return saved as Language}catch{}return 'cs'});
 useEffect(()=>{document.documentElement.lang=lang;document.title=translate(lang,'Rodokmen – Haškovi a spřízněné rody');try{localStorage.setItem('rodokmen-language',lang)}catch{}},[lang]);
 return {lang,setLang};
}
export function LanguageProvider({lang,children}:{lang:Language;children:ReactNode}){
 return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}
const labels:Record<Language,string>={cs:'Čeština',de:'Deutsch',en:'English'};
export function LanguageSwitch({lang,onChange}:{lang:Language;onChange:(lang:Language)=>void}){
 return <div className="language-switch" role="group" aria-label={translate(lang,'Jazyk')}>{languages.map(code=><button type="button" className={'language-btn '+(code===lang?'active':'')} key={code} aria-label={labels[code]} title={labels[code]} lang={code} aria-pressed={code===lang} onClick={()=>onChange(code)}><span className={'flag flag-'+code} aria-hidden="true"/></button>)}</div>;
}
