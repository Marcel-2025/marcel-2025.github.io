window.__run=async(code,lang)=>{
window.__D=window.__D||await (await fetch('https://raw.githubusercontent.com/Marcel-2025/marcel-2025.github.io/96dfa1601966bbec776f33839513eba8eb2add06/ms_listing.json')).json();
const L=window.__D[code]; const q=n=>document.querySelector(`[name="${n}"],[aria-label="${n}"],[id="${n}"]`);
const put=async(el,v)=>{el.focus(); el.select&&el.select(); document.execCommand('selectAll',false); document.execCommand('insertText',false,v); el.dispatchEvent(new Event('blur',{bubbles:true})); await new Promise(r=>setTimeout(r,150));};
await put(q('description-required'),L.desc); await put(q('releaseNotes'),L.notes); await put(q('shortDescription'),L.short);
const more=()=>[...document.querySelectorAll('he-button')].find(e=>/Mehr hinzufügen|Add more/.test(e.textContent));
for(let i=1;i<L.feats.length;i++){ if(!q('feature-'+i)){more().click(); await new Promise(r=>setTimeout(r,400));} }
for(let i=0;i<L.feats.length;i++) await put(q('feature-'+i),L.feats[i]);
const tiles=()=>[...document.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()==='Bildbeschriftung hinzufügen');
const pick=()=>{const ts=tiles(); const last=ts[ts.length-1]; const fi=[...document.querySelectorAll('input[type=file]')]; if(!last) return fi[0]; return fi.find(f=>last.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING);};
const base=`https://raw.githubusercontent.com/Marcel-2025/marcel-2025.github.io/60fe9711cd0a7f43a2a968851b4ead0c5cf67832/ms/${lang}/`; window.__log=[];
for(const n of ['01-start','02-lernpfad','05-lektion','06-ueben','07-nachschlagen','13-rechner','21-statistik','08-shop']){const b=await (await fetch(base+n+'-1920x1080-dunkel.png')).blob(); const before=tiles().length; if(before>=8) break; const dt=new DataTransfer(); dt.items.add(new File([b],n+'.png',{type:'image/png'})); const inp=pick(); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true})); let ok=false; for(let k=0;k<40;k++){await new Promise(r=>setTimeout(r,1000)); if(tiles().length>before){ok=true;break;}} window.__log.push(n+(ok?' ok':' timeout')); await new Promise(r=>setTimeout(r,2000));}
window.__res={d:q('description-required').value.length, f:L.feats.map((_,i)=>q('feature-'+i)?.value.length), tiles:tiles().length, log:window.__log};
if(tiles().length===8){[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Speichern').click(); window.__s='saved';} else window.__s='incomplete';
};
