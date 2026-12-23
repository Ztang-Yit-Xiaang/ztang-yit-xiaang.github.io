"use client";

import { getResumeData, t, type Locale } from "@/lib/i18n";


import { memo, useCallback, useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Calendar, ChevronLeft, ChevronRight, Expand, MapPin, LayoutGrid, GalleryHorizontal, Search, X } from "lucide-react";
import type { PhotographyItem } from "@/data/resume";
import { useGalleryState } from "@/components/use-gallery-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";


// Keep the last loaded photograph beneath the incoming image; slow loads never flash black.
function LightboxImage({ photo, animate, locale }: { photo: PhotographyItem; animate: boolean; locale: Locale }) {
  const [displayed, setDisplayed] = useState<PhotographyItem | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const current = useRef<HTMLImageElement>(null);
  const fade = useRef<Animation | null>(null);
  const previous = displayed && displayed.image !== photo.image ? displayed : null;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => { if (preference.matches) fade.current?.finish(); };
    preference.addEventListener("change", finish);
    return () => {
      preference.removeEventListener("change", finish);
      fade.current?.cancel();
    };
  }, []);

  if (failed === photo.image) return <div className="lightbox-error" role="status">
    <span>{locale === "en" ? "This photograph couldn’t load." : "這張照片無法載入。"}</span>
    <button type="button" onClick={() => setFailed(null)}>{locale === "en" ? "Try again" : "重新載入"}</button>
  </div>;

  // Stable keys preserve the last print until the next one finishes loading.
  const images = (previous ? [previous, photo] : [photo]).map(item => {
    const incoming = item.image === photo.image;
    // The original JPEG/PNG set has 1200px WebP prints. They cover the
    // 1160 × 780 lightbox at 1x without decoding the full camera file.
    return <picture className="absolute inset-0" key={item.image}>
      {/\.(jpe?g|png)$/i.test(item.image) && <source media="(max-resolution: 1dppx)" srcSet={item.thumbnail} />}
      <Image ref={incoming ? current : undefined} src={item.image}
        alt={incoming ? item.alt ?? item.title : ""} aria-hidden={incoming ? undefined : true} fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className={`object-contain ${incoming && previous ? "lightbox-incoming" : ""}`}
        onError={event => { if (current.current === event.currentTarget) setFailed(item.image); }}
        onLoad={event => {
          const image = event.currentTarget;
          if (!incoming || current.current !== image) return;
          fade.current?.cancel();
          if (!previous || !animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setDisplayed(photo);
            return;
          }
          const animation = image.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 180, easing: getComputedStyle(image).getPropertyValue("--motion-settle").trim(), fill: "forwards",
          });
          fade.current = animation;
          animation.finished.then(() => {
            if (current.current === image && image.isConnected) setDisplayed(photo);
          }, () => { /* Navigation or a rapid image change cancels the old transition. */ });
        }}
      />
    </picture>;
  });
  return <>
    {images}
    {displayed?.image !== photo.image && <span className="lightbox-loading" key={photo.image} role="status">
      {locale === "en" ? "Loading photograph…" : "正在載入照片…"}
    </span>}
  </>;
}

const PhotoCard = memo(function PhotoCard({
  photo,
  index,
  onOpen,
  locale = "en",
}: {
  photo: PhotographyItem;
  index: number;
  onOpen: (index: number, trigger: HTMLButtonElement, animate: boolean) => void;
  locale?: Locale;
}) {
  const alt = photo.alt ?? photo.title;

  return (
    <button
      type="button"
      onClick={(event) => onOpen(index, event.currentTarget, event.detail > 0)}
      aria-label={t(locale,`Open ${photo.title} in the photography lightbox`)}
      aria-haspopup="dialog"
      className="photo-gallery-card group"
      data-caption-top={photo.captionTop || undefined}
    >
      <Image
        src={photo.thumbnail}
        draggable={false}
        alt={t(locale,alt)}
        fill
        sizes="(max-width:700px) 94vw, (max-width:1100px) 55vw, 680px"
        style={{ objectPosition: photo.objectPosition ?? "center" }}
        className="photo-gallery-image object-cover"
      />
      <span className="photo-loupe" aria-hidden="true">
        <Image src={photo.thumbnail} alt="" fill draggable={false} sizes="(max-width:700px) 94vw, (max-width:1100px) 55vw, 680px"
          className="object-cover" style={{objectPosition:photo.objectPosition ?? "center"}} />
      </span>
      <span className="print-shade" aria-hidden="true" />
      <span className="print-light" aria-hidden="true" />

      {photo.overlayLabel && (
        <span className="font-handwritten gallery-script">
          {photo.overlayLabel}
        </span>
      )}

      <div className="gallery-caption">
        <div className="min-w-0 space-y-1">
          <p className="print-title">
            {photo.title}
          </p>
          {photo.location && <p className="print-location">
            <MapPin size={13} aria-hidden="true" />
            <span className="truncate">{photo.location}</span>
          </p>}
        </div>
        <span className="gallery-expand">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
});

const LightboxThumbnail = memo(function LightboxThumbnail({ photo, index, active, onSelect }: {
  photo: PhotographyItem;
  index: number;
  active: boolean;
  onSelect: (index: number, animate: boolean) => void;
}) {
  return <button type="button" tabIndex={active ? 0 : -1}
    aria-label={photo.title} aria-current={active || undefined}
    onClick={event => onSelect(index, event.detail > 0)}>
    <Image src={photo.thumbnail} alt="" width={76} height={54} draggable={false} />
  </button>;
});

function PhotoReel({ children, count, locale }: { children: ReactNode; count: number; locale: Locale }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const gesture = useRef({ startX: 0, startScroll: 0, down: false, dragged: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    // The track and every print have fixed dimensions between resizes.
    // Read all geometry before applying transforms to nearby prints.
    const prints = Array.from(element.children, child => ({
      card: child as HTMLElement, middle: 0, width: 0, progress: 0,
    }));
    let half = 0;
    const update = () => {
      const center = element.scrollLeft + half;
      const reduce = preference.matches;
      let nearest = 0;
      let distance = Infinity;
      prints.forEach((print, index) => {
        const offset = print.middle - center;
        if (Math.abs(offset) < distance) { distance = Math.abs(offset); nearest = index; }
        const progress = reduce || Math.abs(offset) > half + print.width * 2 ? 0
          : Math.max(-1.5, Math.min(1.5, offset / (print.width + 24)));
        if (progress === print.progress) return;
        print.progress = progress;
        print.card.style.transform = progress === 0 ? "" : `perspective(1000px) rotateY(${-progress * 14}deg) translateY(${Math.abs(progress) * 10}px) scale(${1 - Math.abs(progress) * .08})`;
      });
      setActive(nearest);
    };
    const schedule = () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(update); };
    const resize = new ResizeObserver(() => {
      half = element.clientWidth / 2;
      for (const print of prints) {
        print.width = print.card.offsetWidth;
        print.middle = print.card.offsetLeft + print.width / 2;
      }
      schedule();
    });
    resize.observe(element);
    resize.observe(prints[0].card);
    element.addEventListener("scroll", schedule, { passive: true });
    preference.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(pending);
      resize.disconnect();
      element.removeEventListener("scroll", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, [count]);

  function roll(direction: -1 | 1, smooth: boolean) {
    const element = track.current;
    if (!element) return;
    const index = (active + direction + count) % count;
    const card = element.children[index] as HTMLElement;
    const wrapped = Math.abs(index - active) > 1;
    element.scrollTo({ left: card.offsetLeft - (element.clientWidth - card.offsetWidth) / 2,
      behavior: smooth && !wrapped && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  }

  return <div className="photo-reel">
    <div className="photo-reel-tools"><p>{t(locale,"Drag or swipe to roll through the photographs.")}</p><div>
      <span aria-live="polite" aria-atomic="true">{active + 1} / {count}</span>
      <button type="button" aria-label={t(locale,"Roll to previous photograph")} onClick={event => roll(-1, event.detail > 0)}><ChevronLeft size={18} aria-hidden="true" /></button>
      <button type="button" aria-label={t(locale,"Roll to next photograph")} onClick={event => roll(1, event.detail > 0)}><ChevronRight size={18} aria-hidden="true" /></button>
    </div></div>
    <div className="photo-reel-track" ref={track} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={t(locale,"Rolling photography gallery")}
      onKeyDown={event => {
        if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        if (event.key === "Home" || event.key === "End") {
          const card = event.currentTarget.children[event.key === "Home" ? 0 : count - 1] as HTMLElement;
          event.currentTarget.scrollTo({left: card.offsetLeft - (event.currentTarget.clientWidth - card.offsetWidth) / 2, behavior: "instant"});
        } else roll(event.key === "ArrowLeft" ? -1 : 1, false);
      }}
      onFocusCapture={event => {
        const card = (event.target as HTMLElement).closest<HTMLElement>(".photo-reel-item");
        if (card && track.current && (event.target as HTMLElement).matches(":focus-visible")) track.current.scrollTo({left: card.offsetLeft - (track.current.clientWidth - card.offsetWidth) / 2, behavior: "instant"});
      }}
      onPointerDown={event => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        gesture.current = {startX: event.clientX, startScroll: event.currentTarget.scrollLeft, down: true, dragged: false};
      }}
      onPointerMove={event => {
        const drag = gesture.current;
        if (event.buttons !== 1) { drag.down = false; return; }
        if (!drag.down || event.pointerType !== "mouse") return;
        const delta = event.clientX - drag.startX;
        if (!drag.dragged && Math.abs(delta) < 6) return;
        drag.dragged = true;
        event.currentTarget.dataset.dragging = "true";
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.scrollLeft = drag.startScroll - delta;
      }}
      onPointerUp={event => {
        gesture.current.down = false;
        delete event.currentTarget.dataset.dragging;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={event => { gesture.current.down = false; delete event.currentTarget.dataset.dragging; }}
      onClickCapture={event => {
        if (gesture.current.dragged) { event.preventDefault(); event.stopPropagation(); gesture.current.dragged = false; }
      }}
    >{children}</div>
  </div>;
}

function signed(value: number, digits = 0) {
  return (value > 0 ? "+" : "") + value.toFixed(digits);
}

function matchesCategory(photo: PhotographyItem, category: string) {
  if (category === "art-portraits") return photo.artPortrait;
  if (category === "university-years") return photo.universityYears;
  return category === "all" || (photo.category ?? "places") === category;
}

// Both languages share the same photo order. Index only public gallery text.
const englishPhotos = getResumeData("en").photography;
const chinesePhotos = getResumeData("zh-Hant").photography;
const years = [...new Set(englishPhotos.map(photo => photo.date.slice(0, 4)).filter(Boolean))].sort();
// Place a month-only or year-only caption after the dated work in that period.
const sortDates = englishPhotos.map(({ date }) => date + "9999-99-99".slice(date.length));
const searchText = englishPhotos.map((photo, index) => {
  const translated = chinesePhotos[index];
  const place = photo.location;
  const day = photo.date;
  const subject = [photo.title, photo.alt, translated.title, translated.alt].join(" ");
  const campus = photo.universityYears;
  const degreeCeremony = campus && day === "2023-06-15";
  const camera = photo.camera?.split(" · ")[0];
  return [
    photo.title, translated.title, place, translated.location, photo.date, photo.modelNickname,
    photo.alt, translated.alt, camera, photo.titleSource, translated.titleSource,
    translated.titleSource?.includes("張岱") ? "张岱 湖心亭看雪" : "",
    translated.titleSource?.includes("韓愈") ? "韩愈 昼月" : "",
    translated.titleSource?.includes("張養浩") ? "张养浩 雁儿落兼得胜令" : "",
    photo.titleSource ? "Poetry 詩詞 诗词 題名出處 题名出处" : "",
    degreeCeremony || /graduat|commencement|mortarboard|學位|畢業/i.test(subject) ||
      (campus && ["2022-06-08", "2023-06-06", "2023-06-10"].includes(day)) ? "Graduation 畢業 毕业" : "",
    degreeCeremony ? "Degree ceremony Commencement 學位授予 学位授予 畢業典禮 毕业典礼" : "",
    /library|圖書館/i.test(subject) || (campus && day === "2021-09-20") ? "Library 圖書館 图书馆" : "",
    /hanfu|漢服/i.test(subject) || (photo.artPortrait && day === "2022-05-19") ? "Hanfu 漢服 汉服" : "",
    campus && ["2021-09-21", "2022-09-09"].includes(day) ? "Mid-Autumn Mid Autumn 中秋" : "",
    campus && ["2020-10-29", "2022-10-20"].includes(day) ? "Sports Day Track Meet 運動會 运动会" : "",
    campus && day === "2020-10-06" ? "Anniversary 校慶 校庆" : "",
    photo.adjustments ? "XMP 修圖記錄 修图记录 調色紀錄 调色记录" : "",
    camera === "Canon PowerShot A400" ? "CCD" : "",
    place.includes("Hefei University of Technology") || /合肥工業大學|合工大/.test(subject)
      ? "Hefei University of Technology 合工大 合肥工业大学 合肥工業大學 HFUT" : "",
    place.includes("University of Minnesota") ? "明大 明尼苏达大学" : "",
    translated.location.includes("明尼蘇達") ? "Minnesota 明州 明尼苏达" : "",
    /Lake Superior|^Duluth,/.test(place) || photo.alt?.includes("Lake Superior") ? "Lake Superior 蘇必略湖 苏必利尔湖 蘇必利爾湖 苏必略湖" : "",
    /Duluth|杜魯斯/.test(subject) || place.includes("Duluth") ? "Duluth 杜魯斯 杜鲁斯 德盧斯 德卢斯" : "",
    place.includes("Gooseberry Falls") ? "鹅莓瀑布" : "",
    /lighthouse|燈塔/i.test(subject) || place.includes("Lighthouse") ? "Lighthouse 燈塔 灯塔" : "",
    place.includes("Wisconsin") ? "威斯康星" : "",
    place.includes("Philadelphia") && photo.date === "2024-12-19" ? "UPenn Penn 賓大 宾大 费城" : "",
    place.includes("Longwood Gardens") ? "长木花园" : "",
    place.includes("Yunnan") ? "云南" : "",
    place.includes("Jade Dragon Snow Mountain") ? "玉龙雪山 Yulong 滇西北" : "",
    /Wenzhou|Rui’an|Xiwān/.test(place) ? "Wenzhou 溫州 温州" : "",
    place.includes("Rui’an") ? "Ruian 瑞安" : "",
    place.includes("Yunhe") ? "Yunhe Rice Terraces 雲和梯田 云和梯田" : "",
    place.includes("Mayu") && day === "2024-01-28" ? "Lantern Festival 馬嶼燈會 马屿灯会" : "",
    place.includes("Longwan") && day === "2024-03-10" ? "Half Marathon 龍灣半馬 龙湾半马 龍灣半程馬拉松 龙湾半程马拉松" : "",
    place.includes("Dalian") ? "大连" : "",
    subject.includes("棒棰島") ? "棒棰岛" : "",
    place.includes("Lüshun") ? "旅顺 Lushun" : "",
    /Nanjing|Nanking/.test(place) ? "Nanjing Nanking" : "",
    /Hangzhou|Hang Chow/.test(place) ? "Hangzhou Hang Chow" : "",
    /Quanzhou|Tsuan Chow/.test(place) ? "Quanzhou Tsuan Chow" : "",
    /Beijing|Peking/.test(place) ? "Beijing Peking" : "",
    place.includes("Forbidden City") ? "故宮 故宫 紫禁城" : "",
    place.includes("Summer Palace") ? "頤和園 颐和园" : "",
    place.includes("Great Wall") ? "長城 长城" : "",
    place.includes("Seattle") ? "西雅图" : "",
    place.includes("Washington, DC") ? "华盛顿特区" : "",
    place.includes("Blue Ridge Mountains") ? "蓝岭山脉 弗吉尼亚 维吉尼亚" : "",
    /Sichuan–Tibet|Lhasa/.test(place) ? "川藏線 川藏线 318" : "",
    place.includes("Lhasa") ? "拉萨 Tibet 西藏" : "",
    place.includes("Potala Palace") ? "布达拉宫" : "",
    /Southwestern United States|Monument Valley|Zion National Park|Horseshoe Bend|Grand Canyon|Hoover Dam|Antelope Canyon|Death Valley|Bryce Canyon|Red Rock Canyon/.test(place) || translated.alt?.includes("美西大環線") ? "美西大環線 美西大环线 Southwest" : "",
    place.includes("Antelope Canyon") ? "羚羊峡谷" : "",
    place.includes("Grand Canyon") ? "大峡谷" : "",
    place.includes("Horseshoe Bend") ? "马蹄湾" : "",
    place.includes("Hoover Dam") ? "胡佛大坝 胡佛水坝 胡佛大壩" : "",
    place.includes("Monument Valley") ? "纪念碑谷" : "",
    place.includes("Zion National Park") ? "锡安国家公园" : "",
    place.includes("Bryce Canyon") ? "犹他州 布莱斯峡谷国家公园" : "",
    place.includes("Red Rock Canyon") ? "内华达州 红岩峡谷 紅石峽谷 红石峡谷" : "",
    place.includes("Death Valley") ? "死亡谷国家公园 加利福尼亞 加利福尼亚" : "",
    place.includes("Badwater Basin") ? "恶水盆地" : "",
    place.includes("Natural Bridge") ? "天然桥" : "",
  ].join(" ").toLowerCase();
});

export function EditorialPhotography({ preview = false, locale = "en" }: { preview?: boolean; locale?: Locale }) {
  const photographs = getResumeData(locale).photography as PhotographyItem[];
  const [view, setView] = useGalleryState("atlasPhotos", { activeCategory: "all", reel: false, query: "" });
  const { activeCategory, reel, query = "" } = view;
  const search = useRef<HTMLInputElement>(null);

  const followGalleryLink = useEffectEvent(() => {
    const url = new URL(window.location.href);
    const hash = url.hash.slice(1);
    const query = url.searchParams.get("q") ?? "";
    const type = url.searchParams.get("type");
    if (hash === "art-portraits" || hash === "university-years") setView({ activeCategory: hash, query });
    else if (hash === "gallery") setView({ activeCategory: type === "places" || type === "portraits" ? type : "all", query });
    else if (query) setView({ query });
  });

  useEffect(() => {
    if (preview) return;
    followGalleryLink();
    const onHashChange = () => followGalleryLink();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [preview]);

  function filterPhotos(category: string, text = query) {
    if (!preview) {
      const url = new URL(window.location.href);
      url.hash = category === "art-portraits" || category === "university-years" ? category : "gallery";
      if (category === "places" || category === "portraits") url.searchParams.set("type", category);
      else url.searchParams.delete("type");
      if (text.trim()) url.searchParams.set("q", text.trim());
      else url.searchParams.delete("q");
      setView({ activeCategory: category, query: text }, url);
    } else {
      setView({ activeCategory: category });
    }
  }

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const openingTrigger = useRef<HTMLButtonElement | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [origin, setOrigin] = useState("");
  const [animatePhoto, setAnimatePhoto] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = strip.current;
    const thumb = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !thumb) return;
    const smooth = animatePhoto && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2,
      behavior: smooth ? "smooth" : "instant",
    });
    if (row.contains(document.activeElement)) thumb.focus({ preventScroll: true });
  }, [selectedIndex, animatePhoto]);

  const featuredIndex = Math.max(
    photographs.findIndex((photograph) => photograph.featured),
    0
  );

  const words = query.trim().split(/\s+/).filter(Boolean);
  const year = words.find(word => years.includes(word));
  const otherWords = words.filter(word => word !== year);
  // A literal substring search for UMN also finds “autumn” and “column”.
  const terms = otherWords.map(word => word.toLowerCase()).map(word => word === "umn" ? "university of minnesota" : word);
  const acrossYears = photographs
    .map((_, index) => index)
    .filter(index => terms.every(term => searchText[index].includes(term)));
  const availableYears = new Set(acrossYears
    .filter(index => matchesCategory(photographs[index], activeCategory))
    .map(index => photographs[index].date.slice(0, 4)));
  const matchingIndexes = year ? acrossYears.filter(index => photographs[index].date.startsWith(year)) : acrossYears;
  const filteredIndexes = matchingIndexes.filter(index => matchesCategory(photographs[index], activeCategory));

  // Keep the curated order within a day, including photographs from the same burst.
  if (year) filteredIndexes.sort((a, b) => sortDates[a].localeCompare(sortDates[b]));

  const categoryIndexes = !year && activeCategory === "all" && filteredIndexes.includes(featuredIndex)
    ? [featuredIndex, ...filteredIndexes.filter(index => index !== featuredIndex)] : filteredIndexes;
  const reelIndexes = categoryIndexes.slice(0, preview ? 5 : undefined);
  const selectedPhoto = selectedIndex === null ? null : photographs[selectedIndex];

  const openPhoto = useCallback((index: number, trigger: HTMLButtonElement, animate: boolean) => {
    const box = trigger.getBoundingClientRect();
    setOrigin(animate ? `${100 * (box.left + box.width / 2) / innerWidth}% ${100 * (box.top + box.height / 2) / innerHeight}%` : "");
    openingTrigger.current = trigger;
    setAnimatePhoto(false);
    setSelectedIndex(index);
    setLightboxOpen(true);
  }, [setLightboxOpen]);

  const selectPhoto = useCallback((index: number, animate: boolean) => {
    setAnimatePhoto(animate);
    setSelectedIndex(index);
  }, []);

  function moveLightbox(direction: -1 | 1, animate = false) {
    setAnimatePhoto(animate);
    setSelectedIndex((current) => {
      if (current === null) return null;
      const currentPosition = reelIndexes.indexOf(current);
      return reelIndexes[(currentPosition + direction + reelIndexes.length) % reelIndexes.length];
    });
  }

  const cards = reelIndexes.map(index => <div
    className="photo-reel-item"
    data-wide={photographs[index].wide || undefined}
    data-tall={photographs[index].tall || undefined}
    key={photographs[index].image}
  >
    <PhotoCard locale={locale} photo={photographs[index]} index={index} onOpen={openPhoto} />
  </div>);

  return (
    <section id={preview ? undefined : "art-portraits"} aria-label={t(locale,"Photography")}>
      <div className="photo-tools" id={preview ? undefined : "university-years"}>
        <div className="photo-filters" role="group" aria-label={t(locale,"Photography")}>
          {(["all","places","portraits","art-portraits","university-years"] as const).map(category => {
            const count = matchingIndexes.filter(index => matchesCategory(photographs[index], category)).length;
            const label = {all: "All Photos", places: "Places", portraits: "Portraits", "art-portraits": "Art portraits", "university-years": "University years"}[category];
            return <button key={category} type="button" aria-pressed={category === activeCategory}
              onClick={() => filterPhotos(category)}>{t(locale,label)} <span>{count}</span></button>;
          })}
        </div>
        {!preview && <div className="work-search">
          <Search size={17} aria-hidden="true" />
          <input type="search" ref={search} value={query} placeholder={t(locale,"Title, place, year or camera")}
            aria-label={t(locale,"Search photographs by title, place, year or camera")}
            onChange={event => filterPhotos(activeCategory, event.target.value)} />
          {query && <button type="button" aria-label={t(locale,"Clear search")}
            onClick={() => { filterPhotos(activeCategory, ""); search.current?.focus({ preventScroll: true }); }}>
            <X size={16} aria-hidden="true" />
          </button>}
        </div>}
        <div className="photo-views">
          <button type="button" title={t(locale,"Grid view")} aria-label={t(locale,"Grid view")} aria-pressed={!reel} onClick={() => setView({ reel: false })}>
            <LayoutGrid size={18} aria-hidden="true" />
          </button>
          <button type="button" title={t(locale,"Filmstrip view")} aria-label={t(locale,"Filmstrip view")} aria-pressed={reel} onClick={() => setView({ reel: true })}>
            <GalleryHorizontal size={19} aria-hidden="true" />
          </button>
        </div>
        {!preview && <div className="photo-years" role="group" aria-label={locale === "en" ? "Filter by year" : "按年份篩選"}>
          {years.map(value => <button type="button" key={value} aria-pressed={year === value}
            disabled={year !== value && !availableYears.has(value)}
            onClick={() => filterPhotos(activeCategory, (year === value ? otherWords : [...otherWords, value]).join(" "))}>
            {value}
          </button>)}
        </div>}
      </div>
      <p className="sr-only" aria-live="polite">{locale==="en" ? reelIndexes.length+" photographs in "+activeCategory+"." : "共 "+reelIndexes.length+" 張照片。"}</p>
      {!reelIndexes.length ? <div className="work-empty">
        <h2>{t(locale,"No matching photographs")}</h2>
        <button type="button" onClick={() => { filterPhotos("all", ""); search.current?.focus({ preventScroll: true }); }}>
          {t(locale,"Clear search and filters")}
        </button>
      </div> : reel ? <PhotoReel key={activeCategory + ":" + query} count={reelIndexes.length} locale={locale}>{cards}</PhotoReel>
        : <div key={activeCategory} className="contact-sheet">{cards}</div>}

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}
        onOpenChangeComplete={open => { if (!open) setSelectedIndex(null); }}>
        {selectedPhoto && (
          <DialogContent closeLabel={t(locale,"Close")} finalFocus={openingTrigger}
            data-animated={origin ? "true" : undefined} style={{ transformOrigin: origin }}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                moveLightbox(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
            className="photo-lightbox">
            <div className="lightbox-stage"
              onTouchStart={event => {
                const point = event.touches[0];
                touchStart.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
              }}
              onTouchEnd={event => {
                if (!touchStart.current) return;
                const point = event.changedTouches[0];
                const dx = point.clientX - touchStart.current.x;
                if (Math.abs(dx) > Math.max(48, Math.abs(point.clientY - touchStart.current.y))) moveLightbox(dx < 0 ? 1 : -1, true);
                touchStart.current = null;
              }}>
              <LightboxImage locale={locale} photo={{ ...selectedPhoto, alt: t(locale,selectedPhoto.alt ?? selectedPhoto.title) }} animate={animatePhoto} />
            </div>
            <div className="lightbox-nav">
              <button type="button" onClick={event => moveLightbox(-1, event.detail > 0)}
                aria-label={t(locale,"View previous photograph")}><ChevronLeft size={20} /></button>
              <div className="lightbox-strip" ref={strip} role="group" aria-label={t(locale,"Filmstrip view")}>
                {reelIndexes.map(index => <LightboxThumbnail key={photographs[index].image}
                  photo={photographs[index]} index={index} active={selectedIndex === index} onSelect={selectPhoto} />)}
              </div>
              <button type="button" onClick={event => moveLightbox(1, event.detail > 0)}
                aria-label={t(locale,"View next photograph")}><ChevronRight size={20} /></button>
            </div>
            <DialogHeader
              key={selectedPhoto.image}
              aria-live="polite"
              className="lightbox-caption"
            >
              <div className="lightbox-story">
                <div className="lightbox-meta">
                  <span>{reelIndexes.indexOf(selectedIndex!) + 1} / {reelIndexes.length}</span>
                  {selectedPhoto.modelNickname && (
                    <span>{locale === "en" ? "Model" : "模特兒"} · {selectedPhoto.modelNickname}</span>
                  )}
                  {selectedPhoto.location && <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-cinnabar" aria-hidden="true" />
                    {selectedPhoto.location}
                  </span>}
                  {selectedPhoto.date && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-cinnabar" aria-hidden="true" />
                      {selectedPhoto.date}
                    </span>
                  )}
                </div>
                <DialogTitle>
                  {selectedPhoto.title}
                </DialogTitle>
                {selectedPhoto.titleSource && (
                  <a className="lightbox-source" href={selectedPhoto.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {locale === "en" ? "Title from" : "題名出自"} {selectedPhoto.titleSource} <span aria-hidden="true">↗</span>
                  </a>
                )}
                <DialogDescription>
                  {selectedPhoto.description}
                </DialogDescription>
              </div>
              <dl className="lightbox-notes">
                <dt>{locale === "en" ? "Camera settings" : "拍攝參數"}</dt>
                <dd className="lightbox-settings">
                  {selectedPhoto.camera ?? (locale === "en" ? "No verified camera settings" : "未能核實原始拍攝參數")}
                </dd>
                {selectedPhoto.adjustments && (
                  <>
                    <dt>{locale === "en" ? "Saved adjustments · XMP" : "修圖記錄 · XMP"}</dt>
                    <dd className="lightbox-settings">
                      {locale === "en" ? "Exposure" : "曝光"} {signed(selectedPhoto.adjustments.exposure, 2)} EV
                      {" · "}{locale === "en" ? "Highlights" : "亮部"} {signed(selectedPhoto.adjustments.highlights)}
                      {" · "}{locale === "en" ? "Shadows" : "陰影"} {signed(selectedPhoto.adjustments.shadows)}
                      {selectedPhoto.adjustments.tint != null && (
                        <>{" · "}{locale === "en" ? "Tint" : "色調"} {signed(selectedPhoto.adjustments.tint)}</>
                      )}
                    </dd>
                  </>
                )}
                <dt>{locale === "en" ? "Editing suggestion" : "調色建議"}</dt>
                <dd>{selectedPhoto.editingTip}</dd>
              </dl>
            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
