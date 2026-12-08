(async()=>{
 const checks=[];const check=(n,v)=>checks.push({name:n,ok:!!v});
 const close=(d,action)=>new Promise((r,j)=>{let t=setTimeout(()=>j(Error('timeout close')),3000);d.addEventListener('close',()=>{clearTimeout(t);r()},{once:true});action()});
 const wait=async f=>{let t=Date.now();while(!f()){if(Date.now()-t>4000)throw Error('timeout');await new Promise(r=>setTimeout(r,25))}};
 const {orderBag}=await import('./js/order-bag.js');const {originalConfiguration}=await import('./js/personalization.js');
 orderBag.clear();orderBag.add(originalConfiguration('classique'));orderBag.add(originalConfiguration('hazelnut'));
 document.querySelector('.header-bag').click();let bag=document.querySelector('.order-bag[open]');
 bag.querySelector('.order-bag-actions button:nth-child(2)').click();let confirm=document.querySelector('.g2p-confirm[open]');await close(confirm,()=>confirm.querySelector('button').click());await Promise.resolve();check('cancelar remoção',orderBag.snapshot().items.length===2);
 bag.querySelector('.order-bag-actions button:nth-child(2)').click();confirm=document.querySelector('.g2p-confirm[open]');await close(confirm,()=>confirm.querySelector('.g2p-confirm-primary').click());await wait(()=>orderBag.snapshot().items.length===1);check('remoção individual',orderBag.snapshot().items[0].productId==='hazelnut');
 bag.querySelector('.order-bag-clear').click();confirm=document.querySelector('.g2p-confirm[open]');await close(confirm,()=>confirm.querySelector('button').click());await Promise.resolve();check('cancelar esvaziar',orderBag.snapshot().count===1);
 bag.querySelector('.order-bag-clear').click();confirm=document.querySelector('.g2p-confirm[open]');await close(confirm,()=>confirm.querySelector('.g2p-confirm-primary').click());await wait(()=>orderBag.snapshot().count===0);check('esvaziar confirma',!!bag.querySelector('.order-bag-empty'));
 await close(bag,()=>bag.close());return checks;
})()
