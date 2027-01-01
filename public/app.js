const paper = {
  "id": "002",
  "folder": "bio-stats1",
  "field": "Biostatistics + survival analysis",
  "title": "First events",
  "question": "How much does a missing transplant code change the reported risk of death before transplant?",
  "dataset": "Mayo PBC cohort",
  "sample": "418 participants",
  "unit": "First events",
  "method": "Competing risks",
  "code": "B",
  "idea": [
    [
      "The reporting decision",
      "A registry team receives an extract in which some transplants appear as administrative censoring. For a report of death before transplant, transplantation removes the possibility of that first event. An analyst needs to know which time horizons warrant a coding review."
    ],
    [
      "What is already known",
      "The distinction between cumulative incidence and a Kaplan–Meier complement is established [B2, B3]. SAVVY documented practical differences across trial analyses [B4, B5]. Missing or misclassified event types have their own literature [B6]. This pilot treats a lost transplant code as censoring at the recorded exit time."
    ],
    [
      "A candidate research gap",
      "Can a simple combination of absolute discrepancy, remaining risk set and uncertainty prioritize which registry extracts deserve manual adjudication? The missing evidence is usefulness under a real audit budget, across sites with differing data quality. The display alone cannot establish novelty or utility."
    ],
    [
      "How to investigate",
      "Start with the complete public cohort [B1]. Reduce the fraction of transplant event weight retained at each exit. Inspect the first supported year crossing a chosen margin, then tighten the risk-set floor. The trial subset is nested and is useful for sensitivity analysis only."
    ],
    [
      "Interpret responsibly",
      "The target is a descriptive first-event probability in a historical cohort. Death after transplant is outside the endpoint. An apparent gap is neither a treatment effect nor evidence of real miscoding. Do not use this tool for personal prognosis, allocation or treatment decisions."
    ]
  ],
  "thesis": [
    [
      "Proposed MSc · Auditing first-event reports",
      "Test whether a sensitivity-based review queue reduces missed material reporting errors by at least 20% relative to a queue ranked by transplant frequency, at an equal 20% review budget. Define material as at least one percentage point at a preselected horizon. The thresholds are illustrative and need agreement from data stewards."
    ],
    [
      "Design without oracle leakage",
      "Unit: site × reporting period. Obtain de-identified paired raw and adjudicated extracts with governance approval. Derive feasible error bounds from a separate training audit and observable exit codes. Hide true event labels from the queue. Lock one horizon before evaluation. Rank using the largest plausible gap above a risk-set floor. Compare with random review and prevalence ranking. The current complete-label perturbation is only a feasibility check."
    ],
    [
      "Primary analysis",
      "Count adjudication-confirmed material errors left unreviewed per 100 eligible extracts. Estimate paired relative reduction with sites resampled as clusters. Require a lower one-sided 95% bound above 20% on held-out sites. Report absolute differences if the comparator misses zero. Include unsupported horizons in a separate mandatory-review queue and charge its costs. Assess how exclusions change total workload."
    ],
    [
      "Feasibility and robustness",
      "In a planning simulation vary site size, baseline error prevalence, within-site correlation and preferential miscoding over time. Choose site count for 80% power at a meaningful alternative and check type I error under the boundary null. Without independent sites limit the MSc to method verification and simulation. Separate this from prospective deployment claims."
    ],
    [
      "Proposed PhD · Partial identification under incomplete event capture",
      "Derive bounds for cumulative incidence when a time-dependent fraction of censored exits may be unlabelled competing events. Incorporate interval constraints from a validation sample. Study sharpness and simultaneous uncertainty over time with dependent censoring. Benchmark against missing-event methods [B6] and an adjudicated registry, then evaluate generalization to a second disease area."
    ],
    [
      "Deliverables",
      "Months 1–2: estimand specification and literature matrix. Months 3–5: simulation engine and validated reference fixtures. Months 6–9: external audit if approved, sensitivity report and reproducible R package. A reviewer study needs its own ethics and privacy assessment."
    ]
  ],
  "knowledge": [
    [
      "Cohort and time origin · [B1]",
      "Registration starts follow-up. In survival::pbc, status 0 means censored, 1 transplant, 2 death. The 418 records comprise 312 randomized participants and 106 additional cases. The full historical data contain 161 deaths, 25 transplants and 232 censorings. One displayed year is 365 days. There are no treatment comparisons."
    ],
    [
      "Estimator · [B2, B3]",
      "At exit day u, let Y be those at risk just before u, D deaths and T transplants. Begin S = 1, F = 0. Add S × D/Y to F using pre-exit survival. Then multiply S by 1 − (D + (1 − q)T)/Y. All exits leave the next risk set. Tied failures use a common denominator before same-day censoring."
    ],
    [
      "Stress model",
      "At q = 0, F is the Aalen–Johansen death cumulative incidence. At q = 1, F equals one minus Kaplan–Meier with transplants censored. Intermediate q downweights transplant events uniformly, preserving exit dates. This deterministic sensitivity curve is neither an estimate of coding error nor a patient-level random deletion experiment."
    ],
    [
      "Mathematical check",
      "Condition on the complete history and preserve all exit dates. Suppose each transplant code independently becomes censoring with probability q. Then each risk denominator stays fixed. The survival factors at different days depend on disjoint independent masks, so the expectation of their product equals the product of their expectations. The fractional curve is therefore the expected recoded curve under this mechanism. tools/masking.R verifies all eight patterns in a tied toy sample. Correlated omissions can break the identity."
    ],
    [
      "Audit rule",
      "At each annual horizon calculate 100 × (scenario − reference). Mark sparse risk sets first, then flag gaps at or above the selected margin. First crossing scans supported years up to the chosen horizon. This is an exploratory review rule. Repeated scanning cannot support a pointwise significance claim."
    ],
    [
      "Uncertainty and assumptions",
      "Two thousand paired participant bootstrap samples per cohort, seed 1701, supply pointwise percentile ranges for the reference and gap. Both estimates use the same resampled people. Exclude replicates lacking horizon support. Independent censoring for the reference is an assumption. Informative follow-up or nonuniform coding loss can change results."
    ],
    [
      "Reproduce",
      "tools/pbc.R checks both endpoints against survival::survfit for two cohorts at ten horizons to tolerance 1e−10. Only annual summaries are bundled. The Python endpoint filters that grid and computes the margin, sparse flag and first crossing live. The main cohort and trial subset overlap."
    ]
  ],
  "future": [
    [
      "01 · Verify difficult cases",
      "The tied-event fixture checks the masking identity. Add competing events only and a nearly empty risk set. Compare with a second statistical package. Check bootstrap coverage under known event processes before offering inferential labels."
    ],
    [
      "02 · Replace uniform masking",
      "Simulate time-varying and subgroup-dependent missing codes. Evaluate loss of whole exit dates separately. A disagreement between fractional and discrete masking is a limitation to report, not a reason to select the better-looking result."
    ],
    [
      "03 · Find a legitimate audit partner",
      "Obtain agreements for paired extracts and a separate reference adjudication. Specify access controls, small-cell suppression and retention. Do not upload identifiable files to this demonstration."
    ],
    [
      "04 · Test usefulness",
      "Blind reviewers to the adjudicated result, randomize report order and measure missed discrepancies and review time at fixed cost. Stop if sparse flags disproportionately suppress smaller sites. Publish an R validation kit and an auditable report schema."
    ]
  ],
  "refs": [
    [
      "R survival · dataset documentation",
      "Mayo Clinic Primary Biliary Cholangitis Data",
      "https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html",
      "Data · Description and format define cohort selection, exit time and status encoding. Computations used survival 3.8-6."
    ],
    [
      "P. Austin, D. Lee & J. Fine · Circulation, 2016",
      "Introduction to the Analysis of Survival Data in the Presence of Competing Risks",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/",
      "Estimand · Explains why competing events matter for absolute probability."
    ],
    [
      "R survivalVignettes · methods tutorial",
      "Competing Risks and Multistate Models",
      "https://cran.r-project.org/web/packages/survivalVignettes/vignettes/tutorial.html",
      "Implementation · Independent reference for state occupation probabilities and cumulative incidence."
    ],
    [
      "R. Stegherr et al. · Trials, 2021",
      "SAVVY — estimation of adverse event risks",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/",
      "Empirical study · Compared estimators in 17 trials. Adverse events differ from this historical liver cohort."
    ],
    [
      "K. Rufibach et al. · Trials, 2024",
      "SAVVY: summary of findings and assessment of existing guidelines",
      "https://pubmed.ncbi.nlm.nih.gov/38822392/",
      "Synthesis · Reporting implications and estimator choice. Does not validate this audit threshold."
    ],
    [
      "Current Epidemiology Reports · 2018 · PMID 30386717",
      "Missingness in the Setting of Competing Risks: from missing values to missing potential outcomes",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6205187/",
      "Review · Missing event type and misclassification approaches. The fractional path here is a stress test."
    ]
  ],
  "map": [
    [
      "references",
      "Evidence",
      "Mayo PBC cohort · 418 participants"
    ],
    [
      "knowledge",
      "Method",
      "Competing risks"
    ],
    [
      "poc",
      "Perturbation",
      "Recode transplant weight as censored"
    ],
    [
      "idea",
      "Decision",
      "Which reports need coding review?"
    ],
    [
      "thesis",
      "Test",
      "Audit budget and missed discrepancies"
    ],
    [
      "future",
      "Unresolved",
      "Access to adjudicated external registries"
    ]
  ]
}
const main=document.querySelector('main')
const id = 'events'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`
const path=(arr,x,y)=>arr.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('')
const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const opts=(vals,suffix='')=>vals.map(v=>[v,v+suffix])
const controls={
 events:[
 ['group','Cohort',[['all','All · 418'],['trial','Trial · 312']]],
 ['year','Horizon',opts([8,1,2,3,4,5,6,7,9,10],' yr')],
 ['masked','Transplants censored',opts([100,75,50,25,0],'%')],
 ['tolerance','Review margin',opts([1,0.5,2,3],' pp')],
 ['minimum','Risk-set floor',opts([50,25,100])]]
}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=eventPanel(data)+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>chart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
function eventPanel({current:c,rows,first,parameters:p}){
 return metrics([['Reference risk',pct(c.aj,2),'Aalen–Johansen'],['Scenario risk',pct(c.scenario,2),p.masked===100?'1 − Kaplan–Meier':p.masked+'% censor weight'],['Difference',c.gap_pp.toFixed(2)+' pp','Percentage points'],['At risk',c.risk+' / '+c.n,'Just before year '+p.year]])+
 figure('Coding sensitivity',[['gap','Risk gap'],['risk','Cumulative incidence']])+
 `<aside class="notice"><b>${c.flag} · Year ${p.year}</b> ${c.flag==='Sparse'?'Too few participants remain to apply this review rule. ':''}Pointwise 95% paired bootstrap range for the gap is ${(100*c.lo).toFixed(2)} to ${(100*c.hi).toFixed(2)} pp (${c.valid} replicates). ${first?'First supported crossing by this horizon is year '+first+'.':'No supported crossing by this horizon.'} The margin is an exploratory audit setting, not a clinical cutoff.</aside>`+
 table('Annual estimates · all horizons',['Year','At risk','Deaths','Transplants','Reference','Scenario','Gap (pp)','Audit'],rows.map(r=>[r.year===p.year?'→ '+r.year:r.year,r.risk,r.deaths,r.transplants,pct(r.aj,2),pct(r.scenario,2),r.gap_pp.toFixed(2),r.flag]))+
 `<p class="note">Historical PBC cohort [B1]. Event counts are cumulative and reflect the original data. Partial censoring weights are hypothetical. R computes the annual summaries and bootstrap ranges offline. Review flags update locally. Research use only. ${link(id,'references','Sources ↗')}</p>`
}

function chart({rows,parameters:p},mode){
 const area=document.querySelector('#plot'),mobile=area.offsetWidth<560
 const W=mobile?400:1050,H=mobile?275:290,l=50,r=W-23,top=18,b=H-37
 const green='#126457',blue='#3c60b4',orange='#bd501d',grey='#646d73'
 const x=i=>l+(r-l)*i/(rows.length-1)
 const gap=mode==='gap'
 const key=k=>rows.map(z=>z[k])
 const max=gap?Math.max(p.tolerance,...key('hi').map(t=>t*100),.2)*1.18:.7
 const min=0
 const y=v=>b-(b-top)*(v-min)/(max-min)
 const fmt=v=>gap?v.toFixed(1)+' pp':pct(v,0)
 let svg='',legend=[]
 for(let j=0;j<=4;j++){
  const v=min+(max-min)*j/4,yy=y(v)
  svg+=`<path d="M${l} ${yy}H${r}" stroke="#e3e6df"/><text x="${l-8}" y="${yy+4}" text-anchor="end">${fmt(v)}</text>`
 }
 const ticks=[0,2,4,6,8,9]
 for(const i of ticks)svg+=`<text x="${x(i)}" y="${b+24}" text-anchor="middle">${'Y'+rows[i].year}</text>`
 function line(arr,color,label,dashed=false){
  const start=arr.findIndex(v=>v!==null)
  svg+=`<path d="${path(arr.slice(start),i=>x(start+i),y)}" stroke="${color}" stroke-width="${dashed?1.6:2}" fill="none" ${dashed?'stroke-dasharray="6 4"':''}/>`
  legend.push([color,label])
 }
 function band(lo,hi,label){
  const points=[...hi.map((v,i)=>x(i)+','+y(v)),...lo.map((v,i)=>x(i)+','+y(v)).reverse()]
  svg+='<polygon points="'+points.join(' ')+'" fill="#bce2d9" opacity=".69"/>'
  legend.push(['#8ecdbd',label])
 }
 let info
 if(gap){
  band(key('lo').map(v=>100*v),key('hi').map(v=>100*v),'95% pointwise range')
  line(key('gap_pp'),green,'Risk gap')
  line(rows.map(()=>p.tolerance),orange,'Review margin',true)
 }else{
  band(key('aj_lo'),key('aj_hi'),'95% reference range')
  line(key('aj'),green,'Reference')
  line(key('scenario'),orange,'Scenario',true)
 }
  info=z=>'Year '+z.year+' · Reference '+pct(z.aj,2)+' · Scenario '+pct(z.scenario,2)+' · Gap '+z.gap_pp.toFixed(2)+' pp · '+z.flag
  svg+=`<circle cx="${x(p.year-1)}" cy="${y(rows[p.year-1][gap?'gap_pp':'scenario'])}" r="5" fill="${gap?green:orange}"/>`
 area.innerHTML=`<div class="legend">${legend.map(([c,t])=>'<span><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="'+c+'"/></svg>'+t+'</span>').join('')}</div>
 <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${document.querySelector('#view').selectedOptions[0].text}"><g>${svg}</g><line id="cursor" y1="${top}" y2="${b}" stroke="#314c46" stroke-dasharray="2 3"/></svg>
 <input aria-label="Inspect chart observations" type="range" min="0" max="${rows.length-1}"><output></output>`
 const slider=area.querySelector('input'),graph=area.querySelector('.chart')
 function inspect(i){
  slider.value=i
  const line=area.querySelector('#cursor')
  line.setAttribute('x1',x(i));line.setAttribute('x2',x(i))
  area.querySelector('output').textContent=info(rows[i])
 }
 inspect(p.year-1)
 slider.oninput=()=>inspect(+slider.value)
 graph.onpointermove=graph.onclick=e=>{
  const rect=graph.getBoundingClientRect()
  inspect(Math.min(rows.length-1,Math.max(0,Math.round(((e.clientX-rect.left)*W/rect.width-l)/(r-l)*(rows.length-1)))))
 }
}
document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()
