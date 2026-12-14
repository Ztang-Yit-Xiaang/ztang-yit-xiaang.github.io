// Small mathematical examples shared by the notebook index and the reading rail.
import type { ReactNode } from "react";

export const lessonSettings = {
  sketch: { initial: 1, min: 1, max: 64, step: 1, symbol: "n", presets: [1, 2, 8, 32, 64] },
  hutch: { initial: 25, min: 0, max: 90, step: 1, symbol: "θ", presets: [0, 15, 30, 45, 90] },
  budget: { initial: 8, min: 0, max: 29, step: 1, symbol: "q", presets: [0, 8, 14, 23, 29] },
  turbo: { initial: 45, min: 0, max: 360, step: 1, symbol: "θ", presets: [0, 18, 90, 180, 270] },
  projector: { initial: 60, min: 0, max: 180, step: 1, symbol: "θ", presets: [0, 34, 60, 90, 124] },
  leverage: { initial: .1, min: .01, max: 1, step: .01, symbol: "t", presets: [.01, .1, .25, .5, 1] },
  axes: { initial: 35, min: 0, max: 90, step: 1, symbol: "θ", presets: [0, 30, 45, 60, 90] },
  means: { initial: 6, min: 4, max: 12, step: 1, symbol: "b", presets: [4, 6, 9, 10, 12] },
  xor: { initial: 2, min: 0, max: 3, step: .1, symbol: "c", presets: [0, 1, 1.5, 2, 3] },
  chain: { initial: -1, min: -2, max: 2, step: .1, symbol: "w", presets: [-2, -1, 0, 1, 2] },
  projected: { initial: .8, min: .1, max: 2, step: .1, symbol: "s", presets: [.2, .5, .8, 1, 2] },
  td: { initial: 2, min: 0, max: 6, step: .1, symbol: "v", presets: [0, 2, 3, 4, 6] },
  direction: { initial: 135, min: 0, max: 360, step: 5, symbol: "θ", presets: [0, 90, 135, 180, 270] },
  sgd: { initial: 2, min: 1, max: 8, step: 1, symbol: "B", presets: [1, 2, 4, 6, 8] },
  adaptive: { initial: 4, min: 1, max: 6, step: 1, symbol: "t", presets: [1, 2, 3, 4, 6] },
  newton: { initial: 8, min: 1, max: 16, step: 1, symbol: "a", presets: [1, 2, 4, 8, 16] },
  muon: { initial: .5, min: .1, max: 4, step: .1, symbol: "s", presets: [.1, .5, 1, 2, 4] },
  attention: { initial: 1, min: -4, max: 4, step: .1, symbol: "q", presets: [-4, -1, 0, 1, 4] },
  autoregressive: { initial: 4, min: 1, max: 6, step: 1, symbol: "T", presets: [1, 2, 3, 4, 6] },
  vae: { initial: 1, min: -1, max: 3, step: .1, symbol: "μ", presets: [-1, 0, 1, 2, 3] },
  transport: { initial: .5, min: 0, max: .8, step: .01, symbol: "t", presets: [0, .15, .25, .5, .8] },
  diffusion: { initial: .5, min: .05, max: .95, step: .05, symbol: "ᾱ", presets: [.05, .2, .5, .8, .95] },
  flow: { initial: .5, min: 0, max: 1, step: .01, symbol: "t", presets: [0, .25, .5, .75, 1] },
  bellman: { initial: .8, min: 0, max: .99, step: .01, symbol: "γ", presets: [0, .5, .7, .8, .99] },
  policy: { initial: .5, min: .05, max: .95, step: .05, symbol: "p", presets: [.1, .4, .5, .6, .9] },
};
type Lesson = keyof typeof lessonSettings;
export function isLesson(kind: string): kind is Lesson { return Object.hasOwn(lessonSettings, kind); }

const red = "var(--red)", green = "var(--sage)", ink = "var(--ink)", paper = "var(--raised)";
const round = (n: number, decimals = 2) => Number(n.toFixed(decimals));
const range = (length: number) => Array.from({length}, (_, i) => i);
function line(x: number, y: number, X: number, Y: number, color = ink, width = 1.3, dash = "") {
  return <line x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth={width} strokeDasharray={dash} />;
}
function bead(x:number,y:number,X:number,Y:number) {
  return <path className="reading-bead" pathLength="1" d={`M${x} ${y} L${X} ${Y}`}/>;
}
function point(x: number, y: number, color = red, r = 5) {
  return <circle cx={x} cy={y} r={r} fill={color} stroke={paper} strokeWidth={1.6}/>;
}
function label(x: number, y: number, text: ReactNode, color = ink) {
  return <text className="study-coordinate" x={x} y={y} textAnchor="middle" fill={color}>{text}</text>;
}
function curve(fn: (x: number) => number, color = red, start = 40, width = 340) {
  return <polyline points={range(81).map(i => [start + i * width / 80, fn(i / 80)].join(",")).join(" ")}
    fill="none" stroke={color} strokeWidth="2.6" pathLength="1" className="lesson-trace"/>;
}
function bars(names: string[], values: number[], selected: number, unit: number) {
  return <>{line(22, 145, 398, 145)}
    {values.map((v,i) => {
      const x = 210 + (i - (names.length - 1)/2) * (374 / names.length);
      const color = i === selected ? red : green;
      return <g key={i} opacity={i === selected ? 1 : .68}>
        <rect x={x-19} y={145 - Math.max(0,v*unit)} width={38} height={Math.max(.7,Math.abs(v*unit))} fill={color} rx="2"/>
        {label(x, v < 0 ? 164 - v*unit : 135 - v*unit, round(v,3), color)}
        {label(x, 216, names[i])}
      </g>;
    })}</>;
}

export function lessonDiagram(kind: Lesson, n: number, step: number, zh: boolean, iteration = 1) {
  const tr = (en: string, cn: string) => zh ? cn : en;
  // Separate values which would otherwise be printed on top of one another.
  // The indices mark the steps where this particular value changes.
  function rollingLabel(changes: number[], x: number, y: number, text: ReactNode, color = ink) {
    return <g data-roll-in={changes.includes(step) || undefined} data-roll-out={changes.includes(step+1) || undefined}>
      {label(x,y,text,color)}
    </g>;
  }
  function show(name: string, result: string, tip: string, plot: ReactNode) {
    return { reading: [name, result, tip], plot };
  }
  switch (kind) {
    case "sketch": {
      // A fixed replay, with the two collisions first. Expectations use the law, not this sequence.
      const stream = [49,1,25,1,25,25,1,25,49,25,25,49,49,25,25,25,
        25,1,25,49,25,1,25,25,1,49,25,25,49,1,1,25,
        25,25,1,49,25,1,49,49,25,25,49,1,25,49,25,1,
        1,25,25,1,49,25,25,25,25,49,1,25,49,25,1,1];
      const trial=stream[n-1], together=trial!==25;
      let sum=0;
      const means=stream.map((v,i)=>(sum+=v)/(i+1));
      const mean=means[n-1], x=(i:number)=>42+344*i/63, y=(v:number)=>182-v*3;
      return show(tr("Replay","重播至"),step<2?"Z = "+trial:step===2?"E = 25":"avg = "+round(mean),[
        tr("Start with 3² + 4². Follow the two paths.","先算 3² + 4²，再看兩條路徑。"),
        together?tr("A collision leaves a cross term.","兩數相撞，留下交叉項。"):tr("Separate counters give the exact answer.","各走一格，恰好算對。"),
        tr("Three outcomes. The ring marks this draw.","三種結果，下方是機率，圈出本次結果。"),
        tr("Red is the running mean. Dots are individual draws.","紅線是累計平均，散點是每次估計。"),
      ][step], step<2 ? <>
        {[126,294].map((cx,i)=>{
          const end=i===0||together?126:294, color=i===0?green:red;
          return <g key={cx}>
            {label(cx,28,i===0?"+3":trial===1?"−4":"+4",color)}
            <path d={`M${cx} 44 C${cx} 102 ${end} 72 ${end} 136`} stroke={color} strokeWidth="3" fill="none" pathLength="1" className="lesson-trace"/>
            <path d={`M${cx} 44 C${cx} 102 ${end} 72 ${end} 136`} pathLength="1" className="reading-bead" fill="none" stroke="none"/>
            {point(cx,44,color,6)}
            <path d={`M${cx-49} 113 v49 h98 v-49`} fill="none" stroke={ink} strokeWidth="2"/>
            {label(cx,151,i===0?(together?trial===1?"−1":"7":"3"):together?"0":"4")}
          </g>;
        })}
        {rollingLabel([1],210,207,step===0?"3² + 4² = 25":trial===1?"25 − 24 = 1":together?"25 + 24 = 49":"9 + 16 = 25",red)}
      </> : step===2 ? <>
        {line(18,y(25),404,y(25),ink,1,"5 5")}
        {[1,25,49].map((v,i)=><g key={v}>
          {line(80+i*130,182,80+i*130,y(v),i===1?green:red,22)}
          {label(80+i*130,y(v)-12,v)}
          {label(80+i*130,211,i===1?"½":"¼")}
          {trial===v && <circle cx={80+i*130} cy={y(v)-17} r="16" stroke={red} strokeWidth="1.6" fill="none"/>}
        </g>)}
      </> : <>
        {[1,25,49].map(v=><g key={v}>
          {line(38,y(v),392,y(v),v===25?green:ink,1,v===25?"6 4":"1 6")}{label(19,y(v)+5,v)}
        </g>)}
        {means.map((_,i)=><circle key={i} cx={x(i)} cy={y(stream[i])} r="3.1" opacity={i < n ? .55 : .14} fill={green}/>)}
        <polyline fill="none" stroke={red} strokeWidth="2.6" points={means.slice(0,n).map((v,i)=>[x(i),y(v)].join(",")).join(" ")}/>
        {point(x(n-1),y(mean),red,6)}
        {label(49,210,"1")}{label(210,210,"n = "+n)}{label(384,210,"64")}
        {label(295,25,"Z = "+trial,red)}
      </>);
    }
    case "projector":
    case "hutch":
    case "turbo": {
      const a=n*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
      const center=210, base=115;
      const axis=(length:number)=>line(center-length*c,base+length*s,center+length*c,base-length*s,green,1.7,"6 4");
      const arrow=(x:number,y:number,color:string)=> <g>
        {line(center,base,center+x,base-y,color,2.7)}{point(center+x,base-y,color,5)}
      </g>;
      const plane=<>{line(69,base,351,base,ink,1,"2 5")}{line(center,14,center,216,ink,1,"2 5")}{label(40,29,n+"°")}</>;
      if(kind==="projector"){
        const t=3*c+2*s, px=26*t*c, py=26*t*s;
        return show(tr("Angle","角度"),["uᵀx = "+round(t),"‖Px‖² = "+round(t*t),"uᵀr = 0","‖r‖² = "+round(13-t*t)][step],[
          tr("Rotate the dashed line under the vector.","轉動虛線，紅色向量保持不動。"),
          tr("Green is the nearest point on the line.","綠點是直線上最近的點。"),
          tr("The residual is perpendicular to the line.","殘差與直線垂直。"),
          tr("The two squared lengths sum to 13.","兩段長度的平方和固定為 13。"),
        ][step], <>{plane}{axis(105)}{arrow(78,52,red)}
          {label(342,57,"(3, 2)",red)}
          {step>=1 && arrow(px,py,green)}
          {step>=2 && line(center+px,base-py,288,63,ink,2,"4 3")}
          {step>=2 && bead(288,63,center+px,base-py)}
          {step===3 && label(210,218,round(t*t)+" + "+round(13-t*t)+" = 13")}
        </>);
      }
      if(kind==="hutch"){
        const captured=5+8*c*s, residual=10-captured;
        const spread=2*residual*c*s;
        return show(tr("Basis","基底角"),["tr = 10","qᵀAq = "+round(captured),"tr H = "+round(residual),"Var = "+round(spread**2)][step],[
          tr("The long axis has eigenvalue 9.","長軸對應特徵值 9。"),
          tr("Green is the exact part.","綠色是先算準的部分。"),
          tr("Only the perpendicular direction remains.","剩下的方向和基底垂直。"),
          tr("Direct probes in red. Split estimates in green.","紅色直接估計，綠色先分解再估計。"),
        ][step],step===3 ? <>
          {line(210,28,210,184,ink,1.4,"4 4")}
          {label(210,21,"tr = 10")}
          {[8,spread].map((d,i)=><g key={i}>
            {line(210-18*d,70+90*i,210+18*d,70+90*i,i?green:red,3)}
            {[-1,1].map(sign=><g key={sign}>
              {point(210+sign*18*d,70+90*i,i?green:red,6)}
            </g>)}
            {label(210,102+i*90,"10 ± "+round(d),i?green:red)}
          </g>)}
        </> : <>{plane}
          <ellipse cx="210" cy="115" rx="124" ry="41.33" transform="rotate(-45 210 115)" fill="none" stroke={red} strokeWidth="2"/>
          {axis(112)}{arrow(41.33*Math.sqrt(captured)*c,41.33*Math.sqrt(captured)*s,green)}
          {step===2 && arrow(-30*s,30*c,ink)}
          {step>=1 && <>{line(34,51,34,51+13*captured,green,13)}{line(34,51+13*captured,34,181,red,13)}
            {label(73,204,round(captured)+" + "+round(residual))}</>}
        </>);
      }
      const exact=.8*c+.6*s, coarse=.75*(c+s), error=exact-coarse;
      // Conditional MSE for two independent Gaussian rows, a unit query and a fixed residual.
      const rawRisk=(t:number)=>(.05*Math.cos(2*Math.PI*t)-.15*Math.sin(2*Math.PI*t))**2;
      const correctedRisk=(raw:number)=>(Math.PI*.025/2-raw)/2;
      const raw=rawRisk(n/360), corrected=correctedRisk(raw);
      const riskY=(v:number)=>181-5850*v, cursor=40+n*340/360;
      return show(tr("Query","查詢角"),["xᵀy = "+round(exact,3),"‖r‖² = 0.025","rᵀy = "+round(error,3),"MSE = "+corrected.toFixed(4)][step],[
        tr("Turn the query. The key stays still.","轉動查詢，鍵向量固定。"),
        tr("Dashed segment is the discarded residual.","虛線是被捨去的殘差。"),
        tr("The same residual can change sign.","同一段殘差，內積可以變號。"),
        tr("Red is coarse MSE. Green is corrected MSE for k = 2.","紅線是粗估的均方誤差，綠線是兩個符號修正後的值。"),
      ][step],step<2?<>{plane}{arrow(80,60,red)}{arrow(99*c,99*s,green)}
        {label(327,59,"x",red)}
        {step===1&&<>{arrow(75,75,ink)}{line(285,40,290,55,red,2,"2 2")}{label(304,29,"x̃")}</>}
      </>:step===3?<>
        {line(40,181,380,181,ink,1)}
        {line(40,riskY(.025),380,riskY(.025),ink,1,"3 5")}
        {label(62,22,"0.025")}{label(21,186,"0")}{label(353,22,n+"°")}
        {curve(t=>riskY(rawRisk(t)),red)}
        {curve(t=>riskY(correctedRisk(rawRisk(t))),green)}
        {line(cursor,32,cursor,181,ink,1.3,"4 4")}
        {point(cursor,riskY(raw),red,5)}{point(cursor,riskY(corrected),green,5)}
        {label(104,216,"x̃ · "+raw.toFixed(4),red)}{label(309,216,"QJL · "+corrected.toFixed(4),green)}
      </>:<>
        {line(35,112,385,112,ink,1,"3 4")}
        {curve(t=>112-73*(.8*Math.cos(2*Math.PI*t)+.6*Math.sin(2*Math.PI*t)),green)}
        {curve(t=>112-73*.75*(Math.cos(2*Math.PI*t)+Math.sin(2*Math.PI*t)),red)}
        {line(cursor,22,cursor,195,ink,1,"4 4")}
        {point(cursor,112-73*coarse,red)}
        {point(cursor,112-73*exact,green)}
        {label(105,218,"xᵀy "+round(exact,3),green)}{label(303,218,"x̃ᵀy "+round(coarse,3),red)}
      </>);
    }
    case "budget": {
      const left=60-2*n;
      const cost=200/left;
      const recorded=[[60,8,14],[96,18,23],[160,35,38],[256,70,61]];
      return show(tr("Width","草圖寬度"), ["ℓ = "+left,"ℓ = "+left,n===29?"ℓ′ = 0":"Δ > "+round(cost,2)+"%","q / m = "+round(n/60*100,1)+"%"][step],[
        tr("Each column costs two products at full rank.","滿秩時，每欄花兩次乘法。"),
        tr("Green counts fresh final probes.","綠色是最後可用的獨立探針。"),
        n===29?tr("One more column leaves no probes.","再加一欄就沒有探針了。"):tr("Required drop in single-probe variance.","單次探針變異數需要降低的比例。"),
        tr("Green minima, red 24% rule. Line is your share.","綠點是紀錄最低點，紅點是 24% 規則，虛線是你的比例。"),
      ][step],step===3?<>{line(91+300*n/30,21,91+300*n/30,196,ink,1,"3 5")}
        {recorded.map(([m,q,b],i)=><g key={m}>
          {label(47,45+45*i,"m "+m)}{line(91,40+45*i,391,40+45*i,ink,1)}
          {point(91+600*q/m,40+45*i,green,7)}{point(91+600*b/m,40+45*i,red,5)}
        </g>)}
        {label(91,218,"0%")}{label(391,218,"50%")}
      </>:<>
        {range(60).map(i=><rect key={i} x={37+23*(i%15)} y={48+29*Math.floor(i/15)} width="18" height="21" rx="3"
          fill={i<n?red:i<2*n?ink:green} opacity={step===0 && i>=2*n ? .26 : 1}/>)}
        {label(210,28,"q + r + ℓ = 60")}
        {label(84,189,"AS · "+n,red)}{label(207,189,"AQ · "+n)}{label(335,189,"Hg · "+left,green)}
        {step===2&&label(210,219,"ℓ  "+left+" → "+(left-2))}
      </>);
    }
    case "leverage": {
      const share=n*n/(2+n*n), ell=step>=2;
      return show(tr("Scale","尺度"),["t = "+n,"p₃ = "+round(100*share,3)+"%","ℓ₃ = 1","rank = 1"][step],[
        tr("Only row 3 sees the second coordinate.","只有第三列看得到第二個座標。"),
        tr("Length sampling can almost miss row 3.","看長度抽樣，幾乎會漏掉第三列。"),
        tr("Green bars use squared row norms of Q.","綠色長條是 Q 每列的長度平方。"),
        tr("Delete row 3 and one direction disappears.","刪掉第三列，少了一個方向。"),
      ][step], <>
        {line(52,174,191,174,ink)}{line(52,174,52,43,ink)}
        {line(52,174,174,174,green,4)}{point(174,174,green)}
        {line(52,174,52,174-122*n,red,3,step===3?"4 4":"")}
        {step!==3&&point(52,174-122*n,red)}
        {label(128,202,"a₁ = a₂")}{rollingLabel([3],91,27,step===3?"× a₃":"a₃",red)}
        {[1,1,n].map((v,i)=>{
          const score=ell?[.5,.5,1][i]:step===0?v:v*v/(2+n*n);
          return <g key={i} opacity={step===3&&i===2 ? .2 : 1}>
            {line(236,60+60*i,236+140*score,60+60*i,ell?green:red,12)}
            {rollingLabel([1,2],283,45+60*i,(i+1)+" · "+round(score,5))}
          </g>;
        })}
      </>);
    }
    case "axes": {
      const a = n*Math.PI/180, c = Math.cos(a), s = Math.sin(a);
      const variance = 9*c*c + 2.5*s*s;
      const fisher = 9*s*s/(9*c*c + .25*s*s);
      const xy = (x: number, y: number) => [210+27*x, 115-27*y] as const;
      const values = ["θ = "+n+"°", "Var = "+round(variance), "MSE = "+round(11.5-variance), "J = "+round(fisher)];
      return show(tr("Degrees","角度"), values[step], [
        tr("Each color marks a class.","兩種顏色代表兩個類別。"),
        tr("Compare the spread of the small dots.","看投影後的小點散得多開。"),
        tr("Dashed lengths are reconstruction errors.","虛線長度是重建誤差。"),
        tr("Rings mark projected class means.","圓環標出投影後的類別平均。"),
      ][step], <>
        {line(78,115,342,115,ink,1,"2 5")}{line(210,12,210,218,ink,1,"2 5")}
        {line(...xy(-3.8*c,-3.8*s),...xy(3.8*c,3.8*s),ink,2)}
        {[-3,3].flatMap(x=>[-2,-1,1,2].map(y=>{
          const t = x*c+y*s, color = y>0 ? red : green;
          const foot = xy(t*c,t*s);
          return <g key={x+","+y}>
            {step===2 && line(...xy(x,y),...foot,color,1.6,"4 3")}
            {step===2 && bead(...xy(x,y),...foot)}
            {point(...xy(x,y),color,6)}
            {step>0 && point(...foot,color,4)}
          </g>;
        }))}
        {step===3 && [-1.5,1.5].map(y=>{
          const [cx,cy]=xy(y*s*c,y*s*s);
          return <circle key={y} cx={cx} cy={cy} r={y>0?9:12} fill="none" stroke={y>0?red:green} strokeWidth="2.5"/>;
        })}
        {label(45,36,n+"°")}{label(370,120,"x")}{label(232,22,"y")}
      </>);
    }
    case "means": {
      const data = [0,1,5,6,10,12], x = (v:number)=>36+29*v;
      const group = (v:number)=>v<=n/2 ? 0 : 1;
      const centers = [0,1].map(i=>{
        const members = data.filter(v=>group(v)===i);
        return members.reduce((a,b)=>a+b,0)/members.length;
      });
      const cut = (centers[0]+centers[1])/2;
      const cost = data.reduce((sum,v)=>sum+(v-centers[group(v)])**2,0);
      const boundary = step===3 ? cut : n/2;
      return show(tr("Start","右初值"), ["b = "+n,"m = "+round(boundary),"μ = "+centers.map(v=>round(v)).join(", "),"WSS = "+round(cost)][step], [
        tr("Keep the first center at zero.","左中心固定從零開始。"),
        tr("Ties go to the left.","到兩邊一樣遠就分到左邊。"),
        tr("Move each center to its group mean.","把中心移到各組的平均值。"),
        tr("Stable split. Compare starts 6 and 12.","分組已穩定。比較起點 6 和 12。"),
      ][step], <>
        {line(22,130,398,130)}
        {step>0 && line(x(boundary),48,x(boundary),185,ink,1.5,"4 4")}
        {data.map(v=>{
          const i=group(v), color=i===0?green:red;
          return <g key={v}>
            {step>=2 && line(x(v),130,x(centers[i]),65,color)}
            {step===2 && bead(x(v),130,x(centers[i]),65)}
            {point(x(v),130,step===0?ink:color,6)}{label(x(v),158,v)}
          </g>;
        })}
        {(step<2?[0,n]:centers).map((v,i)=><g key={i}>
          {point(x(v),65,i===0?green:red,10)}{rollingLabel([2],x(v),39,round(v))}
        </g>)}
        {step>0 && rollingLabel([3],x(boundary),207,"m = "+round(boundary))}
      </>);
    }
    case "xor": {
      const y=(v:number)=>146-54*v;
      const score=2-n;
      return show(tr("Coefficient","係數"),["c = "+n,"f(2) = "+round(score),"f(2) = "+round(score),n>1.5?"4 / 4":"3 / 4"][step],[
        tr("Opposite corners have equal labels.","對角頂點的標籤相同。"),
        tr("Both positive points have sum one.","兩個正例的座標和都是 1。"),
        tr("Subtract the second hinge after one.","越過 1 後，減去第二個折線項。"),
        tr("Scores of at least 0.5 predict one.","分數大於或等於 0.5 就判為 1。"),
      ][step], step<2 ? <>
        {line(143,181,277,181)}{line(277,181,277,47)}{line(277,47,143,47)}{line(143,47,143,181)}
        {line(143,47,277,181,red,2,"5 4")}{line(143,181,277,47,green,2,"5 4")}
        {[0,1].flatMap(i=>[0,1].map(j=><g key={i*2+j}>
          {point(143+134*i,181-134*j,i===j?green:red,9)}
          {rollingLabel([1],143+134*i,(j?24:211),step===0?"("+i+", "+j+")":"s = "+(i+j))}
        </g>))}
        {step===1 && point(210,114,red,9)}
      </> : <>
        {line(40,146,380,146)}
        {step===3 ? line(40,y(.5),380,y(.5),ink,1.4,"5 4") : line(55,y(0),365,y(2),green,1.6,"4 4")}
        {line(55,y(0),210,y(1),red,3)}{line(210,y(1),365,y(score),red,3)}
        <path className="reading-bead" pathLength="1" d={`M55 ${y(0)} L210 ${y(1)} L365 ${y(score)}`}/>
        {[0,1,score].map((v,i)=><g key={i}>
          {point(55+i*155,y(v),i===1?red:green,6)}
          {label(55+i*155,y(v)-14,round(v))}
          {label(55+i*155,222,"s = "+i)}
        </g>)}
      </>);
    }
    case "chain": {
      const z=Math.max(0,2*n), p=1/(1+Math.exp(-z));
      const data=n>0?2*(p-1):0, penalty=.1*n;
      const v=[z,p,data,data+penalty][step];
      return show(tr("Weight","權重"), ["z","p","g₁","g"][step]+" = "+round(v,4), [
        tr("The red branch opens for positive w.","權重大於零時，紅色路徑開啟。"),
        tr("A zero logit gives probability 0.5.","輸入為零時，機率為 0.5。"),
        tr("Use a zero backward multiplier at zero.","在轉折點採用回傳乘數 0。"),
        tr("Green adds 0.1w even with the gate shut.","即使閘門關上，綠色支路仍加上 0.1w。"),
      ][step], <>
        {label(55,119,"w = "+n)}
        {line(86,102,146,60,red,2,n>0?"":"4 4")}
        {point(146,60,n>0?red:ink,7)}{label(146,39,"z = "+round(z))}
        {step>0 && <>{line(153,60,284,60,red,2)}{point(284,60,red,7)}{label(284,39,"p = "+round(p,3))}</>}
        {step>1 && label(217,94,"g₁ = "+round(data,3),red)}
        {step===3 && <>
          {line(86,126,146,174,green,2)}{line(146,174,284,174,green,2)}
          <path className="reading-bead" pathLength="1" d="M86 126 L146 174 H284 L368 117"/>
          {point(146,174,green,7)}{point(284,174,green,7)}
          {label(217,202,"g₂ = "+round(penalty,3),green)}
          {line(284,60,368,117,red,2)}{line(284,174,368,117,green,2)}
          {point(368,117,ink,7)}{label(392,123,"+")}
        </>}
      </>);
    }
    case "projected": {
      const x=(v:number)=>30+70*v, y=(v:number)=>171-30*(v-3)**2/2;
      const start=step===3?2:1, trial=start+n*(3-start), next=Math.min(2,trial);
      return show(tr("Step","步長"),["Δx = "+round(trial-start),"y = "+round(trial),"x⁺ = "+round(next),"G = 0"][step], [
        tr("The thick segment is feasible.","粗線標出可行區間。"),
        tr("Red marks the unconstrained step.","紅點是尚未投影的落點。"),
        tr("Green marks the nearest feasible point.","綠點是最近的可行點。"),
        tr("Restart at 2. Every step returns to 2.","從 2 再出發，每一步都投影回 2。"),
      ][step], <>
        {curve(t=>y(5*t),ink,30,350)}
        {line(x(0),190,x(5),190,ink)}{line(x(0),190,x(2),190,green,5)}
        {line(x(2),24,x(2),190,green,1.5,"3 4")}
        {[0,1,2,3,4,5].map(v=><g key={v}>{label(x(v),214,v)}</g>)}
        {point(x(start),y(start),ink,6)}
        {step===0 && line(x(.24),y(1)-45.6,x(1.9),y(1)+54,red,2)}
        {step>0 && <>
          {line(x(start),y(start),x(trial),y(trial),red,1.5,"4 3")}
          {point(x(trial),y(trial),red,7)}
          {rollingLabel([3],x(trial),y(trial)-22,round(trial),red)}
        </>}
        {step>=2 && <>
          {line(x(trial),55,x(next),55,green,2)}
          {bead(x(trial),55,x(next),55)}
          {line(x(next),55,x(next),y(next),green,1.5,"4 4")}
          {point(x(trial),55,red,6)}{point(x(next),55,green,5)}
          {point(x(next),y(next),green,5)}{rollingLabel([3],x(next),35,round(next),green)}
        </>}
      </>);
    }
    case "td": {
      const target=.9*n;
      const mc=step===3?2.3:3.6, td=step===3?.5+.5*target:target;
      return show(tr("B estimate","B 估值"), ["V(B) = "+n,"MC = 3.6","TD = "+round(td),"A → "+round(td,3)][step],[
        tr("Read the two rewards in order.","依序讀出兩次獎勵。"),
        tr("Discount the final reward once.","最後的獎勵折現一次。"),
        tr("Red substitutes B’s current estimate.","紅線換成 B 的當前估值。"),
        tr("Both updates move halfway from 1.","兩種更新都從 1 向目標走一半。"),
      ][step], <>
        {line(60,50,360,50)}
        {[60,210,360].map((v,i)=><g key={i}>
          {point(v,50,i===1?red:green,8)}{label(v,83,["A = 1","B = "+n,"∅"][i])}
        </g>)}
        {label(135,35,"+0")}{label(285,35,"+4")}
        {step>0 && [mc,td].slice(0,step===1?1:2).map((v,i)=>{
          const color=i?red:green, y=127+53*i;
          return <g key={i}>
            {label(41,y+5,i?"TD":"MC",color)}
            {line(77,y,360,y,ink,1,"2 5")}
            {line(77,y,77+49*v,y,color,5)}{point(77+49*v,y,color,6)}
            {bead(step===3?126:77,y,77+49*v,y)}
            {rollingLabel([3],77+49*v,y-14,round(v,3),color)}
          </g>;
        })}
        {step===3 && <>{line(126,112,126,202,ink,1.5,"3 3")}{label(126,220,"1")}</>}
      </>);
    }
    case "direction": {
      const angle = n * Math.PI/180, c = Math.cos(angle), s = Math.sin(angle);
      const x = 210+82*(.6*c-.8*s), y = 115-82*(.8*c+.6*s);
      return show(tr("Angle °","角度 °"), "gᵀd = " + round(5*c),
        [tr("Turn the red direction relative to g.","轉動紅色方向，觀察它與 g 的夾角。"),tr("The dashed projection determines the slope.","虛線投影決定斜率。"),tr("The lower bound −5 is attained at 180°.","轉到 180° 就達到下界 −5。"),tr("Square budget, corner (−1, −1) gives −7.","正方形預算的左下角給出 −7。")][step],
        <>
          {line(48,115,372,115,green,1)}{line(210,11,210,219,green,1)}
          <circle cx="210" cy="115" r="82" fill={green} fillOpacity=".08" stroke={green} strokeWidth="2"/>
          {step === 3 && <><rect x="128" y="33" width="164" height="164" fill="none" stroke={red} strokeDasharray="4 4"/>{point(128,197)}{label(92,205,"−7",red)}</>}
          {line(210,115,272,32,green,3)}{point(272,32,green)}{label(287,27,"g",green)}
          {step > 0 && line(x,y,210+49.2*c,115-65.6*c,ink,1.7,"4 4")}
          {step >= 2 && <>{line(210,115,160.8,180.6,green,2,"4 3")}{point(160.8,180.6,green)}{label(164,209,"−g/5",green)}</>}
          {line(210,115,x,y,red,3)}{point(x,y)}{point(210,115,ink,4)}{label(53,35,n+"°",red)}
        </>);
    }
    case "sgd": {
      const g=[2,-4,0,-6,-1,-3,-2,-2], mean=g.slice(0,n).reduce((a,b)=>a+b,0)/n;
      const sigma=Math.sqrt(5.25/n), m=-1.8+.1*mean;
      const x=(v:number)=>210+40*(v+2);
      return show(tr("Batch","批次"), step===2 ? "σ = "+round(sigma) : step===3 ? "m = "+round(m) : "ĝ = "+round(mean),
        [tr("All eight derivatives average to −2.","八筆導數的平均是 −2。"),tr("Red dots form the selected prefix.","紅點是選入的前幾筆。"),tr("Top with replacement, bottom without.","上方放回抽樣，下方不放回。"),tr("Old momentum −2 tempers this batch.","前次動量 −2 緩和本批次的影響。")][step],
        <>
          {line(28,121,392,121)}{line(210,34,210,179,green,2,"3 4")}
          {[-6,-4,-2,0,2].map(v=><g key={v}>{label(x(v),206,v)}</g>)}
          {step===2 ? [sigma,sigma*Math.sqrt((8-n)/7)].map((sd,i)=><g key={i}>
            {line(x(-2-sd),73+i*76,x(-2+sd),73+i*76,i?green:red,7)}{label(210,57+i*76,"± "+round(sd))}</g>) :
            g.map((v,i)=><g key={i}>{point(x(v),106-(i>=5?(i-5)*18:0),i<n && step>0?red:green,8)}</g>)}
          {step!==2 && <>{label(210,34,"μ = −2", green)}{step>0 && <>{line(x(mean),121,x(mean),161,red,2)}{point(x(mean),161)}</>}
            {step===3 && <>{line(x(mean),161,x(m),161,green,3)}{point(x(m),161,green,8)}</>}</>}
        </>);
    }
    case "adaptive": {
      const gs=[1,1,8,1,1,-1];
      let G=0,m=0,v=0;
      for(const g of gs.slice(0,n)){ G+=g*g; m=.9*m+.1*g; v=.9*v+.1*g*g; }
      const adam=m/Math.sqrt(v*(1-.9**n));
      const values=[gs[n-1]/Math.sqrt(G),gs[n-1]/Math.sqrt(v),adam,adam+.2];
      const names=["AdaGrad","RMSProp","Adam","AdamW"];
      return show(tr("Update","更新"),"u = "+round(values[step],3),
        [tr("Squared gradients accumulate.","累積梯度平方。"),tr("A moving average forgets the spike.","移動平均逐漸忘記尖峰。"),tr("Both moments use bias correction.","兩個動差都做偏差修正。"),tr("A fixed weight of 2 adds 0.2.","權重固定為 2，方向加上 0.2。")][step],
        <>{label(210,22,"g"+ " = "+gs[n-1]+"    ·    t = "+n)}{bars(names,values,step,30)}</>);
    }
    case "newton": {
      const end=[[1-1/n,0],[0,0],[.5,1/(n+1)],[0,0]][step];
      const x=172+122*end[0],y=146-94*end[1];
      return show(tr("Curvature","曲率"),"("+round(end[0])+", "+round(end[1])+")",
        [tr("Gradient step of size 1/a.","梯度步長為 1/a。"),tr("Newton solves both axes at once.","牛頓步同時解出兩軸。"),tr("Adding I shortens the step.","加上單位矩陣後步伐縮短。"),tr("A vertical secant recovers a.","垂直割線還原了曲率 a。")][step],
        <>
          {[.24,.53,.84,1.1,1.36,1.7,2.1,2.7,3.5,4.1].map(t=><ellipse key={t} cx="172" cy="146" rx={122*t} ry={94*t/Math.sqrt(n)} fill="none" stroke={green} opacity=".57"/>)}
          {point(172,146,ink,5)}{label(167,172,"0")}{point(294,52,ink)}{label(309,34,"(1,1)")}
          {step===3 && line(294,52,294,146,ink,2,"3 3")}
          {line(294,52,x,y,red,3)}{point(x,y,red,7)}{rollingLabel([1,2,3],80,29,["GD","Newton","λ = 1","BFGS"][step],red)}
        </>);
    }
    case "muon": {
      const norm=Math.hypot(4,n);
      const count = step===2 ? iteration : 5;
      const between = !Number.isInteger(count);
      const polynomial = (z: number) => z*(3.4445-4.775*z*z+2.0315*z**4);
      function transform(z: number) {
        if(step===0)return z;
        if(step===1)return 1;
        z/=norm;
        for(let i=0; i<Math.floor(count); i++) z=polynomial(z);
        return between ? z+(polynomial(z)-z)*(count%1) : z;
      }
      const a=transform(4), b=transform(n), scale=step===0?23:74;
      return show(tr("Minor axis","短軸"),round(a,3)+" × "+round(b,3),
        [tr("Raw momentum stretches the circle.","原始動量拉長單位圓。"),tr("The ideal polar factor has unit radii.","理想極因子的兩條半軸都是一。"),between ? tr("Radii interpolated between iterations.","圖中半軸為兩次迭代間的插值。") : tr("Scroll through the polynomial updates.","捲動查看各次多項式迭代。"),tr("Five iterations only approximate the circle.","五次迭代只近似圓形。")][step],
        <>
          {line(58,115,362,115,green)}{line(210,12,210,218,green)}
          <circle cx="210" cy="115" r={scale} stroke={green} strokeDasharray="4 4" fill="none" strokeWidth="2"/>
          <ellipse cx="210" cy="115" rx={a*scale} ry={b*scale} stroke={red} strokeWidth="2.5" fill={red} fillOpacity=".07"/>
          {range(16).map(i=><g key={i}>{point(210+a*scale*Math.cos(i*Math.PI/8),115+b*scale*Math.sin(i*Math.PI/8),red,3.5)}</g>)}
          {rollingLabel([1,2,3],60,34,["M","UVᵀ",between ? `NS ${Math.floor(count)}→${Math.ceil(count)}` : "NS × "+iteration,"NS × 5"][step])}
        </>);
    }
    case "attention": {
      const values=[2,8,5], scores=[-n,0,n], total=scores.reduce((a,s)=>a+Math.exp(s),0);
      const weights=scores.map(s=>Math.exp(s)/total);
      const terms=values.map((v,i)=>v*weights[i]);
      const output=terms.reduce((a,b)=>a+b,0);
      return show(tr("Query","查詢"),"o = "+round(output,3),
        [tr("Each key carries a different value.","每個鍵攜帶不同的值。"),tr("Line widths encode softmax weights.","線寬代表正規化權重。"),tr("Sum the three weighted contributions.","加總三條路徑的貢獻。"),tr("One head stays between 2 and 8.","單一頭的結果介於二與八。")][step],
        <>
          {weights.map((w,i)=>{
            const y=44+i*70;
            const route = `M52 114 Q101 ${y} 145 ${y} H258 Q310 ${y} 362 114`;
            return <g key={i}>
              <path d={route} fill="none" stroke={i===1?green:red} strokeWidth={1+17*w} opacity={step===0 ? .3:.69}/>
              <path d={route} pathLength="1" className="reading-bead"/>
              {point(145,y,green,7)}{point(258,y,red,7)}
              {label(145,y-16,"k="+(i-1))}{label(258,y-16,"v="+values[i])}
              {rollingLabel([1,2],201,y+6,step===0?"s="+round(scores[i]):step===1?round(w,3):round(terms[i],3))}
            </g>;
          })}
          {point(52,114,green,11)}{point(362,114,red,11)}
          {label(42,86,"q="+n)}{label(368,86,round(output),red)}
          {step===3 && <>{line(52,214,362,214,green,2)}{point(52+310*(output-2)/6,214)}{label(33,219,"2")}{label(383,219,"8")}</>}
        </>);
    }
    case "autoregressive": {
      const probs=[.8,.5,.9,.6,.7,.4], p=probs.slice(0,n).reduce((a,b)=>a*b,1);
      return show(tr("Tokens","詞元"),["P = "+round(p,4),n*(n+1)/2+" / 36","NLL = "+round(-Math.log(p),3),"KV × "+n][step],
        [tr("Multiply the first T probabilities.","前 T 個條件機率連乘。"),tr("Future inputs are masked.","遮住未來輸入。"),tr("Each new token adds a log loss.","每個詞元多一項對數損失。"),tr("Only the newest query needs a new row.","只有最新查詢需要新的一列。")][step],
        <>
          {range(6).map(i=><g key={i}>
            {range(6).map(j=><rect key={j} x={22+j*35} y={12+i*35} width="26" height="26" rx="2"
              fill={i===n-1?red:green} opacity={i>=n || (step===0 ? j!==i : j>i) ? .1:i===n-1?1:step===3 ? .36:.68}/>)}
            {label(247,30+i*35,i+1)}
            {rollingLabel([2,3],331,30+i*35,step===3?(i<n?"K   V":"·"):step===2?round(-Math.log(probs[i]),3):"p = "+probs[i],i===n-1?red:green)}
          </g>)}
          {line(275,12,275,213,green)}
        </>);
    }
    case "vae": {
      const R=((2-n)**2+.5)/2,K=(n*n-.5+Math.log(2))/2;
      const normal=(x:number,u:number,variance:number)=>190-105*Math.exp(-((x-u)**2)/(2*variance))/Math.sqrt(variance);
      const sample=n+Math.SQRT1_2;
      return show(tr("Mean","均值"),["μ = "+n,"KL = "+round(K),"R+K = "+round(R+K),"z = "+round(sample)][step],
        [tr("Red encoder, green prior.","紅色是編碼分布，綠色是先驗。"),tr("Dashed curve is the exact posterior.","虛線是精確後驗。"),"R = "+round(R)+"   ·   K = "+round(K),tr("Same noise draw, ε = 1.","固定同一次雜訊 ε = 1。")][step],
        <>
          {line(34,190,386,190)}{curve(t=>normal(6*t-2,0,1),green)}
          {step>0&&<g strokeDasharray="4 4">{curve(t=>normal(6*t-2,1,.5),ink)}</g>}
          {curve(t=>normal(6*t-2,n,.5))}
          {[-2,-1,0,1,2,3,4].map(i=><g key={i}>{label(40+(i+2)*340/6,214,i)}</g>)}
          {point(40+(2+n)*340/6,normal(n,n,.5))}
          {step===2&&label(210,26,"R = "+round(R)+"   K = "+round(K))}
          {step===3&&<>{line(40+(2+sample)*340/6,68,40+(2+sample)*340/6,190,red,2,"4 3")}{point(40+(2+sample)*340/6,190)}</>}
        </>);
    }
    case "transport": {
      // X = ±2 with equal prior mass. Condition on x = .5 at time n for every panel.
      const x=.5, b=1-n;
      const mean=(t:number,y:number)=>2*Math.tanh(2*t*y/(1-t)**2);
      const m=mean(n,x), p=(m+2)/4, noise=(x-n*m)/b, score=-noise/b, speed=m-noise;
      const half=x+(m-x)/4, end=x+(m-x)/2;
      // At the midpoint only 3b/4 of the original remaining time is left.
      const split=half+(mean(n+b/4,half)-half)/3;
      const y=(v:number)=>194-107*v;
      const kernel=(u:number,sign:number)=>Math.exp(-.5*((6*u-3-sign*2*n)/b)**2);
      const density=(u:number)=>187-72*(kernel(u,1)+kernel(u,-1));
      return show(tr("Time","時間"),
        [p>.99995?"P(+) > 99.99%":"P(+) = "+round(100*p,2)+"%","m = "+round(m,3),"u = "+round(speed,3),"Δ = "+round(Math.abs(split-end),4)][step],
        [tr("x stays at 0.5. Heights rescale with time.","虛線固定在觀測值 0.5，曲線高度依時間縮放。"),
         tr("Weights at the two endpoints determine the mean.","用兩個端點的後驗機率算出綠色平均值。"),
         tr("Read each signed prediction from the zero line.","由零線向左右讀出雜訊、分數與速度。"),
         tr("Red takes one step. Green reevaluates halfway.","紅線走一步，綠線在半途重算速度。")][step],
        step===0?<>
          {line(40,187,380,187)}
          {[-2,0,2].map(v=><g key={v}>{label(210+v*340/6,212,v)}</g>)}
          {[-1,1].map(sign=><g key={sign}>
            <path d={"M40 187 "+range(81).map(i=>"L"+(40+340*i/80)+" "+(187-72*kernel(i/80,sign))).join(" ")+" L380 187 Z"} fill={sign<0?red:green} opacity=".27"/>
          </g>)}
          {curve(density,ink)}
          <polyline className="reading-bead" pathLength="1" points={range(65).map(i=>{
            const u=7*i/(12*64);
            return [40+340*u,density(u)].join(",");
          }).join(" ")}/>
          {line(210+340/12,40,210+340/12,187,ink,1.4,"4 4")}
          {point(210+340/12,density(7/12),green,6)}{label(210+340/12,27,"x = 0.5")}
        </>:step===1?<>
          {[1-p,p].map((v,i)=><g key={i}>
            {line(70+i*280,150,70+i*280,150-100*v,ink,24)}
            {bead(70+i*280,150,70+i*280,150-100*v)}
            {label(70+i*280,132-100*v,v<.00005?"< 0.01%":v>.99995?"> 99.99%":round(100*v,2)+"%")}
          </g>)}
          {line(70,150,350,150)}{point(210+70*m,150,green,8)}
          {label(70,182,"−2")}{label(210,182,0)}{label(350,182,"+2")}
          {label(210,215,"m = "+round(m,3),green)}
        </>:step===2?<>
          {line(210,15,210,213,ink,1,"4 4")}
          {[noise,score,speed].map((v,i)=>{
            const dx=102*v/Math.max(1,Math.abs(noise),Math.abs(score),Math.abs(speed)), cy=50+65*i;
            return <g key={i}>{label(48,cy+5,["ε̂","score","u"][i])}
              {line(210,cy,210+dx,cy,i===2?green:red,9)}{bead(210,cy,210+dx,cy)}
              {label(364,cy+5,round(v,3),i===2?green:ink)}</g>;
          })}
        </>:<>
          {line(44,194,372,194)}{line(208,31,208,194,ink,1,"3 4")}
          {line(44,y(x),372,y(end),red,3)}
          {line(44,y(x),208,y(half),green,2,"6 4")}{line(208,y(half),372,y(split),green,2.5)}
          {bead(44,y(x),372,y(end))}
          <path className="reading-bead" pathLength="1" d={`M44 ${y(x)} L208 ${y(half)} L372 ${y(split)}`}/>
          {point(44,y(x),ink)}{point(208,y(half),green)}{point(372,y(end),red,7)}{point(372,y(split),green,4)}
          {label(92,25,"1 → "+end.toFixed(3),red)}{label(273,25,"2 → "+split.toFixed(3),green)}
          {label(44,217,n)}{label(208,217,"t")}{label(372,217,round(n+b/2,3))}
        </>);
    }
    case "diffusion": {
      const signal=2*Math.sqrt(n),noise=-Math.sqrt(1-n),xt=signal+noise,estimate=2+.2*noise/Math.sqrt(n);
      const x=(v:number)=>158+96*v;
      return show(tr("Power","功率"),step<2?"xₜ = "+round(xt,3):"x̂₀ = "+round(estimate,3),
        [tr("Retained signal in green.","綠色為保留的訊號。"),tr("Add the red noise term.","加上紅色雜訊項。"),tr("Predict −0.8 instead of the true −1.","預測為 −0.8，真實雜訊為 −1。"),"|Δ| = "+round(2-estimate,3)][step],
        <>
          {[-1,0,1,2].map(v=><g key={v}>{label(x(v),218,v)}{line(x(v),18,x(v),196,green,1,"3 4")}</g>)}
          {line(x(0),55,x(signal),55,green,7)}{point(x(signal),55,green,7)}{label(x(signal/2),38,"2√ᾱ",green)}
          {step>0 && <>
          {line(x(signal),55,x(signal),110,ink,1,"4 4")}
          {line(x(signal),110,x(xt),110,red,6)}{point(x(xt),110)}{label(x(xt),93,"xₜ")}
          </>}
          {step>=2&&<>{line(x(estimate),170,x(2),170,red,4)}{point(x(estimate),170)}{point(x(2),170,green)}{label(x(estimate)-14,150,"x̂₀",red)}{label(x(2)+15,150,"x₀",green)}</>}
          {step===3&&label(88,164,"×"+round(-noise/Math.sqrt(n)))}
          {step===0 ? bead(x(0),55,x(signal),55) : step===1 ? bead(x(signal),110,x(xt),110) : bead(x(estimate),170,x(2),170)}
        </>);
    }
    case "flow": {
      const x=47+326*n,y=188-146*n;
      return show(tr("Time","時間"),step===3?"Δ = "+round(Math.exp(n)-1-n,3):"x = "+round(2*n-1),
        [tr("Conditional velocities +2 and −2.","兩條條件速度為 +2 與 −2。"),tr("At t = 0.5 the model sees one point.","t = 0.5 時兩點重合。"),n===.5?tr("Mean velocity is zero at the crossing.","交點的平均速度為零。"):tr("Away from the crossing each path is identifiable.","交點外可以辨識兩條路徑。"),tr("Red exact, green one Euler step.","紅色精確解，綠色單步歐拉法。")][step],
        <>
          {line(47,194,373,194)}{label(47,217,"0")}{label(210,217,"t")}{label(373,217,"1")}
          {line(x,22,x,194,ink,1,"4 4")}
          {step===3?<>{curve(u=>180-82*(Math.exp(u)-1),red,47,326)}{line(47,180,373,98,green,3)}
            {point(x,180-82*(Math.exp(n)-1))}{point(x,180-82*n,green)}{label(164,39,"dx/dt = x")}</>:
            <>{line(47,188,373,42,red,3)}{line(47,42,373,188,green,3)}
            {step>0&&<circle cx="210" cy="115" r="20" stroke={ink} strokeDasharray="4 3" fill="none"/>}
            {point(x,y,red,8)}{point(x,230-y,green,6)}
            {bead(47,188,x,y)}{bead(47,42,x,230-y)}
            {label(66,26,"−2",green)}{label(354,26,"+2",red)}
            {step===2&&label(210,65,n===.5?"E[U | x=0, t=½] = 0":"E[U | x="+round(2*n-1)+", t="+n+"] = 2")}</>}
        </>);
    }
    case "bellman": {
      const values=[step>=3?Math.max(2,4*n*n):step?2:0,step>=2?4*n:0,step?4:0];
      return show(tr("Discount","折扣"),"V(S) = "+round(values[0],3),
        [tr("Choose two now or four later.","立刻領二，或稍後領四。"),tr("First backup reaches B and the exit.","第一次更新傳到 B 與出口。"),tr("Second backup reaches A.","第二次更新傳回 A。"),tr("Wait value","等待價值")+" = "+round(4*n*n,3)][step],
        <>
          {line(54,85,384,85,green,3)}{line(54,85,54,184,red,3)}
          {["S","A","B"].map((name,i)=><g key={name}>
            <circle cx={54+116*i} cy="85" r="32" fill={paper} stroke={step+i>=3?red:green} strokeWidth="2.8"/>
            {label(54+116*i,90,name)}{rollingLabel(i===0?[1,3]:i===1?[2]:[1],54+116*i,35,round(values[i]))}
            {label(112+116*i,73,i===2?"+4":"0")}
          </g>)}
          {point(384,85,green)}{point(54,184)}{label(84,171,"+2",red)}
          {label(252,181,"4γ² = "+round(4*n*n,3),red)}
        </>);
    }
    case "policy": {
      const f=[(p:number)=>1+2*p,(p:number)=>2*p*(1-p),(p:number)=>2*(1-p)**2,(p:number)=>Math.min(2*p,1.2)][step];
      const other=[()=>0,(p:number)=>3*(1-p),(p:number)=>2*p*p,(p:number)=>2*p][step];
      const y=(v:number)=>190-53*v;
      return show(tr("Right","向右"),["J","∇J","R","L"][step]+" = "+round(f(n),3),
        [tr("Expected reward rises linearly.","期望獎勵線性上升。"),tr("Red mean gradient, green right sample.","紅色平均梯度，綠色右側樣本。"),tr("Red right sample, green left sample.","紅色向右，綠色向左，已扣除基準。"),tr("PPO flattens the positive incentive.","PPO 讓正優勢的誘因轉平。")][step],
        <>{line(40,190,380,190)}{label(40,214,"0")}{label(380,214,"1")}{label(210,214,"p")}
          {step>0&&curve(p=>y(other(p)),green)}{curve(p=>y(f(p)))}
          {line(40+340*n,23,40+340*n,190,ink,1,"3 3")}
          {step>0&&point(40+340*n,y(other(n)),green)}{point(40+340*n,y(f(n)))}
          {step===3&&label(302,101,"r = 1.2",red)}</>);
    }
  }
}
