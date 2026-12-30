import {spawnSync} from 'node:child_process'
import {mkdtempSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createRequire} from 'node:module'

const cli = createRequire(import.meta.url).resolve('@playwright/test/cli')
const home = mkdtempSync(join(tmpdir(),'tabuv-playwright-'))
try {
  const result = spawnSync(process.execPath,[cli,'test',...process.argv.slice(2)],{
    stdio:'inherit',env:{...process.env,TABUV_TEST_HOME:home}
  })
  if(result.error) throw result.error
  process.exitCode = result.status ?? 1
} finally {
  if(process.platform==='darwin') spawnSync('/bin/chmod',['-RPN',home])
  rmSync(home,{force:true,recursive:true,maxRetries:3})
}
