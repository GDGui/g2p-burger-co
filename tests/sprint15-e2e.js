(async () => {
 const checks = [], errors = [];
 const check = (name, value) => { checks.push({name, ok:!!value}); };
 const waitFor = async (fn, label) => { let start=Date.now(); while (!fn()) { if(Date.now()-start>5000) throw Error('Timeout: '+label); await new Promise(r=>setTimeout(r,20)); } return fn(); };
 const close = (dialog, action) => new Promise((resolve,reject)=>{ const timer=setTimeout(()=>reject(Error('Timeout close')),3000); dialog.addEventListener('close',()=>{clearTimeout(timer);resolve();},{once:true}); action(); });
 try {
 const {orderBag}=await import('./js/order-bag.js'); const {products}=await import('./js/catalog.js'); const {openPersonalize}=await import('./js/personalize-ui.js');
 orderBag.clear();
 const home=await waitFor(()=>document.querySelector('[data-favorite-add]'), 'Home'); home.click();
 let panel=await waitFor(()=>document.querySelector('.personalize-dialog[open]'),'Personalize Home');
 panel.querySelector('[data-submit]').click(); await waitFor(()=>!document.querySelector('.personalize-dialog[open]'),'adição Home');
 check('Home adiciona e badge', orderBag.snapshot().count===1 && document.querySelector('.header-bag-count').textContent==='1');
 await waitFor(()=>!document.querySelector('.personalize-dialog'),'fechamento Home');
 const openedBag=await waitFor(()=>document.querySelector('.order-bag[open]'),'sacola automática Home');
 check('sacola automática',openedBag.querySelector('.order-bag-item h3').textContent==='Classique Burger');
 await close(openedBag,()=>openedBag.close());
 const source=document.querySelector('.header-bag');
 for(const product of products) {
   openPersonalize(product.id,source); panel=document.querySelector('.personalize-dialog[open]');
   const {personalization}=await import('./js/personalization.js'); const rule=personalization[product.id];
   check('opções '+product.id, !!panel && panel.querySelectorAll('.personalize-essential').length===rule.essential.length && panel.querySelectorAll('.personalize-choice').length===rule.removable.length+rule.preferences.length && panel.querySelectorAll('.personalize-counter').length===rule.extras.length+1 && !!panel.querySelector('select')===!!rule.variants.length);
   await close(panel,()=>panel.close());
 }
 document.querySelector('.header-bag').click(); let bag=document.querySelector('.order-bag[open]');
 check('sacola e total',bag.querySelector('.order-bag-item') && bag.querySelector('footer strong').textContent.includes('38,00'));
 const edit=bag.querySelector('.order-bag-actions button'); await close(bag,()=>edit.click()); panel=document.querySelector('.personalize-dialog[open]');
 const plus=panel.querySelector('[aria-label="Aumentar Bacon"]'); for(let i=0;i<4;i++)plus.click(); check('limite e subtotal',plus.disabled && panel.querySelector('footer strong').textContent.includes('58,00'));
 panel.querySelector('[aria-label="Aumentar produto"]').click(); panel.querySelector('textarea').value='sem pressa'; panel.querySelector('textarea').dispatchEvent(new Event('input'));
 await close(panel,()=>panel.querySelector('[data-submit]').click()); bag=document.querySelector('.order-bag[open]');
 check('edição salva quantidade e total',orderBag.snapshot().count===2 && orderBag.snapshot().totalCents===11600 && orderBag.snapshot().items[0].notes==='sem pressa');
 bag.querySelector('[data-finish]').click(); let confirm=document.querySelector('.g2p-confirm[open]'); await close(confirm,()=>confirm.querySelector('button').click()); await Promise.resolve(); check('cancelamento preserva',orderBag.snapshot().count===2);
 bag.querySelector('[data-finish]').click(); confirm=document.querySelector('.g2p-confirm[open]'); await close(confirm,()=>confirm.querySelector('.g2p-confirm-primary').click()); await Promise.resolve();
 check('finalização explícita limpa e sucesso',orderBag.snapshot().count===0 && !!bag.querySelector('.order-bag-success') && document.querySelector('.header-bag-count').hidden);
 await close(bag,()=>bag.close());
 } catch(e) { errors.push(e.stack||String(e)); }
 return {checks,errors};
})()
