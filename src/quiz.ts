import type {Pair} from './lessons'
export interface Question {question:Pair; choices:Pair[]; correct:number; why:Pair}
export const quiz:Question[]=[
  {
    question:['Marta cambia scheda. Iride vede «nascosta». Che cosa sa?', 'Marta switches tabs. Iride sees “hidden”. What does Iride know?'],
    choices:[['Il titolo della nuova scheda','The title of the new tab'],['La sua pagina non è visibile','Her own page isn’t visible'],['La ricerca di Marta','Marta’s search']],correct:1,
    why:['La visibilità descrive solo la pagina che riceve il segnale.', 'Visibility describes only the page receiving the signal.']
  },
  {
    question:['Anche riducendo la finestra a icona otteniamo «nascosta». Cosa dimostra?', 'Minimizing the window also produces “hidden”. What does that show?'],
    choices:[['Azioni diverse possono produrre lo stesso segnale','Different actions can send the same signal'],['La pagina ha letto la cronologia','The page read the history']],correct:0,
    why:['Una sequenza identica non basta a distinguere due cause.', 'An identical sequence cannot distinguish two causes.']
  },
  {
    question:['La pagina di Alex passa da 1200 a 840 pixel CSS. Che cosa è cambiato di sicuro?', 'Alex’s page went from 1200 to 840 CSS pixels. What definitely changed?'],
    choices:[['Il computer','The computer'],['La diagonale dello schermo','The screen diagonal'],['La larghezza disponibile alla pagina','The page’s available width']],correct:2,
    why:['Un valore in pixel CSS non dà la misura fisica del display.', 'A CSS pixel count doesn’t give the display’s physical size.']
  },
  {
    question:['Il browser di Nora suggerisce il tema scuro. Cosa possiamo dedurre?', 'Nora’s browser suggests a dark theme. What can we infer?'],
    choices:[['Nora è al buio','Nora is in the dark'],['Il browser comunica una preferenza','The browser reports a preference']],correct:1,
    why:['La preferenza può essere manuale o automatica.', 'The preference can be manual or automatic.']
  },
  {
    question:['Il browser restituisce fr-CA. Possiamo sapere dove abita Noa?', 'The browser returns fr-CA. Can we tell where Noa lives?'],
    choices:[['No, è un codice linguistico','No, it’s a language tag'],['Sì, in Canada','Yes, in Canada']],correct:0,
    why:['Una lingua può essere scelta ovunque.', 'You can choose a language anywhere.']
  },
  {
    question:['Luca legge Europe/Rome. È una posizione GPS?', 'Luca reads Europe/Rome. Is that a GPS location?'],
    choices:[['Sì, indica il centro di Roma','Yes, it means downtown Rome'],['No, identifica un fuso orario','No, it identifies a time zone']],correct:1,
    why:['Intere regioni condividono un fuso e chi viaggia può conservarlo.', 'Whole regions share a zone, and travelers can keep their settings.']
  },
  {
    question:['Eva preferisce movimento ridotto. Come dovrebbe rispondere una pagina?', 'Eva prefers reduced motion. What should a page do?'],
    choices:[['Chiedere una diagnosi','Ask for a diagnosis'],['Rimuovere tutti i contenuti','Remove all content'],['Ridurre il movimento e mantenere i contenuti','Reduce motion and keep the content']],correct:2,
    why:['Il segnale aiuta a scegliere una presentazione accessibile.', 'The signal helps choose an accessible presentation.']
  },
  {
    question:['Il permesso per la fotocamera risulta concesso. La pagina sta registrando?', 'Camera permission is granted. Is the page recording?'],
    choices:[['Lo stato da solo non lo dice','The state alone cannot tell'],['Sì, sempre','Yes, always']],correct:0,
    why:['Un’autorizzazione e un utilizzo effettivo sono due fatti distinti.', 'Authorization and actual use are separate facts.']
  },
  {
    question:['Un tocco genera un contatto e un clic. Quanti gesti ha fatto Sam?', 'One tap causes a contact and a click. How many gestures did Sam make?'],
    choices:[['Due gesti separati','Two separate gestures'],['Un solo gesto','Just one gesture']],correct:1,
    why:['Il browser può tradurre un gesto in più eventi.', 'The browser can turn a single gesture into multiple events.']
  },
  {
    question:['L’esperimento di Kim non riceve alcun evento. Cosa dovrebbe dire Iride?', 'Kim’s experiment receives no event. What should Iride say?'],
    choices:[['«Hai chiuso il browser»','“You closed the browser”'],['«Non ti sei mosso»','“You didn’t move”'],['«Non ho osservato cambiamenti»','“I didn’t observe any changes”']],correct:2,
    why:['Un segnale mancante non dimostra che non sia successo nulla.', 'A missing signal does not prove that nothing happened.']
  }
]
export function tally(answers:number[]){
  const correct=answers.filter((value,i)=>value===quiz[i]?.correct).length
  const answered=answers.filter(value=>value>=0).length
  return {correct,answered,skipped:answers.length-answered}
}
