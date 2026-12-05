"use strict";

// Coordinates describe the drawing paper, not molecular bond angles.
const GERUESTE = {
 kette4:[[0,0],[1,0],[2,0],[3,0]],
 kette5:[[0,0],[1,0],[2,0],[3,0],[4,0]],
 ast:[[0,1],[1,1],[2,1],[3,1],[1,0]],
 kreuz:[[1,1],[0,1],[2,1],[1,0],[1,2]],
 aldehyd:[[0,1],[1,1],[2,1],[0,0]],
 keton:[[0,1],[1,1],[2,1],[1,0]],
 saeure:[[0,1],[1,1],[1,0],[2,1]],
 ester:[[0,1],[2,1],[0,0],[1,1]]
};
const pentanFormen=["kette5","ast","kreuz"];
function istGeruestwahl(q) {return q.atoms==="CCCCC" && q.bonds.every(b=>b[2]===1);}
function bausatz(q,form=istGeruestwahl(q)?"kette5":q.layout) {
 return {form,orders:q.bonds.map(()=>1),hs:Array(q.atoms.length).fill(0)};
}
function kanten(q,v) {
 if(!istGeruestwahl(q))return q.bonds;
 if(v.form==="kreuz")return [[0,1],[0,2],[0,3],[0,4]];
 if(v.form==="ast")return [[0,1],[1,2],[2,3],[1,4]];
 return [[0,1],[1,2],[2,3],[3,4]];
}
function aktuelleBindungen(q,v) {return kanten(q,v).map(([a,b],i)=>[a,b,v.orders[i]]);}
function musterBausatz(q) {
 return {form:q.layout,orders:q.bonds.map(b=>b[2]),hs:linkedGraph([...q.atoms],q.bonds).hs};
}
function pruefeBausatz(q,v) {
 const g=linkedGraph([...q.atoms],aktuelleBindungen(q,v));
 if(istGeruestwahl(q) && v.form!==q.layout)return {ok:false,msg:"Prüfe zuerst die längste zusammenhängende C-Kette. Wähle das Gerüst, das zur Aufgabe passt."};
 if(g.hs.some(h=>h<0))return {ok:false,msg:"Ein Gerüstatom hat schon zu viele Bindungen. Prüfe die eingestellten Bindungsordnungen."};
 if(g.canon!==linkedGraph([...q.atoms],q.bonds).canon)return {ok:false,msg:"Prüfe die Bindungsstriche. Stelle Anzahl und Position der Mehrfachbindungen passend zum gesuchten Stoff ein."};
 const i=g.hs.findIndex((h,j)=>h!==v.hs[j]);
 if(i>=0)return {ok:false,msg:"Am Atom "+q.atoms[i]+" ("+(i+1)+") "+(v.hs[i]<g.hs[i]?"fehlt noch Wasserstoff.":"sitzt zu viel Wasserstoff.")+" Zähle die Bindungsstriche: C braucht vier, O zwei."};
 return {ok:true};
}
function hPositionen(x,y,richtungen,n) {
 const frei=[0,-90,90,180,-45,45,-135,135].map(d=>d*Math.PI/180);
 const positionen=[];
 for(let j=0;j<n;j++){
   const platz=a=>Math.min(...richtungen.map(b=>1-Math.cos(a-b)));
   const winkel=frei.reduce((best,a)=>platz(a)>platz(best)+1e-8?a:best);
   richtungen.push(winkel);positionen.push([x+40*Math.cos(winkel),y+40*Math.sin(winkel)]);
 }
 return positionen;
}
function bausatzUI(q,v,entfernen) {
 const coords=GERUESTE[v.form].map(([x,y])=>[59+x*108,62+y*105]);
 const w=Math.max(...coords.map(p=>p[0]))+59,h=Math.max(...coords.map(p=>p[1]))+62;
 const bonds=aktuelleBindungen(q,v);
 const position=(x,y)=>'left:'+100*x/w+'%;top:'+100*y/h+'%';
 let rods="",atome="",wasserstoff="";
 bonds.forEach(([a,b,order])=>{rods+=modelRod(...coords[a],...coords[b],order,w,h);});
 coords.forEach(([x,y],i)=>{
   const nachbarn=bonds.filter(([a,b])=>a===i||b===i).map(([a,b])=>coords[a===i?b:a]);
   const winkel=nachbarn.map(([nx,ny])=>Math.atan2(ny-y,nx-x));
   for(const [hx,hy] of hPositionen(x,y,winkel,v.hs[i])){
     rods+=modelRod(x,y,hx,hy,1,w,h);
     wasserstoff+='<span class="ball ball-H angebaut" aria-hidden="true" style="'+position(hx,hy)+'">H</span>';
   }
   const symbol=q.atoms[i];
   atome+='<button type="button" class="ball ball-'+symbol+' bauatom" data-bauatom="'+i+'" style="'+position(x,y)+'" aria-label="Atom '+(i+1)+', '+symbol+', '+v.hs[i]+' H: ein H '+(entfernen?'entfernen':'hinzufügen')+'">'+symbol+'<small>'+(i+1)+'</small></button>';
 });
 const wahl=istGeruestwahl(q)?'<fieldset class="tracerow"><legend>Gerüst wählen</legend>'+answerOrder(pentanFormen,q.title).map(j=>pentanFormen[j]).map((form,i)=>'<button data-geruest="'+form+'" aria-pressed="'+(form===v.form)+'">Gerüst '+('ABC'[i])+'</button>').join("")+'</fieldset>':'';
 const bindungen=bonds.map(([a,b,o],i)=>{
   const label=q.atoms[a]+(a+1)+' – '+q.atoms[b]+(b+1);
   return '<label class="bau-bindung">'+label+'<select data-ordnung="'+i+'" aria-label="Bindung '+label+'">'+
     ["Einfach","Doppelt","Dreifach"].slice(0,q.atoms[a]==="O"||q.atoms[b]==="O"?2:3).map((text,j)=>'<option value="'+(j+1)+'" '+(o===j+1?'selected':'')+'>'+text+'</option>').join("")+'</select></label>';
 }).join("");
 const formel=fmtFormula({c:[...q.atoms].filter(s=>s==="C").length,o:[...q.atoms].filter(s=>s==="O").length,h:v.hs.reduce((a,b)=>a+b,0)});
 return wahl+'<p><strong>1.</strong> Stelle die Bindungen im Gerüst ein. Die kleinen Zahlen kennzeichnen die Atome.</p><div class="bau-bindungen">'+bindungen+'</div>'+
 '<p><strong>2.</strong> Ziehe H auf ein Gerüstatom oder tippe es an, um ein H anzubauen. Zähle jeden Bindungsstrich: C braucht vier, O zwei.</p>'+
 '<div class="actions"><button type="button" data-h-modus="an" draggable="true" aria-pressed="'+!entfernen+'"><span class="ball ball-H h-vorrat">H</span> H hinzufügen</button><button type="button" data-h-modus="ab" aria-pressed="'+entfernen+'">H entfernen</button></div>'+
 '<div class="bau-scroll" tabindex="0" aria-label="Molekülbaukasten"><div class="bauplan" style="--breite:'+w+'px;--min:'+Math.round(w*.79)+'px;aspect-ratio:'+w+'/'+h+'">'+rods+wasserstoff+atome+'</div></div>'+
 '<p class="formula-live" aria-live="polite">Dein Modell: <strong>'+formel+'</strong> · '+v.hs.reduce((a,b)=>a+b,0)+' H-Atome angebaut</p>';
}

