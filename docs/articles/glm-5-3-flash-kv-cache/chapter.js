/* GLM Notes: offline-capable native HTML interactions. */
(function init(d){
  "use strict";
  const el=id=>d.getElementById(id);
  const number=id=>Number(el(id).value);
  const out=(id,v)=>{el(id).textContent=String(v)};
  const width=(id,v)=>{el(id).style.width=v+"%"};
  const bind=(ids,fn)=>{ids.forEach(id=>el(id).addEventListener("input",fn));fn()};
  const values=(id,vs,prec=2)=>{el(id).querySelectorAll("span").forEach((s,i)=>s.textContent=Number(vs[i]).toFixed(prec))};
  const full=i=>i<3||(i-2)%4===0;
  if(el("gqa-heads")) bind(["gqa-heads"],()=>{let h=number("gqa-heads");let m=el("gqa-matrix");m.style.setProperty("--cols",String(h*4));m.innerHTML=Array.from({length:16*h*4},(_,i)=>'<span class="'+(i%4<2?"key":"value")+'"></span>').join("");out("gqa-count",16*h*4);out("gqa-reduction",(100-h/4*100)+"%")});
  if(el("indexshare-layer")) bind(["indexshare-layer"],()=>{let n=number("indexshare-layer"),o=n;while(!full(o))o--;out("indexshare-num",n);out("indexshare-type",full(n)?"Full":"Shared");out("indexshare-owner","Layer "+o);out("indexshare-main","Layer "+n);el("indexshare-grid").querySelectorAll(".glm-layer-grid>span").forEach((s,i)=>{s.classList.toggle("glm-selected",i===n);s.classList.toggle("glm-owner",i===o)})});
  if(el("g52-n")) bind(["g52-n","g52-c","g52-r","g52-i","g52-l"],()=>{let n=number("g52-n")*1024;let c=n*78*512*number("g52-c")/1073741824,r=n*78*64*number("g52-r")/1073741824,i=n*number("g52-l")*128*number("g52-i")/1073741824,t=c+r+i;out("g52-total",t.toFixed(3)+" GiB");out("g52-index",i.toFixed(3)+" GiB");out("g52-detail","C "+c.toFixed(3)+" GiB · RoPE "+r.toFixed(3)+" GiB · Indexer "+i.toFixed(3)+" GiB");width("g52-cbar",100*c/t);width("g52-rbar",100*r/t);width("g52-ibar",100*i/t)});
  if(el("kda-q")) bind(["kda-q"],()=>{let q=number("kda-q");out("kda-q-val",q.toFixed(1));values("kda-query-vector",[q,1-q],1);values("kda-query-out",[1+5*q,3],1);el("kda-query-state").querySelectorAll("span").forEach((s,i)=>s.style.opacity=String(.35+.65*(i<2?q:1-q)))});
  if(el("kda-a1")){
    const update=()=>{let a=number("kda-a1"),b=number("kda-a2"),beta=number("kda-beta"),m=[2*a,a,b,3*b],delta=[(4-m[0])*beta,(2-m[1])*beta,0,0];["a1","a2","beta"].forEach((id,i)=>out("kda-"+id+"-val",Math.round([a,b,beta][i]*100)+"%"));values("kda-decayed",m);values("kda-delta",delta);values("kda-updated",m.map((v,i)=>v+delta[i]))};
    bind(["kda-a1","kda-a2","kda-beta"],update);el("kda-reset").addEventListener("click",()=>{el("kda-a1").value=".5";el("kda-a2").value=".9";el("kda-beta").value=".5";update()});
  }
  if(el("kda-ctx")) bind(["kda-ctx"],()=>{let m=number("kda-ctx")*1024*576*2/1048576,s=4,base=Math.max(m,s);out("kda-mla-size",Number(m.toFixed(3))+" MiB");out("kda-ratio",(m/s).toFixed(2)+"×");width("kda-mla-bar",m/base*100);width("kda-state-bar",s/base*100)});
  if(el("pool-a")){
    const update=changed=>{let a=number("pool-a"),b=number("pool-b");if(a===b){if(changed==="pool-b"){a=(b+1)%4;el("pool-a").value=String(a)}else{b=(a+1)%4;el("pool-b").value=String(b)}}let selected=[a,b];el("pool-demo").querySelectorAll("[data-pool]").forEach(s=>{let yes=selected.includes(Number(s.dataset.pool));s.classList.toggle("latent",yes);s.classList.toggle("faded",!yes)});let list=[];el("pool-demo").querySelectorAll("[data-token]").forEach(s=>{let t=Number(s.dataset.token),yes=selected.includes(Math.floor(t/4));s.classList.toggle("key",yes);s.classList.toggle("faded",!yes);if(yes)list.push("T"+(t+1))});out("pool-selected",list.join("、"))};
    ["pool-a","pool-b"].forEach(id=>el(id).addEventListener("input",()=>update(id)));update("pool-a");
  }
  if(el("tail-n")) bind(["tail-n"],()=>{let n=number("tail-n"),complete=Math.floor(n/4),tail=n%4;out("tail-n-out",n);out("tail-summary",complete+" 个完整 Pool；"+tail+" 个尾部 Token");el("tail-demo").querySelectorAll("[data-tail-token]").forEach(s=>{let t=Number(s.dataset.tailToken),c=Math.floor(t/4)<complete?"state":t<n?"latent":"faded";s.className=c});el("tail-demo").querySelectorAll("[data-tail-pool]").forEach(s=>{let p=Number(s.dataset.tailPool),c=p<complete?"state":p===complete&&tail?"latent":"faded";s.className="glm-node "+c;s.textContent=c==="state"?"完成":c==="latent"?"Tail":"未到达"})});
  if(el("g53-n")) bind(["g53-n"],()=>{let n=number("g53-n"),arr=[11*n,11*n/16,136,4.78125],t=arr.reduce((a,b)=>a+b,0);out("g53-total",(t/1024).toFixed(3)+" GiB");out("g53-dsa",(100*(arr[0]+arr[1])/t).toFixed(1)+"%");arr.forEach((v,i)=>{out("g53-value-"+i,v.toFixed(2)+" MiB");out("g53-pct-"+i,(100*v/t).toFixed(1)+"%");width("g53-bar-"+i,100*v/t)});let x=56+559*n/1024,y=212-arr[0]/1024*15;el("g53-chart-line").setAttribute("d","M"+x+" 22V212");el("g53-chart-point").setAttribute("cx",x);el("g53-chart-point").setAttribute("cy",y)});
})(document);
