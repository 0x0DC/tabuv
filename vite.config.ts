import {defineConfig} from 'vitest/config'

export default defineConfig({
  base:'./',
  server:{host:'127.0.0.1'},
  preview:{host:'127.0.0.1'},
  build:{target:'es2022',modulePreload:false},
  test:{include:['tests/*.test.ts']},
  plugins:[{
    name:'tabuv-network-policy',apply:'build',
    transformIndexHtml(){
      const content = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'"
      return [{tag:'meta',attrs:{'http-equiv':'Content-Security-Policy',content},injectTo:'head-prepend' as const}]
    }
  }]
})
