// Produce a single file that can be opened locally without a server or a network.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const read = file => readFileSync('dist/'+file, 'utf8')
const hash = text => "'sha256-"+createHash('sha256').update(text).digest('base64')+"'"
let html=read('index.html').replaceAll("&#39;","'")
const jsFile=html.match(/<script [^>]+src="\.\/([^"]+)"><\/script>/)
const cssFile=html.match(/<link rel="stylesheet" [^>]*href="\.\/([^"]+)"[^>]*>/)
if(!jsFile || !cssFile) throw Error('Unexpected Vite output')
const js=read(jsFile[1]).replace(/<\/script/gi,'<\\/script')
const css=read(cssFile[1])
const icon='data:image/svg+xml;base64,'+Buffer.from(read('eye.svg')).toString('base64')
// Inline the favicon in both variants. Chrome may request it after page load.
const hosted=read('index.html').replace('./eye.svg',icon)
writeFileSync('dist/index.html',hosted)
html=html.replace('./eye.svg',icon)
  .replace("script-src 'self'",'script-src '+hash(js))
  .replace("style-src 'self'",'style-src '+hash(css))
  .replace(jsFile[0],()=>'<script type="module">'+js+'</script>')
  .replace(cssFile[0],()=>'<style>'+css+'</style>')
if(!html.includes(hash(js)) || !html.includes(hash(css)) || /(?:href|src)="\.\/assets\//.test(html)) throw Error('Offline bundle is incomplete')
writeFileSync('dist/TabUV.html',html)

