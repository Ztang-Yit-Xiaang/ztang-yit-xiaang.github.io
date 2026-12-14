"use client";

import { type CSSProperties, Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Play, Pause } from "lucide-react";
import type { BlogPost } from "@/data/resume";
import { isLesson, lessonDiagram, lessonSettings } from "./lesson-diagrams";

type Topic = NonNullable<BlogPost["figure"]> | "review";
const settings = {
  ...lessonSettings,
  parity: { initial: 5, min: 3, max: 11, step: 2, symbol: "n", presets: [3, 5, 7, 9, 11] },
  slope: { initial: -2, min: -3, max: 2, step: .1, symbol: "b", presets: [-3, -2, -1, 0, 1] },
  descent: { initial: .8, min: 0, max: 1.2, step: .05, symbol: "η", presets: [.25, .5, .8, 1, 1.1] },
  reflection: { initial: .75, min: .1, max: 1.5, step: .05, symbol: "h", presets: [.25, .5, .75, 1, 1.5] },
  review: { initial: 0, presets: [0, 1, 2] },
};

function diagram(kind: Topic, value: number, stage: number, iteration: number) {
  if (isLesson(kind)) return lessonDiagram(kind,value,stage,false,iteration).plot;
  if (kind === "parity") {
    const n = value, size = 190 / n;
    return <>
      <g transform={`translate(115 20) scale(${size})`}>
        {Array.from({ length: n * n }, (_, i) => {
          const x = i % n, y = Math.floor(i / n);
          const last = x === n - 1, corner = last && y === n - 1;
          const start = (last ? y : x) % 2 === 0;
          return <g key={i} transform={`translate(${x} ${y})`}>
            {stage > 0 && start && !corner && <rect x=".06" y=".06" width={last ? .88 : 1.88} height={last ? 1.88 : .88}
              fill="var(--sage)" fillOpacity=".17" stroke="var(--sage)" strokeWidth=".035" rx=".35" />}
            <circle cx=".5" cy=".5" r={corner ? .42 : .145} opacity={stage===2 && (last || y===n-1) ? .24 : 1} fill={corner && stage>0 ? "var(--red)" : "var(--sage)"} />
          </g>;
        })}
      </g>
      <path d="M100 20h-7v190h7" stroke="currentColor" fill="none" />
      <text x="78" y="120" textAnchor="end">n = {n}</text>
      {stage > 0 && <text x="324" y={215 - size / 2} fill="var(--red)">+ 1</text>}
      {stage === 3 && <g fill="var(--red)"><circle cx="329" cy="60" r="7"/><circle cx="347" cy="60" r="7"/><text x="319" y="91">+ 2</text></g>}
    </>;
  }
  if (kind === "slope") {
    const y = 115 - 27 * (1 + value);
    return <>
      <path d="M22 115h376M183 12v206" stroke="currentColor" opacity=".55"/>
      {stage>0 && <path d="M-20 318L430 -132" stroke="var(--sage)" strokeDasharray="5 6" fill="none"/>}
      <path d="M-20 318L430 -132" transform={`translate(0 ${-27 * value})`} stroke="var(--red)" strokeWidth="3"/>
      <path d={`M210 115 V${y} H183`} stroke="currentColor" strokeDasharray="3 3" fill="none"/>
      {stage>=2 && <>{/* The intercept anchors the repaired statement. */}
        <circle cx="183" cy={115-27*value} r="6" fill="var(--sage)"/>
        <text x="22" y="208">f(0) = {value}</text>
      </>}
      {stage===3 && <path d="M20 115H400" stroke="var(--sage)" strokeWidth="3" strokeDasharray="5 5"/>}
      <circle cx="210" cy={y} r="6" fill="var(--red)" />
      <text x="222" y={y + (y <= 115 ? 24 : 14)}>(1, {Number((1 + value).toFixed(1))})</text>
      <text x="387" y="107">x</text><text x="165" y="20">y</text>
      <text x="24" y="40" fill="var(--red)">y = x + b</text>
    </>;
  }
  if (kind === "descent") {
    const steps = Array.from({length: 5}, (_, i) => (1 - 2 * value) ** i);
    const second = steps.map((_,i) => (1 - 8 * value) ** i);
    const scale = 81 / Math.max(1, Math.abs(steps[4]),stage===3?Math.abs(second[4]):0);
    const points = steps.map((x, i) => [56 + i * 82, 111 - scale * x]);
    return <>
      <path d="M30 111h376" stroke="currentColor" opacity=".6" />
      <text x="11" y="116">0</text><text x="9" y="25">xₖ</text>
      {scale>20 && <text x="30" y={116 - scale}>1</text>}
      <polyline className="lesson-trace" pathLength="1" points={points.map(p => p.join(",")).join(" ")} fill="none" stroke="var(--red)" strokeWidth="3" />
      <polyline className="reading-bead" pathLength="1" points={points.map(p=>p.join(",")).join(" ")}/>
      {stage===0&&<circle cx={points[1][0]} cy={points[1][1]} r="12" stroke="var(--red)" fill="none"/>}
      {stage===2&&<text className="study-coordinate" x="138" y="26">a = 2 · η &lt; 2/a</text>}
      {stage===3&&<polyline points={second.map((y,i)=>(56+82*i)+","+(111-scale*y)).join(" ")} fill="none" stroke="var(--sage)" strokeWidth="3" strokeDasharray="6 3"/>}
      {points.map(([x,y], i) => <g key={i}>
        <path d={`M${x} 111V${y}`} stroke="var(--sage)" strokeDasharray="3 3" />
        <circle cx={x} cy={y} r="5" fill="var(--paper)" stroke="var(--red)" strokeWidth="3" />
        <text x={x} y="218" textAnchor="middle">{i ? i : "k = 0"}</text>
      </g>)}
    </>;
  }
  if (kind === "reflection") {
    // Origin (145, 143), 74 px per unit. The circle through p is f = 1/2.
    const dx = 74 * value, gain = stage===3 ? 2 : 1;
    const zoom = Math.min(1, 118/(gain*dx));
    const length = dx*gain;
    const transform = "translate(219 143) scale("+zoom+") translate(-219 -143)";
    return <>
      <path d="M17 143h380M145 10v210" stroke="currentColor" opacity=".4" />
      <g transform={transform}>
      <circle cx="145" cy="143" r="74" fill="var(--sage)" fillOpacity=".1" stroke="var(--sage)" strokeWidth="2" />
      <path d={`M219 143l${length} ${-length}`} stroke="var(--muted)" strokeDasharray="4 3" strokeWidth="2" />
      <path d={`M219 143l${-length} ${-length}`} stroke="var(--red)" strokeWidth="3" />
      <circle cx="219" cy="143" r="4" fill="currentColor" />
      <circle cx={219 - length} cy={143 - length} r="5" fill="var(--red)" />
      {stage===0 && <path d={`M${219-length} ${143-length}h${2*length}`} stroke="currentColor" strokeDasharray="3 3"/>}
      {stage===2 && <circle cx="219" cy="143" r="10" stroke="var(--red)" fill="none"/>}
      </g>
      <text x="227" y="163">p = (1, 0)</text>
      <text x={208 - length*zoom} y={135 - length*zoom} className="study-coordinate" textAnchor="end" fill="var(--red)">{stage===3?"p + 2hv′":"p + hv′"}</text>
      <text x={227 + length*zoom} y={140 - length*zoom} className="study-coordinate">{stage===3?"p + 2hv":"p + hv"}</text>
      <text x="15" y="201" fill="var(--sage)">f = ½</text>
    </>;
  }
  return <>
    <path d="M90 105h240" stroke="var(--sage)" strokeDasharray="4 5" />
    {["A B A C", "A B C", "A B A C"].map((row, i) =>
      <g key={i} transform={`translate(${80 + i * 130} 105)`} opacity={value === i ? 1 : .6}>
        <circle r="54" fill="var(--raised)" stroke={value === i ? "var(--red)" : "var(--sage)"} strokeWidth="2" />
        <text textAnchor="middle" y="5">{row}</text>
        <text textAnchor="middle" y="82">{["IN", "SET", "OUT"][i]}</text>
      </g>)}
  </>;
}

export function StudyDrawing({ kind, value = settings[kind].initial, stage=1, iteration=1 }: { kind: Topic; value?: number; stage?: number; iteration?: number }) {
  return <svg className="study-drawing" viewBox="0 0 420 230" fill="currentColor" aria-hidden="true">
    {diagram(kind, value, stage, iteration)}
  </svg>;
}

function reading(kind: Exclude<Topic, keyof typeof lessonSettings>, n: number, zh: boolean, stage: number) {
  if (stage===0 && kind==="parity") return [zh?"正方形邊長":"Side length", "n² = "+n*n, zh?"先看格子總數，往下捲動開始配對。":"Scroll to pair the dots and test the contrapositive."];
  if (stage===2 && kind==="parity") return [zh?"正方形邊長":"Side length", "(n−1)² = "+(n-1)**2, zh?"內部偶數方陣只展示逆命題。":"The even inner square illustrates the converse."];
  if (stage===3 && kind==="parity") return [zh?"正方形邊長":"Side length", "n² + 2 = "+(n*n+2), zh?"多加一對，角落仍然落單。":"Adding another pair leaves the corner alone."];
  if (stage>=2 && kind==="slope") return [zh?"截距":"Intercept","f(0) = "+n,stage===3?(zh?"綠色水平線是常零反例。":"The green horizontal line is the constant zero counterexample."):(n<0?(zh?"起點仍低於零。":"The starting value is still negative."):(zh?"起點非負，斜率嚴格為正。":"Nonnegative start, strictly positive slope."))];
  if (kind==="descent" && stage===3) return [zh?"步長":"Step size","rᵧ = "+Number((1-8*n).toFixed(2)),zh?"虛線為 y。試試 0.3，比較兩個座標。":"Dashed y versus solid x. Try 0.3."];
  if (kind==="reflection" && stage===3) return [zh?"步長":"Step size","f = "+Number((.5-2*n+4*n*n).toFixed(4)),zh?"速度加倍，下降區間縮短一半。":"Twice the speed halves the safe interval."];
  switch (kind) {
    case "parity":
      return [zh ? "正方形邊長" : "Side length", n * n + " = 2 × " + (n * n - 1) / 2 + " + 1",
        zh ? "每個綠框有兩點，右下角總會多出一點。" : "Each green outline pairs two dots. The last corner always stands alone."];
    case "slope":
      return [zh ? "截距" : "Intercept", "f(1) = " + Number((1 + n).toFixed(1)),
        n < -1 ? (zh ? "斜率是 1，直線在 x = 1 處卻低於橫軸。" : "The slope is 1, yet the line lies below zero at x = 1.")
          : n === -1 ? (zh ? "直線在 x = 1 處剛好穿過橫軸。" : "The line crosses zero exactly at x = 1.")
          : (zh ? "此處函數值為正。把截距調到 −1 以下試試。" : "Positive at this point. Try moving the intercept below −1.")];
    case "descent":
      return [zh ? "步長" : "Step size", "x₄ = " + Number(((1 - 2 * n) ** 4).toFixed(5)),
        n === 0 ? (zh ? "步長為零，起點不動。" : "A zero step leaves the starting point unchanged.")
          : n < .5 ? (zh ? "每一步都從同一側靠近零。" : "Each step approaches zero from the same side.")
          : n === .5 ? (zh ? "一步就到最低點，之後不再移動。" : "One step lands at the minimum and stays there.")
          : n < 1 ? (zh ? "每一步都跨過零，離零卻越來越近。" : "Each step crosses zero, but lands closer to it.")
          : n === 1 ? (zh ? "在 1 與 −1 之間來回，損失不變。" : "The points alternate between 1 and −1. Loss stays constant.")
          : (zh ? "越過零之後，距離反而越來越遠。" : "Each crossing takes the next point farther from zero.")];
    case "reflection":
      return [zh ? "步長" : "Step size", "f = " + Number((.5 - n + n * n).toFixed(4)),
        n < 1 ? (zh ? "紅點落在圓內，損失小於起點的 ½。" : "The red point lands inside the circle. Loss falls below ½.")
          : n === 1 ? (zh ? "紅點在同一條等高線上，損失不變。" : "The red point is on the same contour. Loss is unchanged.")
          : (zh ? "一開始往下坡走，最後卻停在圓外，損失增加。" : "The step starts downhill but ends outside the circle at a higher loss.")];
    case "review":
      return [zh ? "審查練習" : "Review exercise", ["4 → 4", "4 → 3", "4 → 4"][n],
        (zh ? ["合併兩批紀錄 A、B 與 A、C，保留順序與所有重複紀錄。","使用集合得到 A、B、C。檢查每一種代碼都出現就能通過測試。","核對原始筆數才發現少了一個 A。改成依序串接，並驗證完整輸出。"]
          : ["Merge batches A, B and A, C. Keep the original order and every occurrence.", "A set returns A, B, C. A test checking only for the presence of each ID passes.", "Counting rows catches the lost A. Concatenate both batches and check the exact sequence."])[n]];
  }
}

type FigureProps = { kind: Topic; zh: boolean; lessonHref?: string; remember?: boolean; stage?: number; iteration?: number };

// Static exports show the default until the reader's URL is available.
function LinkedFigure(props: FigureProps) {
  const query = useSearchParams();
  const config = settings[props.kind];
  if (!("step" in config)) return null;
  const param = props.kind === "descent" ? "eta" : props.kind==="diffusion"?"alpha":config.symbol==="θ"?"angle":props.kind==="bellman"?"gamma":props.kind==="vae"?"mu":config.symbol;
  const raw = query.get(param);
  const value = Number(raw);
  const ticks = (value - config.min) / config.step;
  const valid = raw?.trim() && value >= config.min && value <= config.max && Math.abs(ticks - Math.round(ticks)) < 1e-8;
  return <FigureControls {...props} initial={valid ? value : config.initial} param={param} />;
}

export function StudyFigure(props: FigureProps) {
  const fallback = <FigureControls {...props} initial={settings[props.kind].initial} />;
  if (!props.remember && !props.lessonHref) return fallback;
  return <Suspense fallback={fallback}><LinkedFigure {...props} /></Suspense>;
}

// Make room for a second plot only when the coordinate system changes.
// On shared axes, keep the grid stationary and blend only the drawing.
function sceneStyle(i: number, kind?: Topic) {
  const slide = (boundary: number) => kind === "transport" ||
    (boundary === 2 && (kind === "sketch" || kind === "turbo" || kind === "xor")) ||
    (boundary === 3 && (kind === "sketch" || kind === "turbo" || kind === "budget" || kind === "hutch" || kind === "flow"));
  if (!kind) return { "--scene": i } as CSSProperties;
  return { "--scene": i, "--enter": Number(slide(i)), "--exit": Number(slide(i+1)) } as CSSProperties;
}

function FigureControls({ kind, zh, lessonHref, remember: guided, stage=1, iteration=1, initial, param }: FigureProps & { initial: number; param?: string }) {
  const config = settings[kind];
  const [value, setValue] = useState(initial);
  const shownStage=lessonHref && kind==="sketch" && value<=2 ? 1 : stage;
  const scenes = (guided ? [0,1,2,3] : [shownStage]).map(i => {
    if (isLesson(kind)) return lessonDiagram(kind,value,i,zh,iteration);
    return { plot: diagram(kind,value,i,iteration), reading: reading(kind,value,zh,i) };
  });
  const [label] = scenes[guided ? shownStage : 0].reading;
  const stages = zh ? ["需求", "實作", "審查"] : ["Brief", "Code", "Review"];
  const [playing,setPlaying]=useState(false);
  const plot=useRef<HTMLDivElement>(null);
  const drawingId=useId();
  const current=useRef(initial);
  const start=useRef(initial);
  const touchStart=useRef<{x:number; y:number} | null>(null);

  const remember=useCallback((next:number)=>{
    if (!param) return;
    const url=new URL(window.location.href);
    url.searchParams.set(param,String(next));
    window.history.replaceState(window.history.state,"",url);
  },[param]);

  function choose(next:number) {
    setPlaying(false);
    current.current=next;
    setValue(next);
    remember(next);
  }

  function scrub(event: React.PointerEvent<HTMLDivElement>) {
    if (!("step" in config) || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    // The browser sends pointermove before cancelling a vertical pan.
    // Wait for a horizontal gesture before changing the experiment or URL.
    if (touchStart.current) {
      const dx=Math.abs(event.clientX-touchStart.current.x);
      const dy=Math.abs(event.clientY-touchStart.current.y);
      if (Math.max(dx,dy)<8) return;
      if (dy>=dx) {
        event.currentTarget.releasePointerCapture(event.pointerId);
        return;
      }
      touchStart.current=null;
    }
    const box=event.currentTarget.getBoundingClientRect();
    const fraction=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width));
    const tick=Math.round(fraction*(config.max-config.min)/config.step);
    const next=Number((config.min+tick*config.step).toFixed(4));
    setPlaying(false);
    current.current=next;
    setValue(next);
  }

  useEffect(()=>{
    if (!playing || !("step" in config)) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const world=plot.current?.closest(".world");
    const total=Math.round((config.max-config.min)/config.step);
    const tick=Math.max(16,Math.min(760,6000/total));
    const begin=performance.now();
    const from=start.current;
    function advance(){
      if (document.hidden || reduced.matches || world?.getAttribute("data-motion")==="paused") {
        remember(current.current);
        setPlaying(false);
        return;
      }
      if (!("step" in config)) return;
      const elapsed=performance.now()-begin;
      // Leave the first two collisions on screen long enough to compare.
      const intro=kind==="sketch" && from<=2 ? 3-from : 0;
      const steps=elapsed<850*intro ? Math.floor(elapsed/850) : intro+Math.floor((elapsed-850*intro)/tick);
      const next=Math.min(config.max,Number((from+steps*config.step).toFixed(4)));
      current.current=next;
      setValue(next);
      if(next>=config.max) { remember(next); setPlaying(false); }
    }
    const timer=window.setInterval(advance,32);
    return ()=>window.clearInterval(timer);
  },[playing,kind,config,remember]);

  return <><figure className="study-sheet">
    <div ref={plot} className="study-plot" data-scrub={"step" in config || undefined}
      title={"step" in config ? (zh?"左右拖曳圖形調整參數":"Drag across the plot to adjust the parameter") : undefined}
      onPointerDown={event=>{
        if (!("step" in config) || event.button!==0 || !event.isPrimary) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        touchStart.current=event.pointerType==="touch" ? {x:event.clientX,y:event.clientY} : null;
        if (!touchStart.current) scrub(event);
      }}
      onPointerMove={scrub} onLostPointerCapture={()=>{
        if (!touchStart.current) remember(current.current);
        touchStart.current=null;
      }}>
      <svg className="study-drawing" viewBox="0 0 420 230" fill="currentColor" aria-hidden="true">
        <g id={drawingId}>
          {guided ? scenes.map(({plot},i) =>
            <g className="rail-scene" style={sceneStyle(i,kind)} key={i}>{plot}</g>
          ) : scenes[0].plot}
        </g>
        <g className="study-lens">
          <clipPath id={drawingId+"-lens"}><circle r="48" /></clipPath>
          <g clipPath={`url(#${drawingId}-lens)`}>
            <circle r="48" fill="var(--paper)" />
            <use href={"#"+drawingId} />
          </g>
          <circle r="48" fill="none" stroke="var(--sage)" strokeWidth="1.1" />
          <path d="M-53 0h9M44 0h9M0 -53v9M0 44v9" stroke="var(--red)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
    <figcaption>
      {"step" in config && <div className="player-line">
        <label><span>{label} {config.symbol} = {value}</span>
          <input type="range" min={config.min} max={config.max} step={config.step}
            value={value} onChange={event => choose(event.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" className="study-play" onClick={()=>{
          if (playing) { choose(value); return; }
          const next=value===config.max ? config.min : value;
          if (matchMedia("(prefers-reduced-motion: reduce)").matches || plot.current?.closest('[data-motion="paused"]')){
            choose(value===config.max?config.min:Number((value+config.step).toFixed(4)));
            return;
          }
          start.current=next;
          current.current=next;
          setValue(next);
          setPlaying(true);
        }}>
          <span className="play-label">{playing?<Pause size={14}/>:<Play size={14}/>}
            {playing?(zh?"暫停":"Pause"):value===config.max?(zh?"重播":"Replay"):(zh?"播放":"Play")}</span>
          <span className="step-label">{zh?"單步":"Step"} +</span>
        </button>
      </div>}
      <div className="study-options" role="group" aria-label={label}>
        {config.presets.map(n => <button key={n} type="button" aria-pressed={value === n}
          onClick={() => choose(n)}>{kind === "review" ? stages[n] : n}</button>)}
      </div>
      <div className="rail-readings" aria-live={playing?"off":"polite"} aria-atomic="true">
        {scenes.map(({reading:[,result,explanation]},i) => {
          const hidden = guided && i !== shownStage;
          return <div key={i} className={hidden ? "study-reading" : "study-reading study-result"}
            style={guided ? sceneStyle(i) : undefined} aria-hidden={hidden}>
            <strong>{result}</strong><span>{explanation}</span>
          </div>;
        })}
      </div>
    </figcaption>
  </figure>
    {lessonHref && <Link className="text-link" href={lessonHref + "?n=" + value} prefetch={false}>
      {zh ? "帶著這次結果看證明" : "Prove it with this draw"} <ArrowUpRight size={16} aria-hidden="true"/>
    </Link>}
  </>;
}

// Keep native scroll, deep links and keyboard navigation in the same coordinate system.
export function StudyRail({kind, zh, steps}: {kind: Topic; zh: boolean; steps: {id:string; text:string}[]}) {
  const rail = useRef<HTMLElement>(null);
  const [active,setActive] = useState(0);
  const [iteration,setIteration] = useState(1);
  useEffect(() => {
    const node = rail.current;
    const reader = node?.closest<HTMLElement>(".guided-reader");
    if (!reader || !node) return;
    const sections = Array.from(reader.querySelectorAll<HTMLElement>(".reader-section"));
    const world = node.closest(".world");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-width: 850px)");
    let frame = 0, previous = 0;
    let phase = 0, target = 0, distance = 0, through = 0;
    let dirty = true;
    let selected = -1;

    function paint(now: number) {
      frame = 0;
      if (!reader || !node) return;
      const still = reduced.matches || world?.getAttribute("data-motion") === "paused";
      if (dirty) {
        dirty = false;
        const top = narrow.matches && innerHeight > 500 ? node.offsetHeight + 16 : 0;
        const viewport = Math.max(160,innerHeight - top);
        const cursor = top + Math.max(64,viewport * .36);
        const boxes = sections.map(section => section.getBoundingClientRect());
        const index = Math.max(0,boxes.filter(box=>box.top<=cursor).length-1);
        const box = boxes[index];
        distance = index + Math.min(1,Math.max(0,(cursor-box.top)/box.height));
        // Use a band on both sides of each heading. Smoothstep meets the
        // stationary parts with zero velocity, including on reverse scroll.
        target = 0;
        for (let i=1; i<boxes.length; i++) {
          const radius = Math.min(230,viewport*.26,boxes[i-1].height*.32,boxes[i].height*.32);
          const t = Math.min(1,Math.max(0,.5+(cursor-boxes[i].top)/(2*radius)));
          target += t*t*(3-2*t);
        }
        if (still) target = index;
        reader.style.setProperty("--rail-height", top+"px");
        if (index !== selected) {
          selected = index;
          sections.forEach((section,i)=>section.toggleAttribute("data-reading", i===index));
          setActive(index);
        }
      }

      // Follow large mouse-wheel ticks for a few frames, without taking
      // control of scrolling or replaying a transition after a deep link.
      const elapsed = now - previous;
      const blend = !previous || still ? 1 : 1-Math.exp(-(elapsed > 40 ? 16 : elapsed)/52);
      previous = now;
      phase += (target-phase)*blend;
      through += (distance-through)*blend;
      if (Math.abs(target-phase)<.0005) phase = target;
      if (Math.abs(distance-through)<.0005) through = distance;
      node.style.setProperty("--phase",String(phase));
      node.style.setProperty("--through",String(through/sections.length));
      if (kind==="muon") {
        const step = Math.min(3,Math.max(0,(through-2)*4));
        const t = Math.min(1,Math.max(0,(step%1-.6)/.4));
        setIteration(1+Math.floor(step)+(still ? 0 : t*t*(3-2*t)));
      }
      if (phase!==target || through!==distance) frame = requestAnimationFrame(paint);
    }
    function update() {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const observer = new ResizeObserver(update);
    observer.observe(node);
    observer.observe(reader);
    const motion = new MutationObserver(update);
    if (world) motion.observe(world,{attributes:true,attributeFilter:["data-motion"]});
    reduced.addEventListener("change",update);
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    paint(performance.now());
    return () => {
      observer.disconnect();
      motion.disconnect();
      reduced.removeEventListener("change",update);
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
      cancelAnimationFrame(frame);
    };
  }, [kind]);
  return <aside className="study-rail" ref={rail} aria-label={zh?"互動推導":"Interactive derivation"}>
    <nav className="rail-tabs" aria-label={zh?"推導步驟":"Derivation steps"}>
      {steps.map(({id,text},i)=><a key={id} href={"#"+id} aria-label={text} title={text}
        style={sceneStyle(i)} aria-current={active===i?"step":undefined}>0{i+1}</a>)}
    </nav>
    <div className="rail-stage"><div>
      {steps.map(({id,text},i) => <span key={id} style={sceneStyle(i)} aria-hidden={active!==i}>{text}</span>)}
    </div></div>
    <StudyFigure kind={kind} zh={zh} remember stage={active} iteration={iteration}/>
  </aside>;
}
