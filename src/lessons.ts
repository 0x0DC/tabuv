export type Lang = 'it' | 'en'
export type Pair = readonly [it: string, en: string]
export type Kind = 'visibility'|'width'|'theme'|'language'|'zone'|'motion'|'permission'|'gesture'
export interface Lesson {
  id:Kind
  label:Pair
  question:Pair
  options:readonly Pair[]
  fact:Pair
  guess:Pair
  unknown:Pair
  api:string
  note:Pair
  doc:string
}

export const lessons:readonly Lesson[] = [
  {
    id:'visibility', label:['Visibilità','Visibility'],
    question:['Se cambi scheda, saprò dove sei andato?', 'If you switch tabs, will I know where you went?'],
    options:[
      ['Saprai quale sito ho aperto.', 'You’ll know which site I opened.'],
      ['Potrai accorgerti che questa pagina è diventata nascosta.', 'You may notice that this page became hidden.'],
      ['Non riceverai alcun segnale.', 'You won’t get any signal.']
    ],
    fact:['Per un attimo questa pagina era nascosta. Adesso è di nuovo visibile. Dove sei stato? Questo non lo so.', 'For a moment this page was hidden. Now it’s visible again. Where did you go? I don’t know.'],
    guess:['Forse hai cambiato scheda, minimizzato la finestra o aperto un’altra app.', 'You might have switched tabs, minimized the window or opened another app.'],
    unknown:['Quale altra pagina o app hai usato e cosa hai fatto lì.', 'Which other page or app you used and what you did there.'],
    api:'document.visibilityState', doc:'Web/API/Page_Visibility_API',
    note:['Ascolto visibilitychange. Perdere il focus non implica che la pagina sia nascosta. Il browser può anche sospendere la scheda.', 'I listen for visibilitychange. Losing focus doesn’t imply that the page is hidden. The browser may also suspend the tab.']
  },
  {
    id:'width',label:['Finestra','Window'],
    question:['Se riduci la finestra, cosa posso misurare?', 'If you shrink the window, what can I measure?'],
    options:[['La larghezza a disposizione della pagina.', 'How much room the page has.'],['La diagonale del monitor.', 'Your monitor’s diagonal size.'],['Il modello del dispositivo.', 'Your device model.']],
    fact:['Ho confrontato lo spazio orizzontale a disposizione della pagina.', 'I compared the horizontal space available to the page.'],
    guess:['Potresti aver ruotato il dispositivo, cambiato lo zoom o ridimensionato la finestra.', 'You might have rotated the device, zoomed or resized the window.'],
    unknown:['La dimensione fisica dello schermo e il modello del dispositivo.', 'The physical size of your screen or your device model.'],
    api:'window.innerWidth',doc:'Web/API/Window/innerWidth',
    note:['Leggo la larghezza dell’area di visualizzazione in pixel CSS, inclusa un’eventuale barra di scorrimento. Dopo resize conservo solo il primo e l’ultimo valore.', 'I read the viewport width in CSS pixels, including any vertical scrollbar. After resize, I keep only the first and last values.']
  },
  {
    id:'theme',label:['Tema','Theme'],
    question:['Se il browser suggerisce il tema scuro, significa che è notte?', 'If the browser suggests dark mode, is it nighttime?'],
    options:[['Sì, conosci la luce nella stanza.', 'Yes, you know the light level in the room.'],['No, ricevi solo una preferenza di colore.', 'No, you only get a color preference.']],
    fact:['Posso leggere il tema suggerito dal browser. Il pulsante in alto cambia solo l’aspetto di TabUV.', 'I can read the browser’s suggested theme. The button above only changes how TabUV looks.'],
    guess:['La preferenza potrebbe dipendere dal sistema, da un orario o da una scelta manuale.', 'The preference could follow the system, a schedule or a manual choice.'],
    unknown:['La luce nella stanza, il momento della giornata e il motivo della scelta.', 'The room lighting, the time of day and the reason for the choice.'],
    api:'prefers-color-scheme',doc:'Web/CSS/Reference/At-rules/@media/prefers-color-scheme',
    note:['Una media query legge il valore comunicato dal browser. Chiaro può anche indicare l’assenza di una preferenza esplicita.', 'A media query checks the value reported by the browser. Light can also mean no explicit preference.']
  },
  {
    id:'language', label:['Lingua','Language'],
    question:['La lingua del browser racconta dove sei nato?', 'Does your browser language reveal where you were born?'],
    options:[['Sì, indica il luogo di nascita.', 'Yes, it gives my birthplace.'],['No, è una preferenza linguistica.', 'No, it’s a language preference.']],
    fact:['Ho letto un solo codice lingua dal browser.', 'I read one language tag from the browser.'],
    guess:['Forse preferisci leggere le pagine in quella lingua.', 'Maybe you prefer reading pages in that language.'],
    unknown:['Dove sei nato, la tua cittadinanza e quante lingue conosci.', 'Your birthplace, citizenship and how many languages you speak.'],
    api:'navigator.language',doc:'Web/API/Navigator/language',
    note:['Leggo solo il tag principale. Può includere una regione. La lingua scelta qui controlla solo i miei testi.', 'I read only the primary tag. It may include a region. The language switch here affects only my text.']
  },
  {
    id:'zone', label:['Fuso orario','Time zone'],
    question:['Il fuso orario mi dice in quale città ti trovi?', 'Does the time zone tell me which city you’re in?'],
    options:[['No, posso anche tenere lo stesso fuso in viaggio.', 'No, I could keep the same zone while traveling.'],['Sì, identifica la città esatta.', 'Yes, it identifies the exact city.']],
    fact:['Questo è il fuso che il browser usa per formattare le date.', 'This is the zone the browser uses when formatting dates.'],
    guess:['Potrebbe corrispondere al tuo fuso locale o a un’impostazione conservata in viaggio.', 'It could match your local zone or a setting retained while traveling.'],
    unknown:['La tua città e la tua posizione attuale.', 'Your city and your current location.'],
    api:'Intl.DateTimeFormat().resolvedOptions().timeZone',doc:'Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions',
    note:['Il browser può restituire un identificativo regionale oppure UTC. Non chiedo la posizione.', 'The browser can return a regional identifier or UTC. I don’t request your location.']
  },
  {
    id:'motion', label:['Movimento','Motion'],
    question:['Posso sapere se vuoi animazioni più discrete?', 'Can I tell whether you’d prefer less animation?'],
    options:[['Puoi leggere la preferenza che comunica il browser.', 'You can read the preference the browser reports.'],['Puoi capire come mi sento.', 'You can tell how I feel.']],
    fact:['Ho controllato la preferenza che suggerisce di ridurre il movimento.', 'I checked the preference for reduced motion.'],
    guess:['Il sistema potrebbe suggerire animazioni più discrete a tutte le app.', 'The system might suggest gentler animation to every app.'],
    unknown:['La ragione della preferenza e le tue condizioni di salute.', 'Your reasons for that preference or anything about your health.'],
    api:'prefers-reduced-motion',doc:'Web/CSS/Reference/At-rules/@media/prefers-reduced-motion',
    note:['Il foglio di stile rispetta la preferenza anche fuori dalla prova. Il valore no-preference non implica che ti piacciano le animazioni.', 'The stylesheet respects this preference outside the experiment too. A value of no-preference doesn’t mean you like animations.']
  },
  {
    id:'permission', label:['Permessi','Permissions'],
    question:['Un permesso concesso significa che la fotocamera è in uso?', 'Does a granted permission mean the camera is in use?'],
    options:[['Sì, la fotocamera è attiva.', 'Yes, the camera is on.'],['No, uno stato non prova l’utilizzo.', 'No, a permission state doesn’t prove use.']],
    fact:['Posso chiedere al browser quali stati rende disponibili per questa pagina. Le risorse restano inutilizzate.', 'I can ask which states the browser makes available for this page. The resources are left untouched.'],
    guess:['Le risposte potrebbero dipendere da scelte precedenti, dal contesto o dalle regole del browser.', 'The answers may reflect earlier choices, context or browser policies.'],
    unknown:['Se una risorsa è stata usata e da chi.', 'Whether a resource was used and by whom.'],
    api:'navigator.permissions.query()',doc:'Web/API/Permissions/query',
    note:['I nomi supportati cambiano tra browser e contesti. Lo stato prompt indica che l’accesso potrebbe richiedere conferma. Non apro finestre di autorizzazione.', 'Supported names vary across browsers and contexts. A prompt state means access may need confirmation. I don’t open permission prompts.']
  },
  {
    id:'gesture', label:['Interazioni','Interactions'],
    question:['Quanto posso sapere dai tuoi gesti in quest’area?', 'What can I tell from your gestures in this area?'],
    options:[['Puoi contare gli eventi che ricevi qui.', 'You can count the events received here.'],['Conosci tutti i gesti nelle altre app.', 'You know all my gestures in other apps.']],
    fact:['Conto solo attivazioni, eventi di scorrimento e contatti tattili nell’area di prova.', 'I only count activations, scroll events and touch contacts in the test area.'],
    guess:['Un tocco può produrre sia il contatto sia un clic. Un gesto può generare più eventi di scorrimento.', 'A tap can produce both a contact and a click. One gesture may cause many scroll events.'],
    unknown:['Perché hai eseguito il gesto e cosa succede fuori da quest’area.', 'Why you made the gesture and what happens outside this area.'],
    api:'click / scroll / pointerdown',doc:'Web/API/Pointer_events',
    note:['Il pulsante risponde anche alla tastiera. Conto pointerdown con tipo touch dove disponibile. Nessuna coordinata, traiettoria o registrazione dei tasti.', 'The button also works with a keyboard. I count touch pointerdown events where available. No coordinates, paths or key logging.']
  }
]

