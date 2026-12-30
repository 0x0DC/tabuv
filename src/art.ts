const path = {
  eye:'M2 12Q12 -3 22 12Q12 27 2 12Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  forward:'M4 12h16m-7-7 7 7-7 7', right:'m9 6 6 6-6 6', down:'m6 9 6 6 6-6',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
  lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 15v2',
  play:'M7 4v16l12-8z', close:'M5 5l14 14M19 5 5 19',
  shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6',
  restart:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
  done:'m5 12 5 5 9-10',code:'m7 6-6 6 6 6m10-12 6 6-6 6M14 4l-4 16',
  text:'M4 7V4h16v3 M12 4v16 M8 20h8',link:'m10 14 4-4 M8 10l-4 4a4.24 4.24 0 0 0 6 6l4-4 M16 14l4-4a4.24 4.24 0 0 0-6-6l-4 4',
  file:'M14 2H5v20h14V7l-5-5v5h5M9 12h6m-6 4h6',
  photo:'M3 4H21v16H3z M3 17l6-6 6 6 3-3 3 3 M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3q-8 9 0 18M12 3q8 9 0 18',
  help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.2',
  external:'M6 18 18 6 M6 6h12v12'
}
export type Glyph=keyof typeof path
export function icon(name:Glyph,size=18){
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path[name]}"/></svg>`
}
const tickMarks=Array.from({length:96},(_,i)=>
  `<path d="M0 -88v${i%4?3:7}" opacity="${i%4?.38:.88}" transform="rotate(${i*3.75})"/>`).join('')
const fibers=Array.from({length:120},(_,i)=>
  `<path d="M0 -${28+i*11%9}l1 -${10+i*13%14}" opacity="${.21+(i*19%65)/100}" transform="rotate(${i*3})"/>`).join('')
const stars=[[147,-52,7],[-181,18,8],[-115,-68,5],[188,38,5],[102,74,4],[-139,55,3]].map(([x,y,r])=>
  `<path fill="currentColor" stroke="none" d="M0 -1Q.08 -.08 1 0Q.08 .08 0 1Q-.08 .08 -1 0Q-.08 -.08 0 -1Z" transform="translate(${x} ${y}) scale(${r})"/>`).join('')

export function iride(mode:'sleep'|'awake'|'look'|'done'){
  return `<svg class="iride ${mode}" viewBox="-240 -112 480 224" fill="none" stroke="currentColor" aria-hidden="true">
    <defs>
      <radialGradient id="iris"><stop offset=".43" stop-color="#081424"/><stop offset=".6" stop-color="#128caa"/><stop offset="1" stop-color="#093456"/></radialGradient>
      <linearGradient id="uv"><stop stop-color="#8872fb"/><stop offset=".33" stop-color="#37bdd9"/><stop offset=".6" stop-color="#8efaff"/><stop offset="1" stop-color="#5a8dfb"/></linearGradient>
      <radialGradient id="haze"><stop stop-color="#21e7ff" stop-opacity=".18"/><stop offset="1" stop-color="#2780ff" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse rx="227" ry="118" fill="url(#haze)" stroke="none"/>
    <g opacity=".62">
      <g stroke="url(#uv)">
        <ellipse rx="201" ry="39" transform="rotate(-13)" opacity=".7"/>
        <ellipse rx="198" ry="43" transform="rotate(12)" opacity=".36" stroke-dasharray="3 5"/>
        <circle r="101" opacity=".46"/>
        <circle r="95" opacity=".7" stroke-dasharray="2 7"/>
        <circle r="75" opacity=".6"/>
      </g>
      ${tickMarks}
      <path d="M-218 0h436M0-108v216" opacity=".25" stroke-dasharray="5 6"/>
      <circle r="4" cx="-197" cy="45" fill="#9483fe" stroke="none"/>
      <circle r="2.7" cx="197" cy="-44" fill="currentColor" stroke="none"/>
    </g>
    ${stars}
    <g class="eyeball">
      <path d="M-119 0Q0-130 119 0Q0 130-119 0Z" fill="#101929" stroke="url(#uv)" stroke-width="4"/>
      <path d="M-105-24Q0-120 105-24M-105 24Q0 120 105 24" stroke="url(#uv)" opacity=".6"/>
      <g class="pupil" stroke="#73eeff">
        <circle r="53" fill="url(#iris)" stroke-width="1.6"/>
        <circle r="50" opacity=".58"/>
        <g stroke-width="1.25">${fibers}</g>
        <circle r="26" fill="#080d17" stroke-width="2.5"/>
        <circle r="19" opacity=".23"/>
        <circle cx="-13" cy="-18" r="9" stroke="none" fill="#f3ffff"/>
        <circle cx="2" cy="-10" r="4" stroke="none" fill="#f3ffff"/>
      </g>
    </g>
    <g class="lid" stroke-linecap="round">
      <path d="M-115-14Q0-111 115-14Q0 78-115-14Z" fill="var(--lid)" stroke="url(#uv)" stroke-width="1.3"/>
      <path d="M-104-34Q0-124 104-34M-85-31Q0-94 85-31" stroke="url(#uv)" opacity=".54"/>
      <path d="M-118-15Q0 85 118-15" stroke="url(#uv)" opacity=".2" stroke-width="14"/>
      <path d="M-118-15Q0 85 118-15M-94 3l-19 18M-64 20l-11 20M-31 31l-4 18M0 35v18M31 31l4 18M64 20l11 20M94 3l19 18" stroke="url(#uv)" stroke-width="4.3"/>
      <path d="M-59 24Q0 49 59 24" stroke="#c3fcff" stroke-width="1.5"/>
    </g>
  </svg>`
}
