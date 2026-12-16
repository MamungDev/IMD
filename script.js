const products={
  peppermint:{name:'Peppermint Cocoa',kicker:'THE WINTER CLASSIC',description:'A deep, velvety chocolate made with a refreshing note of peppermint, then finished with a generous cloud of softly whipped cream. Familiar, with a little extra merry.',image:'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1100&q=88',alt:'Peppermint cocoa finished with whipped cream'},
  gingerbread:{name:'Gingerbread Latte',kicker:'A LITTLE SPICE',description:'Our signature espresso meets warm gingerbread spices and silky steamed milk. The kind of cozy that stays with you long after the last sip.',image:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1100&q=88',alt:'A warm gingerbread latte with a soft milk finish'},
  berry:{name:'Winter Berry Cream',kicker:'A BRIGHT LITTLE TWIST',description:'A playful seasonal sip with a bright berry lift and a silky cream finish. A little unexpected, a little celebratory, and very much for this time of year.',image:'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1100&q=88',alt:'A festive creamy berry drink'}
};
const modal=document.querySelector('.modal');
const modalTitle=document.querySelector('#modal-title');
const modalDescription=document.querySelector('.modal-description');
const modalImage=document.querySelector('.modal-image img');
function openModal(key){const p=products[key];if(!p)return;modalTitle.textContent=p.name;modalDescription.textContent=p.description;modalImage.src=p.image;modalImage.alt=p.alt;document.querySelector('.modal-kicker').textContent=p.kicker;modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.querySelector('.modal-close').focus()}
function closeModal(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>openModal(button.dataset.open)));
document.querySelectorAll('.product-photo').forEach((button,index)=>button.addEventListener('click',()=>openModal(['peppermint','gingerbread','berry'][index])));
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',closeModal));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('is-open'))closeModal()});
const menuToggle=document.querySelector('.menu-toggle');
const mainNav=document.querySelector('.main-nav');
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');mainNav.classList.toggle('is-open',open)});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation')}));
