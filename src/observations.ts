import type {Kind, Pair} from './lessons'

export const resources = [
  ['camera','Fotocamera','Camera'],
  ['microphone','Microfono','Microphone'],
  ['geolocation','Posizione','Location'],
  ['notifications','Notifiche','Notifications'],
  ['clipboard-read','Lettura appunti','Clipboard read'],
  ['files','File','Files'],
  ['screen','Condivisione schermo','Screen sharing']
] as const
export const stateNames = {
  granted:['Autorizzato','Granted'],prompt:['Potrebbe chiedere conferma','May ask for confirmation'],
  denied:['Negato o limitato','Denied or restricted'],unsupported:['Non supportato','Unsupported'],
  unchecked:['Non verificato','Unchecked']
} satisfies Record<string,Pair>
export type PermissionResult = keyof typeof stateNames
type Counts = {click:number,scroll:number,touch:number}
export interface Observation {
  source:'observed'|'example'|'unavailable'
  values:string[]
  permissions?:PermissionResult[]
  counts?:Counts
}

const example:Record<Kind,string[]>={
  visibility:['visible','hidden','visible'],width:['1200','840'],theme:['light','dark'],
  language:['it-IT'],zone:['Europe/Rome'],motion:['reduce'],permission:[],gesture:[]
}
export function simulation(id:Kind):Observation {
  const values = [...example[id]]
  if(id==='permission')return {source:'example',values,permissions:['prompt','denied','prompt','granted','unsupported','unchecked','unchecked']}
  if(id==='gesture')return {source:'example',values,counts:{click:2,scroll:3,touch:1}}
  return {source:'example',values}
}

export function evidence(result:Observation):boolean {
  if(result.source!=='observed')return false
  if(result.permissions)return result.permissions.some(x=>x!=='unsupported' && x!=='unchecked')
  if(result.counts)return Object.values(result.counts).some(n=>n>0)
  return result.values.length>0
}
export function completeVisit(result:Observation) {
  return result.values.join(',')==='visible,hidden,visible'
}
export function nextVisibility(values:string[], next:string) {
  if(next!=='hidden' && next!=='visible')return values
  if(values.at(-1)===next || values.length>=3)return values
  return [...values,next]
}

export async function permissionState(key:string, service:Permissions|undefined):Promise<PermissionResult> {
  if(key==='screen'||key==='files')return 'unchecked'
  if(!service?.query)return 'unsupported'
  try {
    const {state} = await service.query({name:key as PermissionName})
    return state==='granted'||state==='denied'||state==='prompt' ? state : 'unchecked'
  } catch(error){
    return error instanceof TypeError ? 'unsupported':'unchecked'
  }
}

function readMedia(id:'theme'|'motion') {
  const prefix=id==='theme'?'prefers-color-scheme':'prefers-reduced-motion'
  const choices=id==='theme'?['dark','light']:['reduce','no-preference']
  return choices.find(value=>window.matchMedia('('+prefix+': '+value+')').matches)
}
export function readOne(id:Kind):string|undefined {
  try {
    switch(id){
      case 'visibility':return ['visible','hidden'].includes(document.visibilityState)?document.visibilityState:undefined
      case 'width':return window.innerWidth>0 ? String(window.innerWidth) : undefined
      case 'language':return navigator.language || undefined
      case 'zone':return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined
      case 'theme':case 'motion':return readMedia(id)
    }
  } catch {return undefined}
}
type Finish = (result:Observation)=>void
const absent = ():Observation=>({values:[],source:'unavailable'})

// This is called after a deliberate start, never as part of the introductory render.
// Signal listeners are scoped to one experiment. The owner disposes them on every exit.
export function begin(id:Kind, signal:AbortSignal, pad:HTMLElement|null, update:Finish, finish:Finish) {
  function done(result:Observation) {if(!signal.aborted)finish(result)}
  function show(result:Observation) {if(!signal.aborted)update(result)}
  if(id==='permission') {
    try {
      const service=navigator.permissions
      const queries=resources.map(([key])=>permissionState(key,service))
      Promise.all(queries).then(permissions=>done({source:'observed',values:[],permissions}),()=>done(absent()))
      const timer=window.setTimeout(()=>done(absent()),5000)
      signal.addEventListener('abort',()=>clearTimeout(timer),{once:true})
    } catch {done(absent())}
    return
  }
  if(id==='gesture') {
    if(!pad){done(absent());return}
    const counts:Counts={click:0,touch:0,scroll:0}
    const report=()=>show({source:'observed',values:[],counts:{...counts}})
    pad.addEventListener('click',()=>{counts.click++;report()},{signal})
    pad.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'){counts.touch++;report()}},{signal})
    pad.addEventListener('scroll',()=>{counts.scroll++;report()},{signal,passive:true})
    report()
    return
  }
  const first=readOne(id)
  if(!first){done(absent());return}
  if(id==='visibility') {
    if(first!=='visible'){done(absent());return}
    let values=[first]
    show({source:'observed',values})
    document.addEventListener('visibilitychange',()=>{
      const next=readOne(id)
      if(!next)return
      values=nextVisibility(values,next)
      const result:Observation={source:'observed',values}
      if(completeVisit(result))done(result)
      else show(result)
    },{signal})
    return
  }
  if(id==='width'||id==='theme'){
    const compare=()=>{
      const next=readOne(id)
      if(!next)return done(absent())
      show({source:'observed',values:[first,next]})
    }
    if(id==='width')window.addEventListener('resize',compare,{signal})
    else window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',compare,{signal})
    compare()
    return
  }
  done({source:'observed',values:[first]})
}
