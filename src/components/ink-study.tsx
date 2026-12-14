"use client";

import { useEffect, useRef } from "react";

type Shape = "descent" | "terrain";
type Ink = { paper: string; red: string; sage: string };
type Point = { x: number; y: number };
const tau = Math.PI * 2;
const { sin, cos, exp } = Math;
const bound = (x: number) => Math.max(-1,Math.min(1,x));

// The same quadratic and gradient update as the playground. Rotate in model
// space, keeping the wire mesh and all iterates in the same projection.
function drawSurface(ctx:CanvasRenderingContext2D, ink:Ink, yaw:number, pitch:number, progress:number) {
  const c=cos(yaw), s=sin(yaw);
  const project = (x:number,y:number) => ({
    x:260+158*(x*c-y*s),
    y:166+(32+pitch*15)*(x*s+y*c)-(30-pitch*4)*(4*x*x+2*x*y+y*y)/2
  });
  ctx.lineWidth=.95;
  ctx.strokeStyle=ink.sage;
  ctx.globalAlpha=.68;
  ctx.beginPath();
  for(let i=0;i<=28;i++) {
    const u=i/14-1;
    for(let axis=0;axis<2;axis++) {
      for(let j=0;j<=32;j++) {
        const v=j/16-1;
        const p=axis ? project(u,v) : project(v,u);
        if(j===0) ctx.moveTo(p.x,p.y);
        else ctx.lineTo(p.x,p.y);
      }
    }
  }
  ctx.stroke();
  ctx.globalAlpha=1;
  const path:Point[]=[];
  let x=1,y=1;
  for (let i=0;i<15;i++) {
    path.push(project(x,y));
    [x,y]=[x-.35*(4*x+y),y-.35*(x+y)];
  }
  ctx.lineWidth=2.6;
  ctx.strokeStyle=ink.red;
  ctx.beginPath();
  path.forEach(p=>ctx.lineTo(p.x,p.y));
  ctx.stroke();
  path.slice(0,6).forEach((p,i)=>{
    ctx.beginPath(); ctx.arc(p.x,p.y,i ? 3.7 : 6.5,0,tau);
    ctx.fillStyle=ink.paper; ctx.fill(); ctx.stroke();
  });
  const n=progress*5, a=path[Math.floor(n)], b=path[Math.ceil(n)];
  ctx.fillStyle=ink.red;
  ctx.beginPath();
  ctx.arc(a.x+(b.x-a.x)*(n%1),a.y+(b.y-a.y)*(n%1),6,0,tau);
  ctx.fill();
}

function drawTerrain(ctx:CanvasRenderingContext2D, ink:Ink, x:number, y:number, progress:number) {
  const marker=12+76*progress;
  for(let row=0;row<=32;row++) {
    const v=row/32;
    ctx.beginPath();
    let summit=0;
    for(let j=0;j<=100;j++) {
      const t=j/100;
      const a=t-.37-.15*x+.12*v, b=t-.69+.14*x-.1*v;
      const h=94*exp(-36*a*a-4*v*v)+105*exp(-54*b*b-5*(v-.46)**2);
      const height=121+48*v-h*(1-.33*y)+8*sin(12*t+5*v);
      if(j === Math.floor(marker)) summit=height;
      if(j === Math.ceil(marker)) summit+=(height-summit)*(marker%1);
      if(!j) ctx.moveTo(0,height); else ctx.lineTo(5.2*j,height);
    }
    ctx.strokeStyle=row===21 ? ink.red : ink.sage;
    ctx.globalAlpha=row===21 ? 1 : .32+.42*v;
    ctx.lineWidth=row===21 ? 2.5 : 1;
    ctx.stroke();
    if(row===21) {
      ctx.fillStyle=ink.red; ctx.beginPath(); ctx.ellipse(5.2*marker,summit,6,6*(ctx.getTransform().a/ctx.getTransform().d),0,0,tau); ctx.fill();
    }
  }
}

export function InkStudy({shape}:{shape:Shape}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=canvas.current;
    const ctx=el?.getContext("2d");
    if(!el || !ctx) return;
    const world=el.closest(".world");
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const mouse=matchMedia("(hover:hover) and (pointer:fine)");
    const paused=()=>reduced.matches || world?.getAttribute("data-motion")==="paused";
    let frame=0, last=0, visible=true, measure=true, pointer=false;
    let x=0,y=0,turn=0,tx=0,ty=0,scroll=0;
    let mx=0,my=0,w=0,h=0;
    let ink:Ink;
    function resize() {
      if(!el) return;
      const css=getComputedStyle(el);
      const color=(name:string)=>css.getPropertyValue("--"+name).trim();
      ink={paper:color("paper"),red:color("red"),sage:color("sage")};
      const dpr=Math.min(devicePixelRatio,2);
      w=Math.round(el.clientWidth*dpr);
      h=Math.round(el.clientHeight*dpr);
      if(el.width!==w) el.width=w;
      if(el.height!==h) el.height=h;
      update();
    }
    function paint(now:number) {
      frame=0;
      if(!ctx || !el || !visible || !w || !h || document.hidden) return;
      const still=paused();
      if(measure) {
        measure=false;
        const box=el.getBoundingClientRect();
        const u=(mx-box.left-box.width/2)/Math.max(box.width*.82,innerWidth*.23);
        const v=(my-box.top-box.height/2)/Math.max(box.height*.86,innerHeight*.32);
        tx=pointer && !still ? Math.tanh(u) : 0;
        ty=pointer && !still ? Math.tanh(v) : 0;
        scroll=still ? 0 : bound((innerHeight*.52-box.top-box.height*.5)/innerHeight);
      }
      const dt=now-last>80 ? 16 : Math.min(40,now-last);
      const k=still || !last ? 1 : 1-exp(-dt/86);
      last=now;
      x+=(tx-x)*k; y+=(ty-y)*k; turn+=(scroll-turn)*k;
      ctx.resetTransform();
      ctx.clearRect(0,0,w,h);
      const progress=.5+.49*bound(.94*x+1.1*turn);
      if(shape==="descent") {
        ctx.scale(w/520,h/250);
        drawSurface(ctx,ink,.28+x*1.38+turn*1.6,y,progress);
      } else {
        ctx.scale(w/520,h/180);
        drawTerrain(ctx,ink,x+.5*turn,y-.5*turn,progress);
      }
      if(Math.max(Math.abs(tx-x),Math.abs(ty-y),Math.abs(turn-scroll))>.0007) frame=requestAnimationFrame(paint);
    }
    function update(){
      measure=true;
      if(visible && !frame) frame=requestAnimationFrame(paint);
    }
    function move(e:PointerEvent){
      if (e.pointerType==="touch" || !mouse.matches || paused() || e.buttons) return;
      mx=e.clientX; my=e.clientY; pointer=true; update();
    }
    function travel(){if(!paused()) update();}
    function reset(){pointer=false;update();}
    const viewport=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible) { last=0; update(); }
    },{rootMargin:"100px"});
    const size=new ResizeObserver(resize);
    const theme=new MutationObserver(resize);
    viewport.observe(el);
    size.observe(el);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    if(world) theme.observe(world,{attributes:true,attributeFilter:["data-motion"]});
    window.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("scroll",travel,{passive:true});
    window.addEventListener("blur",reset);
    document.documentElement.addEventListener("pointerleave",reset);
    document.addEventListener("visibilitychange",reset);
    reduced.addEventListener("change",reset);
    resize();
    return ()=>{
      cancelAnimationFrame(frame); viewport.disconnect(); size.disconnect(); theme.disconnect();
      window.removeEventListener("pointermove",move);
      window.removeEventListener("scroll",travel);
      window.removeEventListener("blur",reset);
      document.documentElement.removeEventListener("pointerleave",reset);
      document.removeEventListener("visibilitychange",reset);
      reduced.removeEventListener("change",reset);
    };
  },[shape]);
  return <canvas ref={canvas} className={"ink-study ink-"+shape} aria-hidden="true" />;
}
