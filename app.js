const $=s=>document.querySelector(s), box=$('dialog')
const today=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
let db={},offline=false
try{db=JSON.parse(localStorage.getItem('formlab1'))||{}}catch{offline=true}
function save(){try{localStorage.setItem('formlab1',JSON.stringify(db))}catch{offline=true;alert(t('無法儲存，資料僅留在這次瀏覽。|Storage unavailable. Session only.'))}}
const t=s=>s.split('|')[+!!db.en]||s.split('|')[0]
const icons={
arrow:'M4 12h16m-6-6 6 6-6 6',next:'m9 5 7 7-7 7',menu:'M3 6h18M3 12h18M3 18h18',
person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Z',
globe:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M2 12h20M12 2Q4 12 12 22Q20 12 12 2',
timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4M12 10v4l3 1M18 8l2-2',
calc:'M5 2h14v20H5zM8 6h8M9 11h.2M15 11h.2M9 15h.2M15 15v3M9 18h.2',
bars:'M4 20v-5M10 20V9M16 20V4M22 20V12',
book:'M5 19V5q0-3 3-3h11v20H8a3 3 0 0 1 0-6h11M9 7h6M9 11h4'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
const nav=['首頁|Home','健身知識|Guides','動作庫|Exercises','AI 課表|AI Plan','健身工具|Tools','我的空間|My Space']
const paths=['home','guides','moves','plan','tools','space']
const route=()=>Math.max(0,paths.indexOf(location.hash.slice(1).split('/')[0]))
function go(n,s=''){box.close();location.hash=paths[n]+s;$('nav')?.classList.remove('open');window.scrollTo(0,0)}
const btn=(label,js,cls='line',ic='')=>`<button class="${cls}" onclick="${js}">${t(label)}${ic?icon(ic):''}</button>`
function modal(html){$('article').innerHTML=html;box.showModal();box.scrollTop=0}
function render(){
 const n=route()
 document.documentElement.lang=db.en?'en':'zh-Hant'
 $('header').innerHTML=`<button class="brand" onclick="go(0)"><i></i>FormLab</button>
 <nav>${nav.slice(0,5).map((x,i)=>btn(x,'go('+i+')',i===n?'active':'')).join('')}</nav>
 <div class="flex"><button class="lang" onclick="db.en=!db.en;save();render()">${icon('globe')}${t('EN|中文')}</button>
 <button class="pill dark" aria-label="${t(nav[5])}" onclick="go(5)">${icon('person')}<span>${t(nav[5])}</span></button>
 <button class="menu" aria-label="Menu" onclick="$('nav').classList.toggle('open')">${icon('menu')}</button></div>`
 $('main').innerHTML=n?`<section class="page"><small>FormLab / ${nav[n].split('|')[1]}</small><h1>${t(nav[n])}</h1>${[home,library,exercises,plan,tools,space][n]()}</section>`:home()
 $('footer').innerHTML='<b>© FormLab</b>'+t('內容供一般成人參考，不能取代專業醫療建議。|For adult education only. Not medical advice.')+btn('關於與來源|About & sources','about()','')
 tick()
}
window.onhashchange=()=>{box.close();render();scrollTo(0,0)}
function about(){modal('<h2>FormLab</h2><p>'+t('人工智慧導論專題。透過 Vibe Coding 開發，使用規則式專家系統產生課表。照片由 AI 生成。|An introductory AI project built through vibe coding. Plans use a rule-based expert system. Images are AI-generated.')+'</p>'+sources.map((_,i)=>source(i)).join('<br>'))}
const source=i=>`<a target="_blank" rel="noopener" href="${sources[i][1]}">${sources[i][0]} ↗</a>`
let slide=0
const slides=[
['Personal fitness','練出你的節奏。|Find your rhythm.','從訓練、飲食到日常習慣，打造適合你的健身計畫。|Build a routine around movement, nutrition and everyday habits.','建立 AI 課表|Build AI plan',3],
['Exercise library','從動作開始。|Form comes first.','依肌群挑選動作，從徒手練習到啞鈴訓練。|Find bodyweight and dumbbell moves by muscle group.','探索動作庫|Browse exercises',2],
['Daily progress','記下每次進步。|Track your gains.','記錄重量、次數和習慣，看見每一天的累積。|Log workouts and follow your daily habits.','我的空間|My Space',5]]
const heading=(name,more,n)=>`<div class="row"><h2>${t(name)}</h2>${btn(more,'go('+n+')','','next')}</div>`
function home(){
 const [tag,title,desc,cta,n]=slides[slide]
 return `<div class="hero"><div><small>${tag}</small><h1>${t(title)}</h1><p>${t(desc)}</p>
 <div class="actions">${btn(cta,'go('+n+')','pill','arrow')}${btn('探索健身知識|Explore guides','go(1)','','next')}</div></div>
 <div class="dots">${slides.map((a,i)=>`<button aria-label="${a[0]}" class="${slide===i?'on':''}" onclick="slide=${i};render()"></button>`).join('')}</div></div>
 <section>${heading('探索健身主題|Explore topics','全部主題|All topics',1)}
 <div class="grid">${topics.slice(0,4).map((a,i)=>`<button class="card" onclick="go(1,'/${i}')"><div class="photo" style="--y:${i<2?0:100}%;--x:${i%2?100:0}%;background-position:${i%2?100:0}% ${i<2?9:91}%"></div>${t(a)}<span>${db.en?['Resistance training','Balanced meals','Warm up & stretch','Aerobic fitness'][i]:a.split('|')[1]}</span>${icon('arrow')}</button>`).join('')}</div></section>
 <section>${heading('實用健身工具|Fitness tools','所有工具|All tools',4)}${tiles()}</section>`
}
const filter=()=>Number(location.hash.split('/')[1]??-1)
function chips(arr){return '<div class="chips">'+['全部|All',...arr].map((x,i)=>btn(x,`go(${route()},'/${i-1}')`,filter()===i-1?'on':'')).join('')+'</div>'}
function library(){
 return chips(topics)+'<div class="grid two">'+guides.map(([cat,,title,lead],i)=>filter()>=0&&filter()!==cat?'':`<div class="panel"><small>${t(topics[cat])}</small><h3>${t(title)}</h3><p>${t(lead)}</p>${btn('閱讀全文|Read guide','guide('+i+')','','arrow')}</div>`).join('')+'</div>'
}
function guide(i){const [cat,ref,title,a,b]=guides[i];modal(`<h2>${t(title)}</h2><p>${t(a)}</p><p>${t(b)}</p><hr>${t('延伸閱讀|Further reading')} · ${source(ref)}<p></p>${btn(['查看動作|Exercises','我的習慣|My habits','開啟計時器|Timer','開啟計時器|Timer','我的習慣|My habits','建立課表|Build plan'][cat],['go(2)','go(5)','go(4)','go(4)','go(5)','go(3)'][cat],'pill')}</p>`)}
function exercises(){
 const f=filter()
 return chips(muscles)+`<div class="grid two"><div class="panel"><h3>${t('選擇訓練部位|Select a region')}</h3>
 <svg viewBox="0 0 300 330" style="width:100%;height:320px;stroke:none">
 ${[0,1].map((side)=>`<g transform="translate(${side?225:75} 0)"><circle cy="31" r="21" fill="#cbd1dc"/><path fill="#dfe3eb" d="M-15 48H15L42 65L30 166H-30L-42 65Z"/>
 ${[[-1,1].map(x=>`<g transform="scale(${x} 1)">${[[6,'M44 86L61 85L68 176L54 176Z'],[4,'M30 57Q60 54 61 84L41 87Z'],[0,'M2 183H35L29 300H10Z']].map(([m,d])=>region(m,d)).join('')}</g>`).join(''),region(side?2:1,'M-28 58H28L39 88L29 111H-29L-39 88Z'),region(side?2:5,'M-28 114H28L25 154H-25Z'),region(side?3:0,'M-28 157H28L35 180H-35Z')].join('')}
 <text y="323" text-anchor="middle" font-size="13" fill="#555">${t(side?'背面|Back':'正面|Front')}</text></g>`).join('')}</svg></div>
 <div>${moves.map(([m,e,name],i)=>f>=0&&f!==m?'':moveLink(i)).join('')||btn('回到全部|Reset','go(2)')}</div></div>`
}
function region(m,d){return `<path d="${d}" fill="${filter()===m?'#155be9':'#a1b4d1'}" style="cursor:pointer" onclick="go(2,'/${m}')"><title>${t(muscles[m])}</title></path>`}
const equip=['徒手|Bodyweight','啞鈴|Dumbbells']
function moveLink(i){return btn(t(moves[i][2])+' · '+t(equip[moves[i][1]]),'move('+i+')','line','next')}
function move(i){const [m,e,a,b]=moves[i];modal(`<h2>${t(a)}</h2><p>${t(muscles[m])} · ${t(equip[e])}</p><p>${t(b)}</p>${btn('記錄訓練|Log exercise','logForm('+i+')','pill')}`)}
const select=(name,label,arr,val=0)=>`<label>${t(label)}<select name="${name}">${arr.map((x,i)=>`<option value="${i}" ${i==val?'selected':''}>${t(x)}</option>`).join('')}</select></label>`
const goals=['增加肌力|Strength','提升心肺|Endurance','養成運動習慣|Build consistency']
const days=['週一|Mon','週二|Tue','週三|Wed','週四|Thu','週五|Fri','週六|Sat','週日|Sun']
function plan(){
 const p=db.plan||{}
 return `<form class="panel" onsubmit="event.preventDefault();db.plan=Object.fromEntries(new FormData(this));save();render();$('#result').scrollIntoView()">
 <h3>${t('你的訓練偏好|Your preferences')}</h3><div class="grid two">
 ${select('g','健身目標|Goal',goals,p.g)}${select('e','器材|Equipment',['僅徒手|Bodyweight only','徒手與啞鈴|Bodyweight & dumbbells'],p.e)}
 ${select('d','每週天數|Days per week',['2','3','4','5'],p.d)}
 ${select('l','經驗|Experience',['初學|Beginner','有經驗|Experienced'],p.l)}
 ${select('m','每次時間上限|Time limit',['20 min','30 min','45 min'],p.m)}</div>
 <p>${t('供健康成人試用。若有傷病或運動限制，請先詢問專業人員。運動時若有疼痛或頭暈請停止。|For healthy adults. Consult a professional first if injured or restricted. Stop if dizzy or in pain.')}</p>
 <button class="pill">${t('產生並儲存課表|Generate & save')}${icon('arrow')}</button></form><div id="result">${db.plan?infer(p):''}</div>`
}
// Rule base: separate strength sessions, then fill open slots with aerobic activity.
function infer({g,e,d,l,m}){
 const slots=[[0,3],[0,2,4],[0,1,3,5],[0,1,2,4,5]][d],minutes=[20,30,45][m]
 const lifts=g==1?[0]:g==0&&+d>0?(d==2?[0,3,5]:[0,2,4]):[0,3]
 if(!slots.includes(3)&&lifts.includes(3))lifts[1]=4
 
 const sets=+l&&+m?2:1
 const pool=+e?[6,7,8,9,10,5]:[0,1,2,3,4,5]
 let count=0
 const cards=slots.map(day=>{
 const strength=lifts.includes(day)
 const list=minutes===20&&lifts.length===1?[0,1,2]:minutes===20?(count%2?[3,4,5]:[0,1,2]):[0,1,2,3,4,5]
 if(strength)count++
 return `<div class="panel"><small>${t(days[day])}</small><h3>${t(strength?'肌力練習|Strength':'有氧快走|Brisk walk')}</h3>
 ${strength?`<p>${sets} × 8 ${t('次／動作，組間休息至呼吸平穩|reps per exercise, rest until breathing settles')}</p>${list.map(j=>moveLink(pool[j])).join('')}`:`<p>${minutes-10} min · ${t('保持能說話的步調|Keep a conversational pace')}</p>`}</div>`}).join('')
 return `<h2 style="margin:32px 0 18px">${t('本週計畫|Weekly plan')} · ${t(goals[g])}</h2><p>${t('每次先慢走暖身 5 分鐘，最後留 5 分鐘緩和。時間到就收操，無需趕完。|Start and finish with five minutes of easy walking. Skip remaining sets if time runs short.')}</p>
 <details open><summary style="cursor:pointer;margin:18px 0">${t('為什麼這樣安排？|Why this plan?')}</summary>
 <p class="note">${t('規則式專家系統依目標分配時段。|The rule engine allocates sessions by goal. ')}
 ${t(['肌力優先，安排最多三個不連續的訓練日。|Prioritize up to three spaced strength days.','保留一個肌力日，其他時段練心肺。|Keep one strength day and use remaining days for cardio.','先固定兩天肌力，額外時段安排快走。|Anchor the week with two strength days and walk on extra days.'][g])}
 ${t(+e?'有啞鈴，加入負重動作。|Dumbbells enable loaded moves.':'無負重器材，選徒手動作。|Only bodyweight moves are included.')}
 ${t(!+m?'短時段先練三個動作。|Short sessions use three moves.':!+l?'初學先練一組。|Beginners start with one set.':'有經驗且時間足夠，安排兩組。|Experience and extra time allow two sets.')}
 ${t('這是起步範例，未必達到成人每週活動建議量。|This starter schedule may fall short of weekly adult activity guidelines.')}</p></details>
 <div class="grid two">${cards}</div>${btn('暖身指南|Warm-up guide','guide(4)')}${btn('餐盤搭配|Meal ideas','guide(3)')}${btn('睡眠與恢復|Recovery','guide(8)')}`
}

const utilities=['休息計時器|Rest timer','BMI 計算機|BMI calculator','訓練紀錄|Workout log','體重追蹤|Weight tracker']
function tiles(){return '<div class="grid">'+utilities.map((x,i)=>btn(icon(['timer','calc','book','bars'][i])+t(x),['timer()','bmi()','logForm(0)','weight()'][i],'tile')).join('')+'</div>'}
function tools(){return tiles()+btn('槓片計算機|Plate calculator','plates()','line','next')+btn('每日習慣|Habit tracker','go(5)','line','next')+btn('動作查詢|Exercise lookup','go(2)','line','next')}
const num=(name,label,min,max,v='',step=1)=>`<label>${t(label)}<input required type="number" name="${name}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`
function form(title,fields,fn,label='儲存|Save'){
 modal('<h2>'+t(title)+'</h2><form>'+fields+'<button class="pill">'+t(label)+'</button><output aria-live="polite"></output></form>')
 $('article form').onsubmit=ev=>{ev.preventDefault();fn(Object.fromEntries(new FormData(ev.target)))}
}
function bmi(){form(utilities[1],num('h','身高 (cm)|Height (cm)',80,250,'',.1)+num('w','體重 (kg)|Weight (kg)',20,500,'',.1)+'<p>'+t('成人參考值。體重（公斤）÷ 身高（公尺）平方，無法區分肌肉與脂肪。|Adult reference only. Kilograms divided by metres squared. Cannot distinguish muscle from fat.')+'</p>',({h,w})=>$('output').textContent='BMI '+(w/(h/100)**2).toFixed(1),'計算|Calculate')}
function plates(){form('槓片計算機|Plate calculator',num('w','總重 (kg)|Total kg',1,500,60,.5)+num('bar','空槓 (kg)|Bar kg',1,50,20,.5),({w,bar})=>{
 let r=(w-bar)/2,ans=[]
 for(let p of [25,20,15,10,5,2.5,1.25]){let n=Math.floor(r/p);if(n>0){ans.push(p+' kg × '+n);r-=n*p}}
 $('output').textContent=r?t('請用空槓重量加上 2.5 kg 的整數倍。|Use the bar weight plus multiples of 2.5 kg.'):t('每側 |Per side ')+(ans.join(' + ')||'0 kg')
},'計算|Calculate')}
let end=0,seconds=90
function timer(){
 modal('<h2>'+t(utilities[0])+'</h2><output id="clock"></output><div class="chips">'+[30,60,90,120,300].map(x=>btn(x+' s','resetTimer('+x+')','')).join('')+'</div><div class="flex">'+btn('開始|Start','toggleTimer()','pill')+btn('重設|Reset','resetTimer(last)','')+'</div>')
 tick()
}
let last=90
function resetTimer(x){last=seconds=x;end=0;tick()}
function toggleTimer(){if(end)end=0;else end=Date.now()+(seconds||last)*1000;tick()}
function tick(){
 if(end){seconds=Math.max(0,Math.ceil((end-Date.now())/1000));if(!seconds)end=0}
 if($('#clock')){$('#clock').textContent=seconds?[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':'):t('時間到！|Done!')
 $('article .pill').textContent=t(end?'暫停|Pause':'開始|Start')}
}
setInterval(tick,250)
const dateField=()=>`<label>${t('日期|Date')}<input type="date" required name="date" value="${today()}" max="${today()}" min="2000-01-01"></label>`
function commit(){save();box.close();if(route()===5)render();else go(5)}
function logForm(i){form(utilities[2],dateField()+select('i','動作|Exercise',moves.map(m=>m[2]),i)+num('kg','外加重量 (kg)|Load (kg)',0,600,0,.1)+num('sets','組數|Sets',1,100,1)+num('reps','每組次數|Reps per set',1,1000,8),x=>{(db.logs??=[]).unshift(x);commit()})}
function weight(){form(utilities[3],dateField()+num('kg','體重 (kg)|Weight (kg)',20,500,'',.1)+'<p>'+t('同日再次輸入會更新紀錄。|One entry per date. Saving again updates it.')+'</p>',x=>{(db.weights??={})[x.date]=+x.kg;commit()})}
function removeItem(type,k){
 if(!confirm(t('刪除這筆紀錄？|Delete entry?')))return
 if(type==='logs')db.logs.splice(k,1);else delete db.weights[k]
 save();render()
}
function habits(date){
 return ['起身活動|Take a movement break','吃蔬果|Eat fruit and vegetables','喝水|Drink water','準時就寢|Keep bedtime'].map((x,i)=>`<label><input type="checkbox" ${db.habits?.[date]?.[i]?'checked':''} onchange="((db.habits??={})['${date}']??={})[${i}]=this.checked;save()">${t(x)}</label>`).join('')
}
function space(){
 const list=Object.entries(db.weights||{}).sort(),values=list.map(x=>x[1]),min=Math.min(...values),max=Math.max(...values)
 const points=values.map((x,i)=>[15+i*330/Math.max(1,list.length-1),max===min?60:105-90*(x-min)/(max-min)])
 const chart=list.length>1?`<svg class="chart" viewBox="0 0 360 120" aria-label="kg"><polyline points="${points.join(' ')}"/>${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3" fill="white"><title>${list[i].join(' · ')} kg</title></circle>`).join('')}</svg>`:''
 return `<p class="note">${t(offline?'目前無法永久儲存。|Session only.':'紀錄只存在此瀏覽器，清除網站資料會一併刪除。|Records stay in this browser and are lost if you clear site data.')}</p>
 <div class="grid two"><div class="panel"><h3>${t('每日習慣|Daily habits')}</h3>${dateField()}<div id="habits">${habits(today())}</div>
 ${btn(db.plan?'我的 AI 課表|My AI plan':'建立 AI 課表|Build AI plan','go(3)','pill')}</div>
 <div class="panel"><div class="row"><h3>${t(utilities[3])}</h3>${btn('＋ 新增|＋ Add','weight()','')}</div>${chart}
 ${list.reverse().map(([d,w])=>`<div class="line">${d} · ${w} kg ${btn('刪除|Delete',`removeItem('weights','${d}')`,'')}</div>`).join('')||t('新增兩天的體重即可看見趨勢。|Add two dates to see your trend.')}</div></div>
 <br><div class="panel"><div class="row"><h3>${t(utilities[2])}</h3>${btn('＋ 新增|＋ Add','logForm(0)','')}</div>
 ${(db.logs||[]).map(({i,date,kg,sets,reps},j)=>`<div class="line"><span>${date} · ${t(moves[i][2])}<br>${kg} kg · ${sets} × ${reps}</span>${btn('刪除|Delete',`removeItem('logs',${j})`,'')}</div>`).join('')||t('完成第一組訓練後，在這裡留下紀錄。|Log your first set here.')}</div>`
}
document.addEventListener('change',e=>{if(e.target.matches('.page input[type=date]')&&e.target.value&&e.target.validity.valid)$('#habits').innerHTML=habits(e.target.value)})
render()


