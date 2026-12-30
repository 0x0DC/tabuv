import './style.css'
import {icon,iride} from './art'
import {demo,directory,guide,line,permissionGuide,privacy,reading,setLanguage,t,technology} from './content'
import {lessons, type Lang} from './lessons'
import {begin,completeVisit,evidence,readOne,simulation,type Observation} from './observations'
import {quiz,tally} from './quiz'

const el=(id:string)=>document.getElementById(id)!
const stage=el('stage')
const modal=document.querySelector('dialog')!
const step=(i:number)=>String(i+1).padStart(2,'0')
type Screen='home'|'predict'|'running'|'result'|'summary'|'technical'|'education'
type RecordOfTrial = {obs:Observation, choice:number, first?:Observation}
let lang:Lang='it'
let theme:'light'|'dark'='dark'
let screen:Screen='home'
let active=0, choice=-1, position=0
let answers:number[]=[]
let trials=new Map<number,RecordOfTrial>()
let previous:Observation|undefined
let live:Observation|undefined
let watcher:AbortController|undefined

function stop(){
  watcher?.abort()
  watcher=undefined
  live=undefined
}
function reset(){
  stop()
  previous=undefined
  active=position=0
  choice=-1
  trials.clear()
  answers=[]
  screen='home'
  modal.close()
  modal.replaceChildren()
  render()
}
function heading(){
  const item=(id:string,title:string,current:boolean)=>`<button id="${id}" ${current?'aria-current="page"':''}>${title}</button>`
  el('head').innerHTML=`<div class="wrap bar">
    <button id="suite" aria-haspopup="dialog">${icon('eye',35)}<span>Tab<b>UV</b><small>UV Suite ${icon('down',12)}</small></span></button>
    <nav aria-label="${t('Percorsi','Paths')}">
    ${item('explore','Explorer',!['technical','education'].includes(screen))}
    ${item('technical','Technical',screen==='technical')}
    ${item('education','Education',screen==='education')}</nav>
    <div class="tools">
      ${screen==='home'?'':`<button id="clear" aria-label="${t('Azzera','Reset')}">${icon('restart')}<span>${t('Azzera','Reset')}</span></button>`}
      <button id="privacy" aria-haspopup="dialog" aria-label="Privacy">${icon('shield')}<span>Privacy</span></button>
      <button id="lang" aria-label="${t('EN · English','IT · Italiano')}">${icon('globe',16)} ${t('EN','IT')}</button>
      <button id="theme" aria-label="${theme==='dark'?t('Usa tema chiaro','Use light theme'):t('Usa tema scuro','Use dark theme')}">${icon(theme==='dark'?'sun':'moon',20)}</button>
    </div>
  </div>`
  el('foot').innerHTML=`<div class="wrap base"><span>Orbita DC <i>·</i> TabUV 0.1.0</span><button id="help" aria-haspopup="dialog">${icon('help',16)} ${t('Come funziona','How it works')}</button></div>`
}
function welcome(){
  return `<section class="intro">
    <div class="sky">${iride('sleep')}</div>
    <div class="introText">
      <h1 tabindex="-1">${t('Tu mi vedi.','You can see me.')}<br><em>${t('E io, cosa vedo di te?', 'What can I see about you?')}</em></h1>
      <p class="lead">${t('Sono Iride. In otto prove scopriamo insieme cosa può osservare una pagina web.', 'I’m Iride. Let’s find out what a web page can observe in eight experiments.')}</p>
      <div class="actions centered">
        <button class="primary" id="start">${t('Mettimi alla prova','Put me to the test')} ${icon('forward')}</button>
        <button class="secondary" id="how" aria-haspopup="dialog">${t('Come funziona','How it works')}</button>
      </div>
      <div class="promise">${icon('lock',17)}<p>${t('I risultati restano nella scheda. L’occhio è un disegno.','Results stay in this tab. The eye is a drawing.')}<br>${t('Nessuna richiesta di fotocamera, microfono o posizione.', 'No requests for camera, microphone or location access.')} <button class="inline" id="promise" aria-haspopup="dialog">Privacy</button></p></div>
    </div>
  </section>`
}
function rail(){
  return `<aside aria-label="${t('Esperimenti','Experiments')}">
   <div class="railTitle"><h2>${t('Esperimenti','Experiments')}</h2><span>${trials.size} / ${lessons.length}</span></div>
   <div class="rail">${lessons.map((l,i)=>`<button data-idx="${i}" ${i===active?'aria-current="step"':''}><span>${step(i)}</span>${line(l.label)}${trials.has(i)?`<span role="img" class="complete" aria-label="${t('Concluso','Completed')}">${icon('done',16)}</span>`:''}</button>`).join('')}</div>
   <button id="summary">${t('Riepilogo','Summary')} ${icon('right',16)}</button></aside>`
}
function options(items:readonly (readonly [string,string])[],key:'trial'|'answer'){
  const chosen=key==='trial'?choice:answers[position]
  return `<div class="options">${items.map((pair,i)=>{
    const quizDone=key==='answer' && chosen!==undefined
    const good=quizDone && i===quiz[position].correct
    return `<button data-${key}="${i}" aria-pressed="${chosen===i}" ${quizDone?'disabled':''} class="${good?'good':''}"><span>${String.fromCharCode(65+i)}</span>${line(pair)}${good?icon('done'):''}</button>`
  }).join('')}</div>`
}
function controls(){
  return `<div class="actions">
    <button class="primary" id="run" ${choice<0?'disabled':''}>${lessons[active].id==='permission'?t('Consulta stati','Check states'):t('Avvia la prova','Start experiment')} ${icon('forward')}</button>
    <button class="secondary" id="example">${t('Simulazione','Simulation')}</button>
    <button id="skip">${t('Salta','Skip')}</button>
  </div>`
}
function running(){
  const l=lessons[active]
  let instruction=''
  switch(l.id){
    case 'visibility': instruction=previous?t('Ora minimizza e ripristina la finestra, oppure passa a un’altra app e torna.', 'Now minimize and restore the window, or switch apps and return.'):t('Cambia scheda e poi torna qui. Se non succede nulla, termina la prova per vedere il risultato.', 'Switch tabs and come back here. If nothing happens, finish to see the result.');break
    case 'width':instruction=t('Ridimensiona la finestra o ruota il dispositivo. Poi termina la prova.', 'Resize the window or rotate your device. Then finish the experiment.');break
    case 'theme':instruction=t('Puoi cambiare il tema del sistema e poi tornare qui. Il sole o la luna in alto cambiano solo questa pagina.', 'You can change your system theme and return. The sun or moon at the top changes only this page.');break
    case 'gesture':instruction=t('Tocca, fai clic o scorri nel riquadro di prova.', 'Tap, click or scroll inside the test area.');break
    default: instruction=t('Sto consultando il browser.','Checking the browser.')
  }
  return `<p class="hint">${instruction}</p>
    ${l.id==='gesture'?`<div id="pad" tabindex="0" role="region" aria-label="${t('Area di prova','Test area')}"><button id="tap">${t('Tocca qui','Tap here')}</button><p>${t('Scorri verso il basso ↓','Scroll down ↓')}</p><p>${t('Fino a qui','Until here')}</p></div>`:''}
    <div id="live" class="reading" role="status"></div>
    <div class="actions"><button id="finish" class="primary">${t('Termina la prova','Finish experiment')}</button>
    <button id="cancel">${t('Annulla','Cancel')}</button><button id="skip">${t('Salta','Skip')}</button></div>`
}
function results(record:RecordOfTrial){
  const l=lessons[active],{obs,first}=record
  const simulated=obs.source==='example'
  const unavailable=obs.source==='unavailable'
  const missing=l.id==='visibility' && !completeVisit(obs)
  const unchanged=(l.id==='width'||l.id==='theme') && obs.values[0]===obs.values[1]
  const nothing=l.id==='gesture' && !simulated && !evidence(obs)
  const same=first && first.values.join(',')===obs.values.join(',')
  const fact=unavailable?t('Questa prova non è disponibile. Puoi provare l’esempio simulato.', 'This experiment is unavailable. Try the simulated example.'):
    missing || nothing?t('Questa volta non ho ricevuto il segnale. Vuoi riprovare?', 'I didn’t receive the signal this time. Try again?'):
    unchanged?t('Non ho osservato cambiamenti fra le due letture.', 'I didn’t observe any changes between readings.'):line(l.fact)
  const comparison=first?`<div class="reading">${t('Prima prova','First experiment')} · ${reading(first)}</div>
     <p>${unavailable?t('Il confronto non è disponibile.','Comparison is unavailable.'):same?t('Due prove, stesso segnale. Non posso distinguere i due gesti.', 'Two experiments, the same signal. I can’t distinguish the two actions.'):t('Le sequenze sono diverse. Non posso ricostruire il gesto.', 'The sequences differ. I can’t reconstruct the action.')}</p>`:''
  return `<div class="result">
    <div class="flag">${simulated?t('Simulazione · Dati inventati','Simulation · Fictional data'):unavailable?t('Non disponibile','Unavailable'):t('Prova reale','Live experiment')}</div>
    ${simulated && l.id==='visibility'?demo():''}
    ${record.choice>=0?`<p class="prediction">${t('Previsione','Prediction')} · ${line(l.options[record.choice])}</p>`:''}
    <h2>${simulated?t('Cosa vedrei','What I would see'):t('Cosa ho visto','What I saw')}</h2>
    <p>${fact}</p>
    <details class="proof" ${l.id!=='visibility'||first?'open':''}>
      <summary>${t('Mostrami la prova','Show me the evidence')}</summary>
      ${comparison}
      <div class="reading" id="evidence">${reading(obs)}</div>
      ${l.id==='permission'?permissionGuide():''}
    </details>
    <h2>${t('Cosa posso ipotizzare','What I can guess')}</h2>
    <p>${unavailable||missing||nothing||(!simulated&&!evidence(obs))?t('Mi mancano dati per fare ipotesi.', 'I have too little evidence to guess.'):unchanged?t('Il valore potrebbe essere rimasto invariato o essere tornato al punto di partenza.', 'The value may have stayed the same or returned to the starting point.'):line(l.guess)}</p>
    <h2>${t('Cosa resta sconosciuto','What remains unknown')}</h2><p>${line(l.unknown)}</p>
    <details><summary>${t('Dettagli tecnici','Technical notes')}</summary>${technology(l)}</details>
    <div class="actions">
      ${l.id==='visibility' && !first && !simulated && !unavailable && !missing?`<button class="secondary" id="compare">${t('Confronta due gesti','Compare two actions')}</button>`:''}
      <button class="primary" id="next">${active===lessons.length-1?t('Riepilogo','Summary'):t('Prossima prova','Next experiment')} ${icon('forward')}</button>
      <button id="repeat">${icon('restart',16)} ${t('Riprova','Try again')}</button>
      ${missing||unavailable?`<button id="example">${t('Simulazione','Simulation')}</button>`:''}
    </div></div>`
}
function explorer(){
  const l=lessons[active]
  const intro=active===0 && screen==='predict'
  const question=screen==='result'?line(l.label):line(l.question)
  const subtitle=screen==='result'?t('Risultato','Result'):line(l.label)
  const state=screen==='running'?'look':screen==='result'?'done':'awake'
  return `<div class="wrap split"><article class="card">
   <div class="mini">${iride(state)}</div>
   <div class="kicker">${step(active)} / 08 · ${subtitle}</div>
   ${intro?`<p class="hello">${t('Ciao, sono Iride. Facciamo una scommessa.', 'Hi, I’m Iride. Let’s make a bet.')}</p>`:''}
   <h1 tabindex="-1">${question}</h1>
   ${screen==='predict'?`<p class="hint">${l.id==='permission'?t('Consulta solo gli stati disponibili, senza attivare alcuna risorsa. Scegli una risposta.', 'Check available states without activating any resources. Choose an answer.'):t('Scegli una risposta prima di provare.', 'Choose an answer before trying it.')}</p>${options(l.options,'trial')}${controls()}`:screen==='running'?running():results(trials.get(active)!)}
   </article>${rail()}</div>`
}
function technical(){
  return `<section class="wrap list"><div class="kicker">Technical</div>
    <h1 tabindex="-1">${t('Dietro le prove','Behind the experiments')}</h1>
    <p>${t('Apri una scheda per leggere come funziona. Nessuna osservazione parte da qui.', 'Open an entry to see how it works. Nothing is measured here.')}</p>
    <div class="catalog">${lessons.map((l,i)=>`<details><summary><span>${step(i)}</span>${line(l.label)}</summary>
      ${technology(l)}<h3>${t('Cosa resta sconosciuto','What remains unknown')}</h3>
      <p>${line(l.unknown)}</p>${l.id==='permission'?permissionGuide():''}
      <button data-idx="${i}" class="secondary">${t('Apri esperimento','Open experiment')} ${icon('right',16)}</button></details>`).join('')}</div>
  </section>`
}
function education(){
  const score=tally(answers)
  const scoreText=`${score.correct} ${t('corrette su','correct out of')} ${score.answered} ${t('risposte','answered')} · ${score.skipped} ${t('saltate','skipped')}`
  if(position===quiz.length)return `<section class="wrap list"><div class="kicker">Education · ${t('Riepilogo','Summary')}</div><h1 tabindex="-1">${t('Quiz completato','Quiz complete')}</h1>
    <p class="reading">${scoreText}</p><p>${t('Il punteggio misura solo le risposte agli scenari.', 'Your score only measures your answers to the scenarios.')}</p>
    <div class="actions"><button id="restartQuiz" class="primary">${t('Ripeti il quiz','Retry quiz')}</button><button id="end">${t('Azzera tutto','Reset everything')}</button></div>
    <div class="catalog">${quiz.map((q,i)=>`<details><summary><span>${step(i)}</span>${answers[i]===-1?t('Saltata','Skipped'):answers[i]===q.correct?t('Corretta','Correct'):t('Da rivedere','Review')}</summary><p>${line(q.question)}</p><h3>${line(q.choices[q.correct])}</h3><p>${line(q.why)}</p></details>`).join('')}</div>
  </section>`
  const q=quiz[position],answered=answers[position]!==undefined
  return `<section class="wrap centeredCard card">
    <div class="kicker">Education · ${step(position)} / 10</div>
    <p class="hello">${t('Scenario immaginario','Fictional scenario')}</p>
    <h1 tabindex="-1">${line(q.question)}</h1>
    ${options(q.choices,'answer')}
    ${answered?`<div class="feedback" tabindex="-1"><h2>${answers[position]===q.correct?t('Risposta corretta','Correct answer'):t('Rivediamo la risposta','Let’s review that')}</h2><p>${line(q.why)}</p></div>`:''}
    <div class="actions">${answered?`<button class="primary" id="quizNext">${position===quiz.length-1?t('Vedi il risultato','View results'):t('Prossima domanda','Next question')} ${icon('forward')}</button>`:`<button class="secondary" id="quizSkip">${t('Salta','Skip')}</button>`}
    <span class="score">${scoreText}</span></div>
  </section>`
}
function summary(){
  const simulated=Array.from(trials.values()).filter(v=>v.obs.source==='example').length
  return `<section class="wrap list">
    <div class="kicker">Explorer · ${t('Riepilogo','Summary')}</div>
    <h1 tabindex="-1">${t('Dove arriva il mio sguardo','How far I can see')}</h1>
    <p>${t('Prove concluse', 'Completed experiments')} · ${trials.size} / 8 &nbsp; ${t('Simulazioni','Simulations')} · ${simulated}</p>
    <div class="catalog">${lessons.map((l,i)=>{
      const record=trials.get(i)
      const label=record ? record.obs.source==='example'?t('Simulazione','Simulation'):record.obs.source==='unavailable'?t('Non disponibile','Unavailable'):t('Prova reale','Live experiment'):t('Da provare','Try it')
      return `<button data-idx="${i}"><strong>${line(l.label)}</strong><span>${label}</span>${icon('right',16)}</button>`
    }).join('')}</div>
    <p>${t('Vuoi conservare i risultati per il quiz o cancellarli e ricominciare?', 'Keep the results while you take the quiz, or clear them and start over?')}</p>
    <div class="actions"><button id="takeQuiz" class="primary">${t('Vai al quiz','Go to quiz')} ${icon('forward')}</button>
    <button class="secondary" id="end">${t('Azzera e ricomincia','Reset and start over')}</button></div>
  </section>`
}

function render(focus='h1'){
  document.documentElement.lang=lang
  document.documentElement.dataset.theme=theme
  heading()
  stage.innerHTML=screen==='home'?welcome():screen==='summary'?summary():screen==='technical'?technical():screen==='education'?education():explorer()
  if(!focus)return
  const next=document.querySelector<HTMLElement>(focus)
  next?.focus({preventScroll:true})
  if(focus==='h1')window.scrollTo(0,0)
  else next?.scrollIntoView({block:'nearest'})
}
function switchLanguage(){
  lang=lang==='it'?'en':'it'
  setLanguage(lang)
  if(screen!=='running')return render('#lang')

  // Translate the active experiment in place. Its controller owns the existing
  // interaction area, and a pending permission query must never be started twice.
  document.documentElement.lang=lang
  heading()
  const translated=document.createElement('template')
  translated.innerHTML=explorer()
  for(const selector of ['.kicker','h1','.hint','.actions','aside']){
    stage.querySelector(selector)!.replaceWith(translated.content.querySelector(selector)!)
  }
  const pad=translated.content.querySelector('#pad')
  if(pad){
    el('pad').setAttribute('aria-label',pad.getAttribute('aria-label')!)
    el('pad').replaceChildren(...pad.childNodes)
  }
  if(live)el('live').innerHTML=reading(live)
  el('lang').focus({preventScroll:true})
}
function openLesson(index:number,again=false){
  stop()
  active=index
  previous=undefined
  const record=trials.get(active)
  screen=record&&!again?'result':'predict'
  choice=screen==='result'?record!.choice:-1
  render()
}
function complete(obs:Observation){
  stop()
  trials.set(active,{obs,choice,first:previous})
  previous=undefined
  screen='result'
  render()
}
function run(){
  stop()
  const controller=new AbortController()
  watcher=controller
  screen='running'
  render()
  begin(lessons[active].id,controller.signal,document.getElementById('pad'),obs=>{
    live=obs
    el('live').innerHTML=reading(obs)
  },complete)
}
function finish(){
  const id=lessons[active].id
  if(live && (id==='width'||id==='theme')){
    const next=readOne(id)
    if(next)live.values[1]=next
    else live=undefined
  }
  complete(live??{source:'unavailable',values:[]})
}
function changeScreen(next:Screen){
  stop()
  previous=undefined
  screen=next
  render()
}
function show(title:string,html:string,opener:HTMLElement){
  opener.focus({preventScroll:true})
  modal.innerHTML=`<div class="modalTitle"><h2 id="modal-heading">${title}</h2><button autofocus aria-label="${t('Chiudi','Close')}" id="close">${icon('close',21)}</button></div><div class="modalBody">${html}</div>`
  modal.showModal()
  modal.scrollTop=0
}
document.addEventListener('click',event=>{
  const button=(event.target as Element).closest('button')
  if(!button || button.disabled)return
  const {idx,trial,answer}=button.dataset
  if(idx!==undefined)return openLesson(Number(idx))
  if(trial!==undefined){
    choice=Number(trial)
    for(const b of document.querySelectorAll('[data-trial]'))b.setAttribute('aria-pressed',String(b===button))
    el('run').removeAttribute('disabled')
    return
  }
  if(answer!==undefined && answers[position]===undefined){
    answers[position]=Number(answer)
    return render('.feedback')
  }
  switch(button.id){
    case 'suite':return show('UV Suite by Orbita DC',directory(),button)
    case 'how':case 'help':return show(t('Come funziona','How it works'),guide(),button)
    case 'promise':case 'privacy':return show('Privacy',privacy(),button)
    case 'close':return modal.close()
    case 'theme':
      theme=theme==='dark'?'light':'dark'
      document.documentElement.dataset.theme=theme
      heading()
      el('theme').focus()
      return
    case 'lang':return switchLanguage()
    case 'technical':return changeScreen('technical')
    case 'education':case 'takeQuiz':return changeScreen('education')
    case 'explore':return openLesson(active)
    case 'start':return openLesson(0)
    case 'end':case 'clear':return reset()
    case 'run':return run()
    case 'finish':return finish()
    case 'summary':return changeScreen('summary')
    case 'cancel':case 'repeat':return openLesson(active,true)
    case 'example':return complete(simulation(lessons[active].id))
    case 'next':case 'skip':return active===lessons.length-1?changeScreen('summary'):openLesson(active+1)
    case 'compare':previous=trials.get(active)?.obs;return run()
    case 'quizSkip':answers[position]=-1;position++;return render()
    case 'quizNext':position++;return render()
    case 'restartQuiz':answers=[];position=0;return render()
  }
})
// A back-forward cache restore must also start with an empty session.
window.addEventListener('pagehide',reset)
render('')

