(function(){
var M=window.MSGS,W=1100,H=300,L=52,B=34,T=10,max=1.2,bw=(W-L)/M.length,y=function(v){return T+(H-B-T)*(1-v/max)};
var narrow=innerWidth<700;if(narrow){W=560;L=70;H=340;B=44;bw=(W-L)/M.length}
var s='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Cost per conversation for 40 campaigns, from $0.02 to $1.11">';
[0,.25,.5,.75,1].forEach(function(v){s+='<line x1="'+L+'" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="'+(v?'#C3CDD0':'#14283A')+'"/><text x="'+(L-8)+'" y="'+(y(v)+4)+'" text-anchor="end">$'+v.toFixed(2)+'</text>'});
M.forEach(function(m,i){var x=L+i*bw+1,w=bw-2,h=Math.max(2,y(0)-y(m[0])),r=Math.min(4,h,w/2),t=y(0)-h;
s+='<g data-i="'+i+'"><rect class="hit" x="'+(x-1)+'" y="'+T+'" width="'+bw+'" height="'+(H-B-T)+'"/><path class="b" d="M'+x+' '+y(0)+'V'+(t+r)+'q0-'+r+' '+r+'-'+r+'h'+(w-2*r)+'q'+r+' 0 '+r+' '+r+'V'+y(0)+'z"/></g>'});
s+='<text x="'+L+'" y="'+(H-8)+'">Cheapest: $0.02</text><text x="'+W+'" y="'+(H-8)+'" text-anchor="end">Most expensive: $1.11</text></svg>';
var c=document.getElementById('chart'),tip=document.getElementById('tip');c.insertAdjacentHTML('beforeend',s);
function show(e){var g=e.target.closest('g[data-i]');if(!g){tip.hidden=true;return}var m=M[g.dataset.i],b=g.getBoundingClientRect(),p=c.getBoundingClientRect();
tip.textContent='$'+m[0].toFixed(2)+' each: '+m[1]+(m[1]==1?' conversation':' conversations')+' for $'+m[2].toFixed(2);tip.hidden=false;
tip.style.left=Math.max(0,Math.min(b.left-p.left-100,p.width-tip.offsetWidth))+'px'}
c.addEventListener('pointermove',show);c.addEventListener('pointerdown',show);c.addEventListener('pointerleave',function(){tip.hidden=true});
var $=function(i){return document.getElementById(i)},n=function(i){return Math.max(0,parseFloat($(i).value)||0)},f=function(v){return(v<0?'-$':'$')+Math.abs(Math.round(v)).toLocaleString('en-US')};
function calc(){var pc=function(i){return Math.min(100,n(i))/100},leads=n('cpl')?Math.round(n('spend')/n('cpl')):0,est=Math.round(leads*pc('book')*10)/10,jobs=Math.round(est*pc('win')*100)/100,rev=jobs*n('job'),cost=rev*pc('cost'),ads=n('spend')+n('fee');
$('o-leads').textContent=leads;$('o-est').textContent=est;$('o-jobs').textContent=jobs;$('o-note').textContent=jobs>0&&jobs<1?'Jobs are an average. At this rate, one job comes in about every '+(Math.round(10/jobs)/10)+' months. ':jobs?'Jobs are an average, so some months will bring more and some fewer. ':'';$('o-rev').textContent=f(rev);$('o-cost').textContent=f(-cost).replace('-$0','$0');$('o-ads').textContent=f(-ads);$('o-left').textContent=f(rev-cost-ads)}
$('calc').addEventListener('input',calc);calc();
})();
