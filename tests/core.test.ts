import {describe,expect,it,vi} from 'vitest'
import {lessons} from '../src/lessons'
import {quiz,tally} from '../src/quiz'
import {simulation,completeVisit,evidence,nextVisibility,permissionState,resources} from '../src/observations'
import {reading,setLanguage} from '../src/content'

describe('curriculum',()=>{
  it('keeps eight independent bilingual lessons',()=>{
    expect(new Set(lessons.map(l=>l.id)).size).toBe(8)
    for(const l of lessons){
      for(const pair of [l.question,l.label,...l.options,l.fact,l.guess,l.unknown,l.note]){
        expect(pair.every(value=>value.length>0)).toBe(true)
      }
    }
  })
  it('offers standalone examples, never counting them as live evidence',()=>{
    for(const {id} of lessons){
      const obs=simulation(id)
      expect(evidence(obs)).toBe(false)
      expect(obs.source).toBe('example')
      expect(reading(obs)).toBeTruthy()
      obs.values.push('changed')
      expect(simulation(id).values).not.toContain('changed')
    }
  })
  it('scores only explicit answers',()=>{
    expect(quiz).toHaveLength(10)
    const keys=quiz.map(q=>q.correct)
    for(const q of quiz)expect(q.choices[q.correct]).toBeDefined()
    expect(tally(keys)).toEqual({correct:10,answered:10,skipped:0})
    expect(tally([-1,1,2,-1])).toEqual({correct:1,answered:2,skipped:2})
    expect(tally([])).toEqual({correct:0,answered:0,skipped:0})
  })
})
describe('honest observations',()=>{
  it('requires an actual return and ignores repeated or unknown states',()=>{
    const trail=['visible']
    const hidden=nextVisibility(trail,'hidden')
    expect(trail).toEqual(['visible'])
    expect(completeVisit({source:'observed',values:hidden})).toBe(false)
    expect(nextVisibility(hidden,'hidden')).toBe(hidden)
    expect(nextVisibility(hidden,'prerender')).toBe(hidden)
    const done=nextVisibility(hidden,'visible')
    expect(completeVisit({source:'observed',values:done})).toBe(true)
    expect(nextVisibility(done,'hidden')).toBe(done)
  })
  it('keeps unavailable, untested and denied permissions distinct',async()=>{
    const query=vi.fn().mockResolvedValueOnce({state:'denied'}).mockRejectedValueOnce(new TypeError()).mockRejectedValueOnce(new Error())
    const service={query} as unknown as Permissions
    expect(await permissionState('camera',service)).toBe('denied')
    expect(await permissionState('camera',service)).toBe('unsupported')
    expect(await permissionState('camera',service)).toBe('unchecked')
    expect(await permissionState('camera',undefined)).toBe('unsupported')
    for(const key of ['files','screen'])expect(await permissionState(key,service)).toBe('unchecked')
    expect(query).toHaveBeenCalledTimes(3)
    expect(resources).toHaveLength(7)
  })
  it('treats a browser value as text in every language',()=>{
    for(const lang of ['en','it'] as const){
      setLanguage(lang)
      expect(reading({source:'observed',values:['<b onmouseover="x">&']})).toBe('&lt;b onmouseover=&quot;x&quot;&gt;&amp;')
      expect(reading({source:'observed',values:['800','900']})).toBe('800 px CSS → 900 px CSS')
    }
  })
  it('does not imply activity on a silent interaction area',()=>{
    expect(evidence({source:'observed',values:[],counts:{click:0,scroll:0,touch:0}})).toBe(false)
    expect(evidence({source:'observed',values:[],counts:{click:0,scroll:0,touch:1}})).toBe(true)
  })
})
