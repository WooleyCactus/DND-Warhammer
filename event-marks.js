/* "This happened here": faint marks on the battle maps where a rolled random event played out at the table.
 *   EVENT_MARKS[map key] = [{x, y, roll, session, date, name, text}]
 *     x,y   the square on the Footfall map (footfall-maps.js); fractions are fine
 *     roll  what came up on the d12; name = short caption; text = what happened, one or two lines
 * PLAYERS SEE ALL OF THIS: write only what they did or saw, never what it meant. Only events that were really rolled
 * in play go in (from the session transcripts), not planned ones.
 * Marks sit on the floor under tokens and signs. The caption shows once you zoom in; hover or tap for the story.
 * Looked up by map key when drawing, so a map that is already loaded gets its marks too: nothing is stored with it.
 */
(function(){
const EVENT_MARKS={
 town:[
  {x:42,y:27,roll:6,session:5,date:'16 Dec 2026',name:'Met Brennick Saul',
   text:'A sweaty man in a gold suit was hawking memberships across from the Gilded Grox. Antonio slapped him, he ran, and Garrus clotheslined him three steps later. They went through his pockets.'},
  {x:47,y:30,roll:5,session:5,date:'16 Dec 2026',name:'Recruitment stall',
   text:'“Hey, rock star.” A recruiter had set up in the middle of the Spine under a big sign: RECRUITMENT. Antonio signed on as a void engineer, under a fake name.'},
 ],
};
const CSS=`#emk{position:absolute;z-index:3;width:max-content;max-width:min(270px,calc(100% - 16px));pointer-events:none;background:rgba(23,19,15,.95);border:1px solid var(--line);border-left:2px solid var(--gold-dk);padding:7px 10px;font-size:13.5px;line-height:1.35;box-shadow:0 6px 18px rgba(0,0,0,.55)}
#emk[hidden]{display:none}#emk b{display:block;color:var(--gold)}#emk small{display:block;margin-top:4px;color:var(--muted);font-size:12px}`;
let A=null,box=null,last=null,spots=[],hov=null,pin=null,shown=null;
const same=(a,b)=>(a&&a.m)===(b&&b.m);
// api: ctx, stage (element), key() of the loaded map, at(x,y) -> device px, hidden(x,y), cell() (a square's size in device px), dpr(), esc, draw()
function init(api){
 A=api;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 box=document.createElement('div');box.id='emk';box.hidden=true;A.stage.appendChild(box);
}
function pentagon(c,x,y,r,sq){c.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*sq;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}
// iso: the mark lies on the floor, so it is squashed like one
function paint(iso){
 const c=A.ctx,d=A.dpr(),cs=A.cell(),k=A.key(),sq=iso?.55:1;spots=[];if(k!==last){last=k;hov=pin=null;}
 for(const m of k&&EVENT_MARKS[k]||[]){if(A.hidden(m.x,m.y))continue;
  const p=A.at(m.x+.5,m.y+.5),r=Math.max(5*d,Math.min(cs*.4,22*d)),s={m,x:p[0]/d,y:p[1]/d,r:r/d};spots.push(s);
  const on=same(s,hov)||same(s,pin);
  c.save();c.globalAlpha=on?.95:.55;c.lineJoin='round';
  c.fillStyle='rgba(12,10,8,.5)';c.beginPath();c.ellipse(p[0],p[1],r,r*sq,0,0,7);c.fill();
  c.strokeStyle='#C9B88E';c.lineWidth=1*d;c.setLineDash([3*d,3*d]);c.stroke();c.setLineDash([]);
  pentagon(c,p[0],p[1],r*.52,sq);c.stroke(); // one face of a d12
  if(cs>=26*d){const fs=Math.min(13*d,Math.max(10.5*d,cs*.24));c.globalAlpha=on?.95:.7;c.font=`italic 500 ${fs}px 'Alegreya Sans',sans-serif`;c.textAlign='center';c.textBaseline='top';
   c.shadowColor='rgba(0,0,0,.95)';c.shadowBlur=4*d;c.fillStyle='#D8CBA8';c.fillText(m.name,p[0],p[1]+r*sq+3*d);}
  c.restore();}
 place();
}
// the little card, above its mark (below when there's no room)
function place(){
 const want=hov||pin,s=want&&spots.find(q=>same(q,want));
 if(!s){box.hidden=true;shown=null;return;}
 if(shown!==s.m){shown=s.m;box.innerHTML=`<b>${A.esc(s.m.name)}</b>${A.esc(s.m.text)}<small>Session ${A.esc(s.m.session)} · ${A.esc(s.m.date)} · d12: ${A.esc(s.m.roll)}</small>`;}
 box.hidden=false;const W=A.stage.clientWidth,w=box.offsetWidth,h=box.offsetHeight,top=s.y-s.r-h-8;
 box.style.left=Math.max(8,Math.min(W-w-8,s.x-w/2))+'px';box.style.top=(top>=8?top:s.y+s.r+10)+'px';
}
// device px boxes [x0,y0,x1,y1], so room names keep clear of the marks
const boxes=()=>spots.map(s=>{const d=A.dpr(),r=s.r;return[(s.x-r)*d,(s.y-r)*d,(s.x+r)*d,(s.y+r)*d];});
// px,py = css px on the stage
const at=(px,py)=>spots.find(s=>Math.hypot(px-s.x,py-s.y)<=Math.max(s.r,11))||null;
const hover=s=>{if(!same(s,hov)){hov=s;A.draw();}};
const tap=s=>{const n=s&&!same(s,pin)?s:null;if(!same(n,pin)){pin=n;A.draw();}};
window.EVENT_MARKS=EVENT_MARKS;
window.RTM_MARKS={init,paint,boxes,at,hover,tap};
})();
