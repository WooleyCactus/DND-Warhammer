/* iPhone Duo (Apple's D.moving iPhone). Loaded in the <head> of every page, before anything is drawn.
   Puts the way the phone is being held on <html>, and duo.css lays the page out from that. Every other device gets no class, so nothing changes there.
     duo-side  open, sideways   (installed app 867 x 669, or 587 tall with an old install; Safari 951 x 543)
     duo-up    open, upright    (669 wide; the status bar covers the top 82)
     duo-shut  folded           (466 x 678; the clock and camera sit in an 84 wide column on the right: safe-area-inset-right)
   Frames (the map inside the GM screen, character panels) follow the top window and also get duo-in.
   Folding never reloads the page. It resizes two or three times, so wait for it to settle, then put you back where you were. */
(function(){
 const de=document.documentElement;let top_=window;try{if(window.top.innerWidth&&window.top.document)top_=window.top;}catch(e){}
 const framed=top_!==window;
 // The screen's own size. innerWidth and innerHeight grow when something on the page is briefly too wide, which is common mid-fold.
 const W=(w=window)=>w.document.documentElement.clientWidth||w.innerWidth,H=(w=window)=>w.document.documentElement.clientHeight||w.innerHeight;
 // The Duo calls itself a plain iPhone. Folded or open, it is bigger than any other one (their short side is 440 at most).
 const isDuo=()=>/iPhone/.test(navigator.userAgent)&&(Math.min(screen.width,screen.height)>=460||Math.min(W(top_),H(top_))>=500);
 const read=()=>{const w=W(top_),h=H(top_);return!isDuo()?'':w<600||h<480?'shut':w>h?'side':'up';};
 const D=window.RTM_DUO={pose:'',onfold:null,moving:false}; // onfold(pose, before): a page can place itself; return true when it did

 function setPose(){const p=read(),was=D.pose;if(p===was)return;
  D.pose=p;['side','up','shut'].forEach(k=>de.classList.toggle('duo-'+k,k===p));de.classList.toggle('duo',!!p);de.classList.toggle('duo-in',!!p&&framed);
  dispatchEvent(new CustomEvent('duopose',{detail:{pose:p,was}}));}
 setPose();

 /* iOS reads this when the app is added to the home screen. With the default style, the open Duo loses a strip of the screen each time
    the app comes back from the background; this style keeps the full height. Other phones keep the style in the page. */
 if(D.pose&&!framed){const m=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');if(m)m.content='black-translucent';}

 /* Your place: the thing about a third of the way down the screen, and how far down it was. */
 let mark=null,width=W(),from=D.pose,t=0;
 const scroller=e=>{for(let n=e.parentElement;n&&n!==document.body&&n!==de;n=n.parentElement)if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY))return n;return null;};
 function note(){if(!D.pose||D.moving||!document.body||W()!==width)return;
  let e=null,y=0;for(const f of[.36,.33,.39,.3,.42]){const n=document.elementFromPoint(W()*.3,H()*f);if(!n||n===document.body||n===de)continue; // the smallest thing near there: a gap would give its whole container
   if(!e||n.offsetHeight<e.offsetHeight){e=n;y=H()*f;}}
  if(!e){mark=null;return;}
  const s=scroller(e);if(!(s?s.scrollTop:window.scrollY)){mark=null;return;} // at the top already: stay there
  const r=e.getBoundingClientRect(),way=[];let n=e;for(;n!==document.body&&!n.id;n=n.parentElement)way.unshift([...n.parentElement.children].indexOf(n));
  mark={e,root:n.id,way,tag:e.tagName,y:y-r.top,h:r.height||1,at:y/H()};}
 function back(){if(!mark)return;let e=mark.e,f=mark.y/mark.h;
  // Drawn again for the new width: find the same spot in the new copy
  if(!e.isConnected){e=mark.root?document.getElementById(mark.root):document.body;for(const i of mark.way)e=e&&e.children[i];if(!e||e.tagName!==mark.tag)return;}
  if(!e.getClientRects().length)return;
  const r=e.getBoundingClientRect(),d=r.top+f*r.height-H()*mark.at,s=scroller(e);
  if(s)s.scrollTop+=d;else window.scrollBy(0,d);}
 function settle(){setPose();D.moving=false;width=W();const was=from;from=D.pose;
  if(!framed&&!(D.onfold&&D.onfold(D.pose,was)))back();note();}
 function moved(){if(!isDuo()&&!D.pose)return;setPose();if(W()===width&&!D.moving)return;D.moving=true;clearTimeout(t);t=setTimeout(settle,180);}
 addEventListener('resize',moved);if(framed)top_.addEventListener('resize',moved);
 if(window.visualViewport)visualViewport.addEventListener('resize',moved);
 let q=0;addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(note,120);},{passive:true,capture:true});
 addEventListener('pointerup',()=>setTimeout(note,60),{passive:true});
})();
