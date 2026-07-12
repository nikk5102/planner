const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const taskKey = (day, name) => `sde-planner-v3-day-${day}-${name}`;

function setupNav(){
 const btn = $('.menu-btn'); const links = $('.links');
 if(btn) btn.addEventListener('click',()=>links.classList.toggle('open'));
 const page = location.pathname.split('/').pop() || 'index.html';
 $$('.links a').forEach(a=>{ if(a.getAttribute('href')===page) a.classList.add('active') });
}
function taskListForDay(d){
 return [
  `Milestone done: ${d.milestone}`,
  `DSA concept studied: ${d.dsa}`,
  `Problem checklist completed: solve/revise today's ${d.problems.length} problem targets`,
  `Core subject completed: ${d.core}`,
  `English speaking done: ${d.english}`,
  `Project/Resume/HR done: ${d.project}`,
  'Night revision done: write 3 mistakes + update pending list'
 ];
}
function problemChecklistForDay(d){
 return d.problems.map((p,i)=>`Problem ${i+1}: ${p}`);
}
function cleanProblemName(text){
 return String(text).replace(/^Problem\s+\d+:\s*/i,'').trim();
}
function problemChecklistUrl(day, problem){
 return `days.html?day=${encodeURIComponent(day)}&problem=${encodeURIComponent(problem)}`;
}
function scrollToProblem(problem){
 if(!problem) return;
 const target = $$('.todo-row[data-problem]').find(row => row.dataset.problem === problem);
 if(target){
  target.classList.add('focus-row');
  target.scrollIntoView({behavior:'smooth', block:'center'});
  setTimeout(()=>target.classList.remove('focus-row'), 2500);
 }
}
function actualPlanDay(){
 const now = new Date();
 const start = new Date(plannerStart.year, plannerStart.monthIndex, plannerStart.date);
 start.setHours(0,0,0,0);
 const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
 const diff = Math.floor((today - start) / 86400000);
 if(diff < 0) return 1;
 if(diff > 29) return 30;
 return diff + 1;
}
function allChecklistForDay(d){ return [...taskListForDay(d), ...problemChecklistForDay(d)]; }
function isDone(day, text){ return localStorage.getItem(taskKey(day,text)) === '1'; }
function setDone(day, text, val){ localStorage.setItem(taskKey(day,text), val?'1':'0'); updateProgress(); }
function totalTasks(){ return days.reduce((a,d)=>a+allChecklistForDay(d).length,0); }
function doneTasks(){ return days.reduce((a,d)=>a+allChecklistForDay(d).filter(t=>isDone(d.day,t)).length,0); }
function updateProgress(){
 const total=totalTasks(); const done=doneTasks(); const pct=total?Math.round(done/total*100):0;
 $$('.progress-bar').forEach(b=>b.style.width=pct+'%');
 $$('.progress-text').forEach(t=>t.textContent=`${pct}% complete • ${done}/${total} tasks done`);
 const dayDone = days.filter(d=>allChecklistForDay(d).every(t=>isDone(d.day,t))).length;
 $$('.days-done').forEach(e=>e.textContent=dayDone);
 $$('.tasks-done').forEach(e=>e.textContent=done);
 $$('.problem-total').forEach(e=>e.textContent=days.reduce((a,d)=>a+d.problems.length,0));
}
function renderTimeline(el){
 if(!el) return;
 el.innerHTML=scheduleSlots.map(([time,title,desc],i)=>`<div class="slot"><div class="time">${time}</div><div><h4>${title}</h4><p>${desc}</p></div><span class="badge">${i+1}</span></div>`).join('');
}
function dayCard(d){
 const done = allChecklistForDay(d).filter(t=>isDone(d.day,t)).length;
 const total = allChecklistForDay(d).length;
 return `<article class="card day-card" data-day="${d.day}" data-week="${d.week}" data-theme="${d.theme.toLowerCase()}">
  <div class="day-top"><span class="badge dark">Day ${d.day}</span><span class="badge">Date ${d.date}</span></div>
  <h3>${d.theme}</h3><p class="mini"><b>Target:</b> ${d.milestone}</p><p class="mini"><b>Core:</b> ${d.core}</p>
  <div class="pill-list"><span class="badge green">Checklist only</span><span class="badge purple">8-12 hrs</span></div>
  <div class="progress-wrap" style="margin-top:14px"><div class="progress-bar" style="width:${Math.round(done/total*100)}%"></div></div><p class="progress-text">${done}/${total} tasks done</p>
 </article>`;
}
function renderDays(){
 const wrap=$('#daysGrid'); if(!wrap) return;
 const week=$('#weekFilter'); const search=$('#searchDay');
 function draw(){
  const w=week?week.value:'all'; const q=search?search.value.toLowerCase():'';
  const filtered=days.filter(d=>(w==='all'||d.week===w) && JSON.stringify(d).toLowerCase().includes(q));
  wrap.innerHTML=filtered.map(dayCard).join('');
  $$('.day-card',wrap).forEach(card=>card.addEventListener('click',()=>openDay(+card.dataset.day)));
 }
 week?.addEventListener('change',draw); search?.addEventListener('input',draw); draw();
}
function openDay(num, highlightProblem=null){
 const d=days.find(x=>x.day===num); if(!d) return;
 const modal=$('#dayModal'); const body=$('#modalBody'); if(!modal || !body) return;
 body.innerHTML=`<h2>Day ${d.day}: Date ${d.date} — ${d.theme}</h2><p class="sub">Complete the checklist only. No repeated list section, no extra confusion.</p>
 <div class="pill-list"><span class="badge dark">${d.week}</span><span class="badge green">Checklist mode</span></div>
 <div class="note-box"><b>Today target:</b> ${d.milestone}<br><b>Core:</b> ${d.core}</div>
 <h3 style="margin:18px 0 8px">Today's Main Checklist</h3>
 <div>${taskListForDay(d).map(t=>todoRow(d.day,t)).join('')}</div>
 <h3 style="margin:18px 0 8px">Today's Problem Checklist</h3>
 <div>${problemChecklistForDay(d).map(t=>todoRow(d.day,t,{isProblem:true})).join('')}</div>`;
 modal.classList.add('open');
 $$('.todo-row input',body).forEach(input=>input.addEventListener('change',e=>{
  setDone(+e.target.dataset.day,e.target.dataset.task,e.target.checked);
  e.target.closest('.todo-row').classList.toggle('completed',e.target.checked);
 }));
 if(highlightProblem) setTimeout(()=>scrollToProblem(highlightProblem), 80);
}
function todoRow(day,t,options={}){
 const done=isDone(day,t);
 const safeTask = String(t).replace(/"/g,'&quot;');
 const problemName = options.isProblem ? cleanProblemName(t) : '';
 const dataProblem = options.isProblem ? ` data-problem="${problemName.replace(/"/g,'&quot;')}"` : '';
 return `<div class="todo-row ${done?'completed':''}"${dataProblem}><input class="check" type="checkbox" data-day="${day}" data-task="${safeTask}" ${done?'checked':''}><label>${t}</label></div>`
}
function setupModal(){
 const modal=$('#dayModal'); if(!modal) return;
 $('.close',modal).addEventListener('click',()=>modal.classList.remove('open'));
 modal.addEventListener('click',e=>{if(e.target===modal) modal.classList.remove('open')});
}
function renderToday(){
 const box=$('#todayBox'); if(!box) return;
 const selectedDay = actualPlanDay();
 const d=days.find(x=>x.day===selectedDay)||days[0];
 box.innerHTML=`<div class="note-box"><b>Auto today:</b> Date ${d.date} = Day ${d.day}</div>` + dayCard(d) + `<button class="btn gold" onclick="openDay(${d.day})" style="width:100%;justify-content:center;margin-top:12px">Open Today Checklist</button>`;
}
function renderCore(){
 const wrap=$('#coreGrid'); if(!wrap) return;
 wrap.innerHTML=coreNotes.map(c=>`<article class="card panel"><h3>${c.subject}</h3><div class="pill-list">${c.topics.map(t=>`<span class="badge">${t}</span>`).join('')}</div></article>`).join('');
}
function renderEnglish(){
 const wrap=$('#englishTable'); if(!wrap) return;
 wrap.innerHTML=`<table class="table"><thead><tr><th>Day</th><th>Date</th><th>Speaking Topic</th><th>Practice Formula</th></tr></thead><tbody>${englishTopics.map(e=>`<tr><td>Day ${e.day}</td><td>Date ${e.date}</td><td>${e.topic}</td><td>I will explain this in three parts: first, second, finally.</td></tr>`).join('')}</tbody></table>`;
}
function renderProgressPage(){
 const wrap=$('#progressList'); if(!wrap) return;
 wrap.innerHTML=days.map(d=>{
  const tasks=allChecklistForDay(d); const done=tasks.filter(t=>isDone(d.day,t)).length;
  return `<article class="card panel"><div class="day-top"><h3>Day ${d.day}: ${d.theme}</h3><span class="badge">${done}/${tasks.length}</span></div><p class="mini">${d.milestone}</p><div class="progress-wrap"><div class="progress-bar" style="width:${Math.round(done/tasks.length*100)}%"></div></div><button class="btn secondary" onclick="openDay(${d.day})" style="margin-top:12px">Update checklist</button></article>`;
 }).join('');
}
function renderStriver(){
 const all=$('#allProblemsTable');
 if(all) all.innerHTML=days.map(d=>`<article class="card panel" style="margin-bottom:16px"><div class="day-top"><h3>Day ${d.day}: ${d.theme}</h3><span class="badge">Date ${d.date}</span></div><p class="mini">${d.milestone}</p><div>${problemChecklistForDay(d).map(t=>{const name=cleanProblemName(t); return `<a class="todo-row static-check problem-link" href="${problemChecklistUrl(d.day,name)}"><input type="checkbox" disabled><label>${t}</label><span class="open-tag">Open checklist</span></a>`}).join('')}</div></article>`).join('');
}
function resetAll(){
 if(confirm('Reset all progress?')){ Object.keys(localStorage).filter(k=>k.startsWith('sde-planner-v3-day')).forEach(k=>localStorage.removeItem(k)); location.reload(); }
}
function openDeepLinkedChecklist(){
 const params = new URLSearchParams(location.search);
 const day = Number(params.get('day'));
 const problem = params.get('problem');
 if(day && days.some(d=>d.day===day)){
  setTimeout(()=>openDay(day, problem), 120);
 }
}
function init(){ setupNav(); renderTimeline($('#timeline')); renderDays(); renderToday(); renderCore(); renderEnglish(); renderProgressPage(); renderStriver(); setupModal(); updateProgress(); openDeepLinkedChecklist(); }
document.addEventListener('DOMContentLoaded',init);
