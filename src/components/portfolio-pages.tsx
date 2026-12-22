import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowUpRight, BookMarked, Download, FileText, NotebookPen } from "lucide-react";
import { DictionaryLab } from "@/components/project-mini-labs";
import Link from "next/link";
import { EditorialPhotography } from "@/components/editorial-photography";
import { WenzhouneseTrick } from "@/components/wenzhounese-trick";
import { AcademicRecord } from "@/components/academic-record";
import { Publications } from "@/components/publications";
import { OptimizationLandscape } from "@/app/field-atlas/optimization-landscape";
import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";
import type { PhotographyItem } from "@/data/resume";
import { StudyDrawing, StudyFigure } from "@/components/study-figures";
import { InkStudy } from "./ink-study";

export function PhotographyPage({locale="en"}:{locale?:Locale}) {
  const zh = locale === "zh-Hant";
  const photos = getResumeData(locale).photography as PhotographyItem[];
  const photo = (name: string) => photos.find(item => item.thumbnail.endsWith(`/${name}-card.webp`))!;
  const places = [
    { id: "wenzhou", name: zh ? "溫州" : "Wenzhou", first: photo("xiwan-first-light"), last: photo("daluo-overlook"),
      note: zh ? "在西灣等日出，眼前是一條海平線。翻到前一年，在大羅山上，這條線有了起伏。山腳下就是我的家鄉。" : "Waiting for sunrise at Xiwān, I see a single line across the sea. A year earlier, on Mount Daluo, that line rose and fell above my hometown." },
    { id: "two-autumns", name: zh ? "兩地秋" : "Two autumns", first: photo("leaf-in-wire"), last: photo("second-leaf"),
      note: zh ? "大一那年，在合工大，一片紅葉卡在鐵絲網裡。五年後到了明州，同樣的光穿過葉脈，這回多了一隻手。" : "In my first autumn at Hefei University of Technology, a fence held a red leaf up to the light. Five years later in Minnesota, a hand took its place." },
    { id: "hefei", name: zh ? "合工大" : "Hefei", first: photo("campus-0754"), last: photo("snow-between-berries"),
      note: zh ? "七點五十四分，趕早課的人從連廊下穿過。十二分鐘後抬起頭，枝上的白點有的停著，有的正往下落。" : "At 7:54 the morning rush blurs beneath the campus walkway. Twelve minutes later I look up. Some of the white dots on the branch are falling." },
    { id: "minnesota", name: zh ? "明大" : "Minnesota", first: photo("bridge-of-globes"), last: photo("moon-thread"),
      note: zh ? "剛到明大的那個八月，橋上的圓燈在玻璃裡多排了一行。六分鐘後，河面只替一輪月亮留了光。" : "My first August in Minnesota. The glass doubles a row of lamps along the bridge. Six minutes later the river holds the light of a single moon." },
    { id: "two-campuses", name: zh ? "兩座校園" : "Two campuses", first: photo("six-red-characters"), last: photo("crossing-the-m"),
      note: zh ? "在合工大的第一個秋天，一片銀杏葉托著六個字。過了 2,041 天，在明大，一個穿學袍的人剛走過一個字母的第一筆。" : "In my first autumn at Hefei University of Technology, six characters fit on a ginkgo leaf. 2,041 days later at Minnesota, a graduate is still crossing the first stroke of a single M." },
    { id: "duluth", name: zh ? "杜魯斯" : "Duluth", first: photo("red-cap-departure"), last: photo("one-red-roof"),
      note: zh ? "四月，一艘船從紅頂燈塔下駛過。隔了 262 天，又回到港口。這回站得遠，長堤就像從屋頂底下牽出的一根線。" : "In April a boat passes the red-roofed light. I come back to the harbour 262 days later. From this far away the whole pier is a thread drawn out from beneath the roof." },
    { id: "bryce", name: zh ? "布萊斯峽谷" : "Bryce Canyon", first: photo("five-minutes-before-snow"), last: photo("rose-in-the-snow"),
      note: zh ? "張養浩的兩句曲，這天下午得倒過來讀。先是「雲去山如畫」，五分鐘後，雪從左邊漫過來，「雲來山更佳」。" : "That afternoon I read two lines by Zhang Yanghao in reverse. First the clouds part to reveal a painted mountain. Five minutes later snow blows in from the left, lovelier still." },
    { id: "death-valley", name: zh ? "死亡谷" : "Death Valley", first: photo("a-turn-in-gold"), last: photo("dunes-at-ten-to-five"),
      note: zh ? "正午，站在金色小路拐彎的地方。四個多小時後，在沙丘上坐下來。白鞋還在畫面中間，身後的山已經變成了紫色。" : "At midday I stop where a golden trail bends. Four hours later I sit down on the dunes. The white shoes are still near the middle of the frame. The mountains behind them have turned violet." },
    { id: "route-318", name: zh ? "川藏線" : "Route 318", first: photo("oncoming-white"), last: photo("roadside-plumes"),
      note: zh ? "先看遠處那輛剛翻過坡頂的白車。八十一秒後，鏡頭低到草尖，公路讓給了幾穗小花。" : "Look for the white car coming over the hill. Eighty-one seconds later, down at grass level, a few pink flowers fill the view." },
    { id: "dalian", name: zh ? "大連" : "Dalian", first: photo("dalian-cave-aperture"), last: photo("dalian-turquoise-coast"),
      note: zh ? "站在洞裡，海只有一小塊。再往前走一步呢？" : "From inside the cave the sea fits in a small window. Take one more step." },
    { id: "beijing", name: zh ? "北京" : "Beijing", first: photo("beijing-dragon-wall"), last: photo("great-wall-winter"),
      note: zh ? "先看琉璃磚上龍背的曲線，再看冬天的長城怎樣翻過山脊。" : "Follow the curve of the dragon’s back. Now trace the Great Wall over the winter ridges." },
    { id: "denver", name: zh ? "丹佛" : "Denver", first: photo("denver-capitol-dome"), last: photo("denver-looking-up"),
      note: zh ? "站在州議會大廈裡，一圈圈沿著迴廊往上看，直到視線落在穹頂中央。" : "Inside the Capitol, follow the balconies up, ring by ring, to the center of the dome." },
    { id: "nanjing", name: zh ? "南京" : "Nanjing", first: photo("nanking-1"), last: photo("nanking-2"),
      note: zh ? "在雞鳴寺，先是朱紅吸引了我。收去顏色，再看屋簷怎樣框住天空。" : "At Jiming Temple, vermilion caught my eye first. Take away the color and watch how the eaves frame the sky." },
    { id: "hangzhou", name: zh ? "杭州" : "Hangzhou", first: photo("listening-doe"), last: photo("glance-in-green"),
      note: zh ? "我先看見一雙耳朵，跟著安靜了四十五秒。等鹿把頭轉過來，眼睛裡有一線很細的光。" : "Two ears above the grass. I wait forty-five seconds. When the deer turns, there is a thread of light in its eye." },
    { id: "washington-dc", name: zh ? "華盛頓特區" : "Washington, DC", first: photo("reading-room-balcony"), last: photo("under-the-vault"),
      note: zh ? "從欄邊俯看，書桌在大廳裡圍成一圈。三分鐘後，換我站在鏡頭前，拱頂的金光落到了肩頭。" : "From the balcony I look down on a ring of desks. Three minutes later I’m in front of the camera, with the gold of the vault behind me." },
    { id: "shandong", name: zh ? "山東海岸" : "Shandong", first: photo("shandong-pier-light"), last: photo("yangma-island-afterglow"),
      note: zh ? "傍晚，沿著棧橋望出去。等到海面那一點銀光褪盡，養馬島的天邊還留著一抹粉色。" : "Look out along the pier. As the silver fades from the water, a little pink lingers over Yangma Island." },
    { id: "canyons", name: zh ? "西南峽谷" : "Canyons", first: photo("canyon-light"), last: photo("canyon-country"),
      note: zh ? "美國西南部的兩道峽谷。一道窄得只容下一線光，另一道把整片天都收了進去。" : "Two canyons in the American Southwest. One lets in a sliver of light. The other holds the whole sky." },
    { id: "hong-kong", name: zh ? "香港" : "Hong Kong", first: photo("harbour-gold"), last: photo("harbour-shades"),
      note: zh ? "傍晚，維港的光從碼頭邊鋪到船前。入夜後，整排燈又出現了一次，這回在墨鏡裡。" : "At dusk, a path of light reaches across Victoria Harbour. After dark, a whole row of lights fits into a pair of sunglasses." },
    { id: "seattle", name: zh ? "西雅圖" : "Seattle", first: photo("city-viewer"), last: photo("seattle-look-back"),
      note: zh ? "從望遠鏡裡看西雅圖，一次只看得見一小塊。回過身來，整座城都在肩後。" : "Through the telescope I see Seattle one small circle at a time. When I turn around, the whole city fits over one shoulder." },
  ];
  return <div className="photography-page">
    <div className="world-wrap">
      <header className="page-intro journal-intro">
        <div><p className="kicker red">{t(locale,"Visual journal / 攝影日誌")}</p><h1>{t(locale,"Photography.")}</h1></div>
        <div className="place-guide">
          <p>{zh ? "選一個地方，往下捲動，看看兩張照片之間的故事。" : "Pick a place and scroll from one photograph into the next."}</p>
          <div className="flex flex-wrap gap-x-5">
            <a className="text-link" href="#university-years">{t(locale,"University years")} <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href="#art-portraits">{t(locale,"Art portraits")} <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href="#gallery">{zh ? "瀏覽全部照片" : "All photographs"} <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </header>
      <nav className="place-index" id="places" aria-label={zh ? "攝影地點" : "Photographs by place"} tabIndex={-1}>
        {places.map(({ id, name, first }) =>
          <a key={id} href={`#${id}`}>
            <Image src={first.thumbnail} alt="" fill sizes={id === "wenzhou" ? "(max-width:900px) 90vw, 46vw" : "(max-width:900px) 45vw, 23vw"} />
            <span>{name}<ArrowUpRight size={21} aria-hidden="true" /></span>
          </a>
        )}
      </nav>
    </div>
    {places.map(({ id, name, note, first, last }) =>
      <section className="coast-story" key={id} id={id} tabIndex={-1} aria-label={name}>
        <div className="coast-stage">
          <div className="world-wrap coast-intro">
            <p className="kicker red">{first.date.replaceAll("-", " · ")}</p>
            <h2>{name}</h2>
            <p className="head-note">{note}</p>
            <p className="place-scroll"><ArrowDown size={16} aria-hidden="true" />{zh ? "往下捲動" : "Scroll to explore"}</p>
          </div>
          <div className="coast-frame">
            {id === "dalian" ? <>
              <Image className="coast-water" src={last.image} alt={last.alt ?? last.title} fill sizes="100vw" />
              <div className="coast-pan">
                <div className="coast-cliff">
                  <Image className="coast-arch" src={first.image} alt="" fill sizes="100vw" />
                  <Image className="coast-original" src={first.image} alt={first.alt ?? first.title} fill sizes="100vw" />
                </div>
              </div>
            </> : <>
              {/* The Nanjing camera originals total 37 MB. Keep them in the full gallery. */}
              <Image className="place-before" src={id === "nanjing" ? first.thumbnail : first.image} alt={first.alt ?? first.title} fill sizes="100vw" />
              {id === "wenzhou" ? (
                <div className="daluo-view">
                  <Image className="daluo-ridge" src={last.image} alt="" fill sizes="100vw" />
                  <Image className="daluo-sky" src={last.image} alt={last.alt ?? last.title} fill sizes="100vw" />
                </div>
              ) : (
                <Image className="place-after" src={id === "nanjing" ? last.thumbnail : last.image} alt={last.alt ?? last.title} fill sizes="100vw" />
              )}
            </>}
            <div className="coast-caption">
              <p className="kicker">{last.date.replaceAll("-", " · ")}</p>
              <p className="coast-place">{name}</p>
              <p>{last.title}</p>
            </div>
          </div>
          <a className="story-jump" href="#places">
            <ArrowLeft size={16} aria-hidden="true" />{zh ? "全部地點" : "All places"}
          </a>
        </div>
      </section>
    )}
    <div className="world-wrap" id="gallery" tabIndex={-1}>
      <EditorialPhotography locale={locale} />
    </div>
  </div>;
}

export function BeyondPage({locale="en"}:{locale?:Locale}) {
  const resumeData = getResumeData(locale);

  const photo = (resumeData.photography as PhotographyItem[]).find(p => p.thumbnail.includes("xiwan-sunrise"))!;
  const zh = locale === "zh-Hant";
  return <div className="beyond-page">
    <header className="river-story">
      <div className="river-scene">
        <div className="river-opening">
          <div className="river-landscape" aria-hidden="true">
            <div className="river-day" />
            <div className="river-night" />
            <div className="river-sky">
              <svg viewBox="0 0 236 84">
                <path d="M2 40Q16 38 23 46Q29 33 43 32Q29 37 24 52Q15 42 2 40Z" />
                <path d="M64 69Q81 65 89 74Q95 58 112 57Q97 62 90 80Q79 69 64 69Z" />
                <path d="M197 9Q208 8 214 15Q222 3 235 4Q222 7 214 20Q207 11 197 9Z" />
              </svg>
            </div>
          </div>
          <div className="river-intro">
            <p className="kicker">{t(locale,"Language and culture")}</p>
            <h1>{zh ? "溫州" : "Wenzhou"}</h1>
            <p>{zh ? "在溫州，熟人碰面，常會這樣打招呼。" : "In Wenzhou, a hello often starts with a question."}</p>
          </div>
          <div className="river-greeting">
            <p className="kicker">{zh ? "溫州話" : "Wenzhounese"}</p>
            <strong lang="zh-Hant">飯吃爻罷未？</strong>
            <p className="river-sounds" lang="wuu-Latn">vo chi o baa mei</p>
            <p>{zh ? "吃過飯了嗎？" : "Have you eaten?"}</p>
          </div>
        </div>
        <figure className="xiwan">
          <Image src={photo.image} alt={photo.alt ?? photo.description} fill sizes="100vw" />
          <figcaption>
            <p className="kicker">{photo.date.replaceAll("-", " · ")}</p>
            <h2>{photo.title}</h2>
            <p>{zh
              ? "江上的燈火散了。天亮時，西灣的潮水把一輪太陽拉成了一道光。"
              : "The lights along the river fade. At Xiwān, the morning tide stretches the sun into a line of light."}</p>
          </figcaption>
        </figure>
        <div className="river-words">
          <p className="kicker red">{zh ? "瑞安話" : "Rui’anese"}</p>
          <h2>
            <span><b lang="zh-Hant">江</b>{zh ? "江水" : "River"}</span>
            <span><b lang="zh-Hant">光</b>{zh ? "晨光" : "Light"}</span>
            <span><b lang="zh-Hant">家</b>{zh ? "家鄉" : "Home"}</span>
          </h2>
          <p>{zh
            ? <>看見江上的光，我就想起了家。<br />在瑞安話字典裡，這三個字的讀音都記作 <strong>go1</strong>。</>
            : <>River and light share a sound in Rui’anese.<br />So does the word for home. All three are written <strong>go1</strong> in the dictionary.</>}</p>
        </div>
        <a className="story-jump" href="#language-culture">
          {zh ? "方言工具" : "Language tools"}<ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
    <div className="world-wrap">
      <section className="typing-spread" id="language-culture" tabIndex={-1} aria-labelledby="language-heading">
        <div className="language-story">
          <p className="kicker red">{zh ? "瑞安話輸入法" : "Rui’anese keyboard"}</p>
          <h2 id="language-heading">{zh ? "試著打出「家」。" : "Type the word for home."}</h2>
          <p>{zh
            ? "我把 go1 填進了輸入框。試著點「家」，再找找「江」和「光」。最後的 1 是聲調編號，刪去它，就能看到更多候選字。"
            : "I’ve typed go1 for you. Choose 家 for home, then look for 江 and 光. The 1 marks the tone. Delete it to see what other characters come up."}</p>
          <p className="reading-source">{zh ? "讀音依據張永愷《瑞安方言讀音字典》、陳海芳《瑞安話語音研究》。" : "Readings from Zhang Yongkai’s Rui’an dialect dictionary and Chen Haifang’s study of Rui’an speech."}</p>
          <Link className="atlas-action" href={localePath(locale,"/portfolio/wenzhounese-input-method/")}>{t(locale,"Read the case study")}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          <a className="text-link" href="https://ztang-yit-xiaang.github.io/Ruianese_Typing_Method/" target="_blank" rel="noreferrer">{t(locale,"Try the Ruianese keyboard")} ↗</a>
        </div>
        <DictionaryLab zh={zh} initialQuery="go1" />
      </section>
      <section className="world-phrases language-story">
        <div>
          <p className="kicker red">{resumeData.cultureMark}</p>
          <h2>{zh ? "再學一句溫州話。" : "A few words in Wenzhounese."}</h2>
          <p>{zh
            ? "還記得江邊那句問候嗎？打開小詞典，除了日常用語，還有一桌隨時間變換的溫州菜。"
            : "Remember the greeting by the river? Open the little dictionary for more everyday expressions and a taste of Wenzhou that changes with the time of day."}</p>
        </div>
        <WenzhouneseTrick locale={locale} />
      </section>
      <section className="beyond-links"><div><p className="kicker red">{t(locale,"A visual journal")}</p><h2>{t(locale,"Another way of looking.")}</h2><p>{t(locale,"Coastlines, canyon light, city passages, and the small details that make a place memorable.")}</p><Link className="text-link" href={localePath(locale,"/photography/")}>{t(locale,"Browse the full photography journal ↗")}</Link></div><div><p className="kicker red">{t(locale,"The academic side")}</p><h2>{t(locale,"From curiosity to work.")}</h2><p>{t(locale,"My education, research experience, teaching, publications and CV.")}</p><Link className="text-link" href={localePath(locale,"/academic/")}>{t(locale,"Read the academic record ↗")}</Link></div></section>
    </div>
  </div>;

}

export function NotesPage({locale="en"}:{locale?:Locale}) {
  const {blog, socials, projects} = getResumeData(locale);
  const zh = locale === "zh-Hant";
  const entries = blog.filter(post => !post.figure);
  const essays = [
    { title: zh ? "估計與數值方法" : "Estimation & numerical methods", slugs: ["summer-randomized-algorithms-research","leverage-scores-turboquant-scalable-linear-algebra-experiments","translating-osqp-method-into-torch","pygranso-torch-osqp-dense-reference-notes","solver-validation-and-release-readiness"] },
    { title: zh ? "模型與證據" : "Models & evidence", slugs: ["multi-task-optimizer-reproduction","why-representation-might-matter-for-pdes","what-i-look-for-in-attention-maps","mathproof-skill-proof-auditing"] },
    { title: zh ? "限制下的行程規劃" : "Planning under constraints", slugs: ["from-single-day-routes-to-multi-day-itineraries","from-weather-aware-to-context-aware-itinerary-repair"] },
  ];
  const paths = [
    { id: "proofs", title: zh ? "論文裡的證明" : "Proofs from papers", topics: ["sketch","hutch","budget","turbo"] },
    { id: "linear", title: zh ? "線性代數" : "Linear algebra", topics: ["projector","leverage"] },
    { id: "umn", title: zh ? "UMN 課堂手記" : "UMN course notes", topics: ["axes","means","xor","chain","projected","td"] },
    { id: "geometry", title: zh ? "下降方向與曲率" : "Descent & curvature", topics: ["direction","descent","newton"] },
    { id: "optimizers", title: zh ? "最佳化器" : "Optimizers", topics: ["sgd","adaptive","muon","reflection"] },
    { id: "transformers", title: zh ? "Transformer 架構" : "Transformers", topics: ["attention","autoregressive"] },
    { id: "generation", title: zh ? "生成模型" : "Generative models", topics: ["transport","diffusion","flow","vae"] },
    { id: "rl", title: zh ? "強化學習" : "Reinforcement learning", topics: ["bellman","policy"] },
  ];
  return <div className="world-wrap notes-page">
    <header className="journal-intro">
      <div>
        <p className="kicker red"><NotebookPen size={16} aria-hidden="true" />{t(locale,"From the notebook")}</p>
        <h1>{zh ? "明明是 25，" : "It’s 25."}<br/><em>{zh ? "怎麼算出 49？" : "Why get 49?"}</em></h1>
        <p>{zh ? "3² + 4² = 25。把兩個數壓進同一格，第一次卻得到 49。先猜第二次會是多少，再按 2。試著拖動圖，看看 64 次的平均。" : "3² + 4² = 25. Squeeze both numbers into one counter and the first estimate is 49. Guess the next one, then press 2. Drag the plot to see the average over 64 draws."}</p>
      </div>
      <div className="study-example">
        <StudyFigure kind="sketch" stage={3} zh={zh} lessonHref={localePath(locale,"/blog/countsketch-collision/")} />
      </div>
    </header>
    <nav className="study-index" aria-label={zh ? "筆記分類" : "Notebook sections"}>
      {paths.map((item,index)=><a key={item.id} href={"#"+item.id}><span>0{index+1}</span>{item.title}</a>)}
      <a href="#archive">{zh ? "研究隨筆" : "Research notes"}<ArrowDown size={14} aria-hidden="true"/></a>
    </nav>
    <details className="method-index" id="methods">
      <summary>{zh ? "一階與二階最佳化方法速查" : "First- and second-order methods at a glance"}</summary>
      <p>{zh ? "先看更新需要什麼資訊。Adam 的二階動差來自梯度平方。Muon 的 Newton–Schulz 近似作用在動量矩陣上。兩者只需要損失的一階導數。牛頓法才直接使用損失的曲率。" : "Ask what information an update needs. Adam averages squared gradients. Muon applies Newton–Schulz to a momentum matrix. Both need only first derivatives of the loss. Newton’s method uses the curvature of the loss itself."}</p>
      <table>
        <thead><tr><th>{zh?"方法":"Method"}</th><th>{zh?"取用的資訊":"Information used"}</th><th>{zh?"代價與限制":"Cost or limitation"}</th></tr></thead>
        <tbody>
          {[
            ["GD","direction",zh?"完整梯度":"Full gradient",zh?"每步看完整份資料，受條件數影響。":"Full pass per step. Sensitive to conditioning."],
            ["SGD","sgd",zh?"抽樣梯度":"Sampled gradient",zh?"單步便宜，估計會波動。":"Cheap steps with sampling noise."],
            ["Momentum","sgd",zh?"梯度與速度":"Gradient and velocity",zh?"多存一個向量，轉彎可能過頭。":"One extra vector. Can overshoot a turn."],
            ["AdaGrad","adaptive",zh?"累積梯度平方":"Sum of squares",zh?"每座標一個累積量，步伐可能過早縮小。":"One accumulator per coordinate. Steps may shrink early."],
            ["RMSProp","adaptive",zh?"近期梯度平方":"Moving mean of squares",zh?"需要選擇平均的時間尺度。":"One average per coordinate. Decay controls memory."],
            ["Adam / AdamW","adaptive",zh?"一階與二階動差":"Two moments",zh?"兩組狀態，AdamW 另做權重衰減。":"Two state arrays. AdamW decouples weight decay."],
            ["Muon","muon",zh?"矩陣動量":"Matrix momentum",zh?"需要多次矩陣乘法，向量參數通常另處理。":"Repeated matrix products. Vectors often use another rule."],
            ["Newton","newton",zh?"梯度與海森矩陣":"Gradient and Hessian",zh?"解線性系統，曲率不定時須保護下降方向。":"Linear solve. Indefinite curvature may require damping."],
            ["BFGS / L-BFGS","newton",zh?"位移與梯度差":"Steps and gradient differences",zh?"擬牛頓法。完整矩陣佔平方空間，有限記憶版只存最近幾對。":"Quasi-Newton. Dense BFGS uses quadratic memory. L-BFGS keeps recent pairs."],
          ].map(([name,topic,info,cost]) => <tr key={name}>
            <th scope="row"><Link href={localePath(locale,blog.find(post=>post.figure===topic)!.link+"/")}>{name} ↗</Link></th>
            <td>{info}</td><td>{cost}</td>
          </tr>)}
        </tbody>
      </table>
    </details>
    <div className="study-paths">
      {paths.map((path, index) => <section key={path.id} id={path.id}>
        <h2><span>0{index + 1}</span>{path.title}</h2>
        {path.id === "proofs" && <div className="course-intro">
          <p>{zh ? "學過內積、投影和特徵值，就可以從這裡開始。每篇都標出原文位置，再用一個能手算的例子，追問結論在哪裡會失效。" : "Start with dot products, projections and eigenvalues. Follow each argument back to its source, then try to break it with a small example."}</p>
          <a className="text-link" href="#linear">{zh ? "複習線代" : "Review linear algebra"} <ArrowDown size={15} aria-hidden="true"/></a>
        </div>}
        {path.id === "umn" && <div className="course-intro">
          <p>{zh ? "翻回手寫筆記，挑了六個值得重算的問題。每篇都能改一個數字，看看推導在哪一步開始不同。" : "Six questions from my handwritten notes at Minnesota. Change one number in each example and find the first step where the answers diverge."}</p>
          <a className="text-link" href={zh ? "/files/umn-study-notes.pptx" : "/files/umn-study-notes-en.pptx"} download>{zh ? "下載投影片" : "Download slides"} · PPTX <ArrowDown size={15} aria-hidden="true"/></a>
        </div>}
        {path.id === "generation" && <div className="course-intro">
          <p>{zh ? "先用同一個觀測值比較擴散和流匹配，再分開看反向取樣與端點配對。最後回到 VAE，算算隱變數丟了多少資訊。" : "Compare diffusion and flow matching at the same observation. Then unpack reverse sampling, endpoint pairing and the information a VAE leaves behind."}</p>
        </div>}
        {blog.map(post => post.figure && path.topics.includes(post.figure) &&
          <Link key={post.slug} className="study-link" href={localePath(locale,post.link + "/")}>
            <StudyDrawing kind={post.figure} stage={path.id === "umn" || post.figure==="turbo" ? 3 : post.figure==="projector"?2:post.figure==="transport"?0:1}/>
            <div>
              <h3>{post.title}</h3>
              {post.sources && <div className="study-titles">
                {post.sources.map(source => <cite key={source.url} lang="en">{source.title}</cite>)}
              </div>}
              <p>{post.summary}</p>
            </div>
            <ArrowUpRight size={19} aria-hidden="true"/>
          </Link>)}
        {path.id === "linear" && <Link className="text-link" href={localePath(locale,"/blog/pca-or-lda/")}>{zh?"再看投影如何用在 PCA":"Apply projections to PCA"} ↗</Link>}
      </section>)}
    </div>
    <h2 className="study-archive" id="archive">{zh ? "研究隨筆" : "Research notes"}</h2>
    {essays.map(group=><section key={group.title} className="essay-group">
      <h3>{group.title}</h3>
      <div className="notes-list">
        {group.slugs.map(slug=>{
          const post=entries.find(entry=>entry.slug===slug);
          if (!post) return null;
          return <article className="editorial-note" key={slug}>
            <time>{post.date}</time>
            <div><h4><Link href={localePath(locale,post.link + "/")}>{post.title}</Link></h4><p>{post.summary}</p></div>
            <ArrowUpRight className="note-arrow" size={22} aria-hidden="true" />
          </article>;
        })}
      </div>
    </section>)}
    <details className="project-shelf">
      <summary>{zh?"從專案繼續讀":"Read by project"} · {projects.length}</summary>
      <div>{projects.map(p=><Link key={p.link} href={localePath(locale,p.link+"/")}>{p.title}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}</div>
    </details>
    <aside className="notes-tools" aria-labelledby="notes-tools-heading">
      <div><p className="kicker red">{t(locale,"Skills & tools")}</p><h2 id="notes-tools-heading">{t(locale,"From notes to reusable tools.")}</h2>
        <p>{zh ? "檢查證明、審閱程式，或整理研究方向與研究所課程的對應關係。" : "Audit a proof, review code, or compare graduate programs with your research interests."}</p>
      </div>
      <nav aria-label={t(locale,"Skills and tool repositories")}>
        <a className="text-link" href="https://github.com/Ztang-Yit-Xiaang/mathproof-skill" target="_blank" rel="noreferrer">MathProof Skill <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="https://github.com/Ztang-Yit-Xiaang/agy-subagent" target="_blank" rel="noreferrer">agy-subagent <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="https://github.com/Ztang-Yit-Xiaang/GradSchoolApplication" target="_blank" rel="noreferrer">GradPath Planner <span aria-hidden="true">↗</span></a>
        <a className="text-link" href={socials.github + "?tab=repositories"} target="_blank" rel="noreferrer">{t(locale,"Browse my GitHub libraries")}<span aria-hidden="true">↗</span></a>
      </nav>
    </aside>
  </div>;
}

export function AcademicPage({locale="en"}:{locale?:Locale}) {
  return <div className="world-wrap academic-page" id="cv">
    <header className="academic-page-title">
      <div>
        <p className="kicker red"><BookMarked size={16} aria-hidden="true" />{t(locale,"The academic side / Ztang Yit Xiaang")}</p>
        <h1>{t(locale,"Academic record.")}</h1>
        <p>{t(locale,"Education, research, teaching, and the steps along the way.")}</p>
      </div>
      <InkStudy shape="terrain" />
      <a className="atlas-action" download href={getResumeData(locale).resumeUrl}><Download size={18} aria-hidden="true"/>{t(locale,"Download full CV")}</a>
    </header>
    <nav className="academic-index" aria-label={t(locale,"On this page")}>
      {[
        ["record-education","Education"], ["research","Research Experience"], ["record-teaching","Teaching"],
        ["record-milestones","Highlights & Milestones"], ["publications","Publications & project report"],
      ].map(([id,label]) => <a href={"#" + id} key={id}>{t(locale,label)}<ArrowDown size={14} aria-hidden="true" /></a>)}
    </nav>
    <AcademicRecord locale={locale} />
    <Publications locale={locale} />
  </div>;
}

export function PlaygroundPage({locale="en"}:{locale?:Locale}) {
 return <div className="world-wrap playground-page"><header className="page-intro journal-intro"><div><p className="kicker red">{t(locale,"A small mathematical detour")}</p><h1>{t(locale,"Finding a direction.")}</h1></div><p>{t(locale,"An interactive illustration of gradient descent on a quadratic landscape. This is a teaching example, not the PyGRANSO solver or a research benchmark.")}</p></header><div className="playground-spread"><section className="playground-feature" aria-label={t(locale,"Interactive optimization landscape")}><OptimizationLandscape locale={locale} /></section><aside><FileText size={25} aria-hidden="true" /><h2>{t(locale,"What to look for")}</h2><p>{t(locale,"Choose a starting point, change the step size, and inspect each update. A large step can leave the displayed domain; a smaller step may take longer.")}</p><p>{t(locale,"Run pauses when the illustration goes offscreen. Reduced-motion preferences produce a bounded static result.")}</p><Link className="text-link" href={localePath(locale,"/portfolio/osqp-method-in-torch/")}>{t(locale,"Read about the actual solver work ↗")}</Link><Link className="text-link" href={localePath(locale,"/work/")}>{t(locale,"All research & projects ↗")}</Link></aside></div></div>;
}
