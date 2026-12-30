import {icon, type Glyph} from './art'
import type {Lang,Pair,Lesson} from './lessons'
import {resources,stateNames,type Observation} from './observations'

let language: Lang='it'
export const setLanguage=(lang:Lang)=>{language=lang}
export const t=(it:string,en:string)=>language==='it'?it:en
export const line=(pair:Pair)=>t(...pair)
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')

const products:readonly [string,Glyph,Pair][]=[
  ['TabUV','eye',['Scopri con Iride cosa può vedere una pagina web.', 'Explore what a web page can see with Iride.']],
  ['TextUV','text',['Rivela ciò che si nasconde nel testo.', 'Reveal what’s hidden in text.']],
  ['LinkUV','link',['Analizza gli indirizzi web.', 'Analyze web addresses.']],
  ['FileUV','file',['Mostra le informazioni nascoste nei file.', 'Reveal hidden information in files.']],
  ['PhotoUV','photo',['Mostra i metadati delle fotografie.', 'View photo metadata.']]
]
function suiteLink(name: string) {
  if (name === 'TabUV') return name
  const slug = name === 'TextUV' ? 'textuv-inspector' : name.toLowerCase()
  return `<a href="https://0x0dc.github.io/${slug}/" target="_blank" rel="noopener noreferrer">${name} <span aria-hidden="true">↗</span></a>`
}

export function directory(){
  return `<p>${t('Cinque strumenti indipendenti e gratuiti. Le prove restano in TabUV. Gli altri strumenti si aprono online in una nuova scheda.', 'Five free, independent tools. Your experiments stay in TabUV. Other tools open online in a new tab.')}</p>
    <ul class="directory">${products.map(([name,mark,description],i)=>
     `<li class="${name}"><span class="glyph">${icon(mark,23)}</span><div><strong>${suiteLink(name)}</strong>${i?'':`<small>${t('In uso','In use')}</small>`}<p>${line(description)}</p></div></li>`).join('')}</ul>`
}
export function privacy(){
  return `<h3>${t('Prima di una prova','Before an experiment')}</h3>
    <p>${t('Iride è un disegno. Le prove partono solo con il tuo comando. Non accedo a fotocamera, microfono, posizione, appunti, file, cronologia o altre schede.', 'Iride is a drawing. Experiments only start when you ask. I don’t access your camera, microphone, location, clipboard, files, history or other tabs.')}</p>
    <h3>${t('Dentro questa scheda','Inside this tab')}</h3>
    <p>${t('La prova dei permessi consulta solo gli stati esposti dal browser. I risultati e il quiz restano in memoria. Azzera o ricarica per cancellarli. Niente account, pubblicità, telemetria, cookie o profili del dispositivo.', 'The permissions experiment only checks states exposed by the browser. Results and quiz answers stay in memory. Reset or reload to clear them. No accounts, ads, analytics, cookies or device profiles.')}</p>
    <h3>${t('Durante il caricamento','When loading the page')}</h3>
    <p>${t('Online, il servizio che consegna i file riceve le normali richieste web. GitHub Pages registra gli indirizzi IP per motivi di sicurezza. TabUV non invia i risultati. Aprire un link esterno contatta il relativo sito.', 'Online, the hosting provider receives normal web requests. GitHub Pages logs IP addresses for security. TabUV never sends experiment results. Opening an external link contacts that website.')}</p>
    <p>${t('Per usare l’app senza connessione, apri la copia scaricata di', 'For offline use, open your downloaded copy of')} <code>TabUV.html</code>.</p>
    <a target="_blank" rel="noopener noreferrer" href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">GitHub Pages ${icon('external',16)}</a>`
}
export function demo(){
  return `<div class="demo" aria-hidden="true">
   <div><span>TabUV</span><span>${t('Altra scheda','Other tab')}</span></div>
   <div>${icon('eye',42)}<span>?</span></div>
  </div>`
}
export function guide(){
  return `<p>${t('Prima fai una previsione. Poi avvia una prova, esegui il gesto e confronta quello che pensavi con il segnale ricevuto.', 'Make a prediction. Start an experiment, perform the action and compare your prediction with the signal I received.')}</p>
    <h3>${t('Simulazione del cambio scheda','Simulated tab switch')}</h3>${demo()}
    <p class="reading">${t('Visibile → Nascosta → Visibile', 'Visible → Hidden → Visible')}</p>
    <p>${t('Posso osservare la mia pagina sparire e tornare. La destinazione rimane sconosciuta. Puoi provare su un’altra scheda anche offline.', 'I can observe my own page disappearing and returning. Your destination is still unknown. You can try it by switching tabs even offline.')}</p>
    <h3>${t('Tre percorsi','Three ways to explore')}</h3>
    <p><strong>Explorer</strong> · ${t('Fai otto prove, anche in ordine libero.', 'Try eight experiments in any order.')}</p>
    <p><strong>Technical</strong> · ${t('Esamina le funzioni del browser e i loro limiti.', 'Inspect browser features and their limits.')}</p>
    <p><strong>Education</strong> · ${t('Rispondi a dieci domande su scenari inventati. Il punteggio riguarda solo le risposte al quiz.', 'Answer ten questions about fictional situations. Only quiz answers count toward your score.')}</p>`
}
export function technology(l:Lesson){
  return `<div class="tech"><code>${l.api}</code><p>${line(l.note)}</p>
    <a target="_blank" rel="noopener noreferrer" href="https://developer.mozilla.org/en-US/docs/${l.doc}">${t('Documentazione MDN','MDN documentation')} ${icon('external',14)}</a></div>`
}
export function permissionGuide(){
  return `<p>${t('Per controllare i permessi apri il menu del sito accanto all’indirizzo o cerca i permessi nelle impostazioni del browser. Un blocco può dipendere dalle regole del sito o dal contesto.', 'To review permissions open the site menu beside the address or look for permissions in browser settings. Restrictions may depend on site policy or context.')}</p>
  <p>${t('Per i file e la condivisione dello schermo mostro solo esempi. Scegliere una foto o una finestra può dare accesso a quell’elemento. Qui non apro alcun selettore.', 'Files and screen sharing are examples only. Choosing a photo or window may grant access to that item. I don’t open any picker here.')}</p>`
}
export function reading(obs:Observation) {
  if(obs.source==='unavailable')return t('Funzione non disponibile','Feature unavailable')
  if(obs.permissions) {
    const states=obs.permissions
    return `<dl class="states">${resources.map(([,it,en],i)=>`<div><dt>${t(it,en)}</dt><dd>${line(stateNames[states[i]])}</dd></div>`).join('')}</dl>`
  }
  if(obs.counts){
    const c=obs.counts
    return `${t('Clic','Clicks')} ${c.click} · ${t('Scorrimenti','Scroll events')} ${c.scroll} · Touch ${c.touch}`
  }
  return obs.values.map(value=>{
    switch(value){
      case 'visible':return t('Visibile','Visible')
      case 'hidden':return t('Nascosta','Hidden')
      case 'dark':return t('Scuro','Dark')
      case 'light':return t('Chiaro','Light')
      case 'reduce':return t('Movimento ridotto','Reduced motion')
      case 'no-preference':return t('Nessuna preferenza','No preference')
      default:return /^\d+$/.test(value)?value+' px CSS':escape(value)
    }
  }).join(' → ')
}

