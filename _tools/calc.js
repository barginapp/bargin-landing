(function(){
var M=document.getElementById('calc').dataset.mode,$=function(i){return document.getElementById(i)};
function v(i){var e=$(i);if(!e)return 0;var x=parseFloat(String(e.value).replace(/[^0-9.]/g,''));return isFinite(x)?x:0}
function r(x){return Math.round(x*100)/100}
function m(x){return(x<0?'−':'')+'£'+Math.abs(x).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function pick(n){var e=document.querySelector('input[name='+n+']:checked');return e?e.value:'vinted'}
function rate(b){return b==='vinted'?[.05,.7]:b==='depop'?[.05,1]:[0,0]}
var touched=false;
function sellFee(s,sale){if(s==='depop')return sale>0?r((sale+v('bpost'))*.029+.3+($('boost')&&$('boost').checked?sale*.12:0)):0;if(s==='other')return sale>0?r(sale*v('pct')/100+v('fix')):0;return 0}
function show(i,t){var e=$(i);if(e)e.textContent=t;if((i==='big'||i==='word')&&$('m'+i))$('m'+i).textContent=t}
function go(){
 var b=pick('buy'),s=pick('sell'),sale=v('sale'),fee=sellFee(s,sale),k=rate(b);
 if($('dep'))$('dep').hidden=s!=='depop';if($('oth'))$('oth').hidden=s!=='other';
 var take=r(sale-fee-v('pout'));
 if(M==='offer'){
  var max=Math.max(0,Math.floor((take-v('want')-v('pin')-k[1])/(1+k[0])*2)/2),bf=max>0?r(max*k[0]+k[1]):0,tot=max>0?r(max+bf+v('pin')):0;
  show('big',m(max));show('word',max>0?'Most you should pay':'No offer works');
  show('sub',max>0?'and still make '+m(r(take-tot)):'There’s no price that makes this work');
  show('lfee',m(bf));show('lpin',m(max>0?v('pin'):0));show('ltot',m(tot));show('ltake',m(take));
  $('out').className='out'+(max>0?'':' bad');return}
 var price=v('price');if(!touched)$('bfee').value=(price>0?r(price*k[0]+k[1]):0).toFixed(2);
 var cost=r(price+v('bfee')+v('pin')),p=r(take-cost),roi=cost>0?Math.round(p/cost*100):0;
 show('big',(p>=0?'+':'')+m(p));show('word',p<0?'Potential loss':'Potential profit');
 show('sub',cost>0?roi+'% return on '+m(cost):'Enter what you’d pay');
 show('lcost',m(cost));show('lsale',m(sale));show('lsf',m(fee));show('lpo',m(v('pout')));show('ltake',m(take));
 $('out').className='out'+(p<0?' bad':'')
}
document.addEventListener('input',function(e){if(e.target.id==='bfee')touched=true;if(e.target.name==='buy'||e.target.id==='price')touched=false;go()});go();
})();
