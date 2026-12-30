import { defineConfig } from '@playwright/test'
const url='http://127.0.0.1:4711'
const macEnv=process.platform==='darwin' && process.env.TABUV_TEST_HOME
  ? {env:{...process.env,CFFIXED_USER_HOME:process.env.TABUV_TEST_HOME} as Record<string,string>} : {}
export default defineConfig({
  testDir:'./tests/e2e',
  use:{baseURL:url,viewport:{width:1366,height:850},locale:'it-IT',reducedMotion:'reduce'},
  projects:[
    {name:'chromium',use:{browserName:'chromium',channel:process.env.TABUV_CHROME || (process.platform==='darwin'?'chrome':undefined)}},
    {name:'webkit',use:{browserName:'webkit'}},
    {name:'firefox',use:{browserName:'firefox',launchOptions:macEnv}}
  ],
  webServer:{command:'npm run preview -- --port 4711 --strictPort',url,reuseExistingServer:false},
  workers:2,
  reporter:'list'
})
