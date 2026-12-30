// Contact and social buttons. The links themselves are set in products.js.
const ICON={
  whatsapp:`<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.6 19.6l-.5-.3-3.5.9.9-3.4-.3-.5A10.6 10.6 0 0 1 16 5.400z"/><path fill="#fff" d="M11.700 9.500c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.400-1.400 1.300-1.400 3.200s1.400 3.700 1.600 4c.2.200 2.700 4.300 6.700 5.900 3.300 1.300 4 1 4.700 1 .7-.1 2.300-.9 2.600-1.900.3-.9.3-1.700.2-1.900-.1-.2-.4-.3-.8-.5l-2.700-1.300c-.4-.1-.6-.2-.9.200l-1.200 1.500c-.2.300-.5.300-.8.100-.4-.2-1.700-.6-3.200-2-1.200-1-2-2.300-2.200-2.700-.2-.4 0-.6.200-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7z"/></svg>`,
  call:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M6.600 2.500l3 .1c.5 0 .9.4 1 .9l.6 3.300c.1.400-.1.800-.4 1.100L8.900 9.600a13 13 0 0 0 5.500 5.500l1.700-1.900c.3-.3.7-.5 1.100-.4l3.300.6c.5.1.9.5.9 1l.1 3c0 2-1.500 3.500-3.500 3.400C10.200 20.300 3.700 13.800 3.200 6 3.100 4 4.600 2.500 6.600 2.500z"/></svg>',
  enquiry:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-6l-5 4.500V17H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"/><path d="M7 8h10M7 12h6" stroke="#b34700" stroke-width="2" stroke-linecap="round"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M3 6.500l9 7 9-7"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M13.700 22v-8.200h2.900l.5-3.500h-3.400V8.100c0-1 .4-1.700 1.800-1.700h1.800V3.200C16.800 3.100 15.800 3 14.700 3c-2.700 0-4.500 1.600-4.500 4.600v2.700H7.200v3.500h3V22z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.200" fill="#fff" stroke="none"/></svg>'
};
{
const NAME={call:'Call',whatsapp:'WhatsApp',enquiry:'Enquiry',mail:'Email',facebook:'Facebook',instagram:'Instagram'};
const web=u=>/^https:\/\//.test(u)?u:'';
const wa=text=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const HREF={call:SITE.call&&'tel:'+SITE.call.replace(/[^+\d]/g,''),mail:SITE.mail&&'mailto:'+SITE.mail,facebook:web(SITE.facebook),instagram:web(SITE.instagram),whatsapp:wa(`Hello ${SITE.name}, I would like to know about your products.`)};
document.querySelectorAll('[data-links]').forEach(box=>{
  box.innerHTML=box.dataset.links.split(' ').map(k=>{
    const body=ICON[k]+('text' in box.dataset?`<span>${NAME[k]}</span>`:''),attr=`class="ln ${k}" data-l="${k}" title="${NAME[k]}" aria-label="${NAME[k]}"`;
    return HREF[k]?`<a ${attr} href="${esc(HREF[k])}"${/^https/.test(HREF[k])?' target="_blank" rel="noopener"':''}>${body}</a>`:`<button ${attr}>${body}</button>`;
  }).join('');
});
let t=0;const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(t);t=setTimeout(()=>$('toast').classList.remove('on'),2600);};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-l]');if(!b)return;b.dataset.l==='enquiry'?$('ask').showModal():toast(NAME[b.dataset.l]+' link to be added');});
$('ask-x').onclick=()=>$('ask').close();
$('ask').onclick=e=>{if(e.target===$('ask'))$('ask').close();};
$('ask-form').onsubmit=()=>{const v=i=>$(i).value.trim();window.open(wa([`Enquiry for ${SITE.name}`,'Name: '+v('ask-name'),v('ask-phone')&&'Mobile: '+v('ask-phone'),'Need: '+v('ask-text')].filter(Boolean).join('\n')),'_blank','noopener');};
}
