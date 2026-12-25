// Run with Node.js. Evaluate the same rule function used by the browser.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(__dirname + '/' + name, 'utf8')
const context = {document:{addEventListener:()=>{},querySelector:()=>null},window:{},localStorage:{getItem:()=>null},setInterval:()=>{}}
vm.runInNewContext(read('data.js')+'\n'+read('app.js').replace(/render\(\)\s*$/, '')+'\nthis.run=(p,en)=>{db.en=en;return infer(p)}',context)
let tested=0
for(const en of [false,true])
 for(let g=0;g<3;g++)
  for(let e=0;e<2;e++)
   for(let d=0;d<4;d++)
    for(let l=0;l<2;l++)
     for(let m=0;m<3;m++){
       const html=context.run({g,e,d,l,m},en)
       assert.equal(html.match(/class="panel"/g).length,d+2)
       const exercises=[...html.matchAll(/onclick="move\((\d+)\)"/g)].map(x=>Number(x[1]))
       const sessions=g===1?1:g===2?2:Math.min(3,d+2)
       assert.equal(exercises.length,sessions*(m===0?3:6))
       assert.equal(exercises.some(id=>id>=6),Boolean(e))
       assert(!html.includes('undefined'))
       tested++
     }
console.log(tested+' cases passed')

