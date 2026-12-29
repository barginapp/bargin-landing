(function(){
var U=navigator.userAgent,I=/iPhone|iPad|iPod/i.test(U)||(/Macintosh/.test(U)&&'ontouchend' in document);
if(I&&!APPSTORE)document.body.classList.add('ios');
if(!I&&!/Android/i.test(U))document.body.classList.add('desk');
if(I&&APPSTORE)document.querySelectorAll('[data-get]').forEach(function(a){a.href=APPSTORE;a.textContent=a.textContent.replace('Get it on Google Play','Download on the App Store')});
document.querySelectorAll('form.wl').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var s=f.nextElementSibling,b=f.querySelector('button'),m=f.email.value.trim();if(m.indexOf('@')<1){s.textContent='Enter a valid email address.';return}
b.disabled=true;s.textContent='Adding you…';
fetch('https://pdqkjaeirgewekemptdb.supabase.co/functions/v1/join-waitlist',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({email:m,company:f.company.value,source:'landing_page'})})
.then(function(r){return r.json().then(function(d){return{o:r.ok&&d&&d.status==='ok',d:d}})}).then(function(r){b.disabled=false;s.textContent=r.o?'You’re on the list. We’ll email you when the iPhone app is out.':(r.d&&r.d.error)||'That didn’t work. Please try again.';if(r.o)f.reset()})
.catch(function(){b.disabled=false;s.textContent='That didn’t work. Check your connection and try again.'})})});
var R=document.getElementById('offer');if(R){var G=function(x){return'£'+Math.abs(x).toFixed(2)},T=function(i,t){document.getElementById(i).textContent=t},W=function(){var p=+R.value,q=Math.round((11.41-1.05*p)*100)/100;
T('oprice',G(p));T('oprofit',(q<0?'−':'+')+G(q));T('oword',p>=12?'At the asking price':'At this offer');T('osub',q<0?'potential loss':'potential profit');document.getElementById('obox').style.background=q<0?'var(--loss)':'var(--mint)';R.style.setProperty('--p',(p-4)/8*100+'%')};R.addEventListener('input',W);W()}
var V=document.querySelector('.vid video');if(V&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver(function(e){e[0].isIntersecting?V.play().catch(function(){}):V.pause()},{threshold:.4}).observe(V);else if(V)V.controls=true;
})();
