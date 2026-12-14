"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, Check, Download, Menu, X, Moon, Sun } from "lucide-react";
import { CommandMenu } from "@/components/command-menu";
import { LiveStatus } from "@/components/live-status";
import { localeFromPath, withoutLocale, localePath, t, type Locale } from "@/lib/i18n";
import { resumeData } from "@/data/resume";

const pages = [
  ["/", "Home"], ["/work/", "Work"], ["/photography/", "Photography"],
  ["/beyond/", "Beyond"], ["/notes/", "Notes"], ["/academic/", "Academic / CV"],
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const route = usePathname();
  const locale = localeFromPath(route);
  const pathname = withoutLocale(route);
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const content = useRef<HTMLElement>(null);
  const chapters = useRef<HTMLElement>(null);

  useEffect(() => {
    const dismiss = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsDark(document.documentElement.classList.contains("dark")), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (!tab) return;
    const destinations: Record<string, string> = {
      projects: "/work/", photography: "/photography/", blog: "/notes/",
      research: "/academic/#publications", about: "/beyond/",
    };
    let destination = destinations[tab];
    if (tab === "about" && window.location.hash === "#cv") destination = "/academic/#cv";
    if (tab === "about" && window.location.hash === "#language-culture-heading") destination = "/beyond/#language-culture";
    if (destination) router.replace(localePath(locale,destination));
  }, [pathname, router, locale]);

  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  // A single pointer sample per frame. Read the hit area before changing its layers.
  useEffect(() => {
    const main = content.current;
    if (!main) return;
    const pointer = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const glow = main.parentElement?.querySelector<HTMLElement>(".page-light");
    const prints = ".work-card .work-poster, .surface-sketch, .case-print, .contact-sheet .photo-gallery-card";
    const targets = prints + ", .study-plot, .unified-grid, .coast-stage, .work-intro, .notes-page .journal-intro, .photo-card, .river-scene, .place-index a, .illustrated-row, .study-link, .note-stamp, .editorial-note, .record-entry, .milestone-item, .record-teaching-card, .publication, .study-sources a, .article-pager a";
    // Measure the stationary frame. The artwork inside can grow, turn and
    // recede without changing its own hit area or that of the next print.
    const frames = ".unified-grid,.work-card,.photo-spread,.study-link,.illustrated-row,.record-culture,.river-scene,.note-stamp,.contact-sheet .photo-reel-item,.case-print,.article-pager a,.editorial-note,.milestone-item,.record-teaching-card";
    const nearby = new Set<HTMLElement>();
    function resetLayer(el:HTMLElement) {
      for (const prop of ["--lean-x","--lean-y","--near"]) el.style.removeProperty(prop);
      nearby.delete(el);
    }
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0, y = 0;
    let tracking = false;
    const release = () => {
      if (!active) return;
      active.removeAttribute("data-pointing");
      for (const prop of ["--pointer-x","--pointer-y","--travel-x","--travel-y"]) active.style.removeProperty(prop);
      active.querySelector<HTMLElement>(".print-light")?.style.removeProperty("translate");
      active = null;
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      tracking = false;
      glow?.removeAttribute("data-lit");
      nearby.forEach(resetLayer);
      release();
    };
    const paint = () => {
      frame = 0;
      if (!pointer.matches || main.parentElement?.dataset.motion === "paused") return clear();
      // Re-test under a stationary pointer too, as scrolling can replace the card.
      const hit = document.elementFromPoint(x,y);
      if (!hit || !main.contains(hit) || hit.closest("dialog")) return clear();
      const next = hit.closest<HTMLElement>(targets);
      const rect = next?.getBoundingClientRect();
      // Use the SVG's own coordinates, including letterboxing and page transforms.
      const matrix = next?.classList.contains("study-plot") && next.querySelector("svg")?.getScreenCTM();
      const lens = matrix ? new DOMPoint(x,y).matrixTransform(matrix.inverse()) : null;
      const cue = glow && next?.classList.contains("work-poster") ? next.querySelector<HTMLElement>(".work-poster-cue") : null;
      const padX = cue ? cue.offsetWidth/2 + 12 : 0;
      const padY = cue ? cue.offsetHeight/2 + 12 : 0;
      const samples = [];
      for (const frame of main.querySelectorAll<HTMLElement>(frames)) {
        const box = frame.getBoundingClientRect();
        if (!box.width || box.top>y+220 || box.bottom<y-220 || box.left>x+220 || box.right<x-220) continue;
        const dx=(x-box.left-box.width*.5)/(box.width*.5+66);
        const dy=(y-box.top-box.height*.5)/(box.height*.5+66);
        const force=Math.exp(-1.32*(dx*dx+dy*dy));
        if (force>.006) samples.push({frame,dx,dy,force});
      }
      const previous = new Set(nearby);
      for (const sample of samples) {
        const {frame,dx,dy,force}=sample;
        previous.delete(frame);
        nearby.add(frame);
        frame.style.setProperty("--near",force.toFixed(4));
        frame.style.setProperty("--lean-x",(dx*force*2.65).toFixed(4));
        frame.style.setProperty("--lean-y",(dy*force*2.65).toFixed(4));
      }
      previous.forEach(resetLayer);
      if (next !== active) release();
      if (glow) {
        glow.style.transform = `translate3d(${x}px,${y}px,0)`;
        glow.setAttribute("data-lit","");
      }
      active = next;
      if (!active || !rect?.width || !rect.height) return;
      const u = Math.max(-1, Math.min(1, 2 * (x - rect.left) / rect.width - 1));
      const v = Math.max(-1, Math.min(1, 2 * (y - rect.top) / rect.height - 1));
      if (!active.hasAttribute("data-pointing")) active.setAttribute("data-pointing","");
      active.style.setProperty("--pointer-x",String(u));
      active.style.setProperty("--pointer-y",String(v));
      if (lens) {
        active.style.setProperty("--travel-x",lens.x+"px");
        active.style.setProperty("--travel-y",lens.y+"px");
        return;
      }
      if (cue || active.matches(".photo-gallery-card")) {
        active.style.setProperty("--travel-x",u * Math.max(0,rect.width/2-padX)+"px");
        active.style.setProperty("--travel-y",v * Math.max(0,rect.height/2-padY)+"px");
      }
      if (!active.matches(prints)) return;
      const light = active.querySelector<HTMLElement>(".print-light");
      if (light) light.style.translate = `${u * 42}% ${v * 13}%`;
    };
    const followScroll = () => {
      if (tracking && !frame) frame = requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType === "touch" || event.buttons) return;
      tracking = true;
      x = event.clientX;
      y = event.clientY;
      followScroll();
    };
    // Hold the frame steady through mouse down, focus and click. Recentring
    // on mouse focus can slide a small control out from under the pointer.
    const onPress = (event: PointerEvent) => { if (event.pointerType === "touch") clear(); };
    const onFocus = (event: FocusEvent) => { if (event.target instanceof Element && event.target.matches(":focus-visible")) clear(); };
    window.addEventListener("scroll", followScroll, { passive: true });
    window.addEventListener("resize", followScroll);
    main.addEventListener("pointermove", move, { passive: true });
    main.addEventListener("pointerup", move, { passive: true });
    main.addEventListener("pointerleave", clear);
    main.addEventListener("pointercancel", clear);
    main.addEventListener("pointerdown", onPress);
    main.addEventListener("focusin", onFocus);
    window.addEventListener("blur", clear);
    pointer.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("scroll", followScroll);
      window.removeEventListener("resize", followScroll);
      main.removeEventListener("pointermove", move);
      main.removeEventListener("pointerup", move);
      main.removeEventListener("pointerleave", clear);
      main.removeEventListener("pointercancel", clear);
      main.removeEventListener("pointerdown", onPress);
      main.removeEventListener("focusin", onFocus);
      window.removeEventListener("blur", clear);
      pointer.removeEventListener("change", clear);
    };
  }, [route]);

  // Section heights change when a research note is unfolded. Read the current landmarks.
  useEffect(() => {
    const index = chapters.current;
    if (!index) return;
    const items = Array.from(index.querySelectorAll("a"), link => ({
      link, section: document.getElementById(link.hash.slice(1)),
    }));
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const cursor = innerHeight * .44;
      const tops = items.map(({section}) => section?.getBoundingClientRect().top ?? Infinity);
      // The cover starts at the top of the document, above the reading cursor.
      tops[0] = cursor - scrollY;
      const current = tops.reduce((position,top,i) => top<=cursor ? i : position,0);
      const span = tops[current+1] - tops[current];
      const part = span>0 ? Math.max(0,(cursor-tops[current])/span) : 0;
      index.style.setProperty("--chapter-progress",String((current+part)/(items.length-1)));
      if (current === last) return;
      items[last]?.link.removeAttribute("aria-current");
      items[current]?.link.setAttribute("aria-current", "location");
      last = current;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    if (content.current) resize.observe(content.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [route]);

  function toggleTheme() {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* The theme still works when storage is unavailable. */ }
  }

  if (pathname.startsWith("/field-atlas")) return <>{children}</>;
  const home = pathname === "/";
  const active = (href: string) => href === "/" ? home : pathname.startsWith(href) || (href === "/work/" && pathname.startsWith("/portfolio/")) || (href === "/notes/" && pathname.startsWith("/blog/"));

  return (
    <div lang={locale} data-locale={locale} className={`world ${home ? "reference-home unified-page" : "reference-academic"}`}>
      <a className="skip" href="#main-content">{t(locale,"Skip to content")}</a>
      <header id="site-heading" className="world-wrap masthead">
        <Link className="brand" href={localePath(locale,"/")} aria-label={t(locale,"Ztang Yit Xiaang — Home")}>
          <span className="seal" aria-hidden="true">陳</span>
          <span><span className="brand-name">{resumeData.title}</span><span className="brand-note">{t(locale,"A personal field atlas")}</span></span>
        </Link>
        <nav className="navigation" aria-label={t(locale,"Main navigation")}>
          {pages.map(([href, label]) => <Link key={href} href={localePath(locale,href)} className={active(href) ? "current" : undefined} aria-current={active(href) ? "page" : undefined}>{t(locale,label)}</Link>)}
        </nav>
        <div className="site-actions">
          <LanguageSwitch locale={locale} pathname={pathname} />
          <CommandMenu locale={locale} onToggleTheme={toggleTheme} isDark={isDark} />
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={t(locale,`Switch to ${isDark ? "light" : "dark"} theme`)}>{isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}</button>
        </div>
        <details className="mobile-menu" ref={menu} onKeyDown={event => {
          if (event.key === "Escape") { menu.current!.open = false; menu.current?.querySelector("summary")?.focus(); }
        }}>
          <summary onClick={event => {
            if (menu.current) menu.current.dataset.keyboard = String(event.detail === 0);
          }}>
            <Menu size={21} aria-hidden="true" /><X size={21} aria-hidden="true" />
            <span className="sr-only">{t(locale,"Explore")}</span>
          </summary>
          <nav aria-label={t(locale,"Mobile navigation")} onClick={event => {
            if (menu.current && (event.target as Element).closest("a")) menu.current.open = false;
          }}>
            {pages.map(([href, label], i) => <Link key={href} href={localePath(locale,href)} aria-current={active(href) ? "page" : undefined}>
              <span aria-hidden="true">0{i}</span>{t(locale,label)}
              {active(href) && <Check size={16} aria-hidden="true" />}
            </Link>)}
            <a download href={resumeData.resumeUrl}><Download size={16} aria-hidden="true" />{t(locale,"Download CV (PDF) ↗")}</a>
          </nav>
        </details>
      </header>
      <div className="reading-progress" aria-hidden="true" />
      <span aria-hidden="true" className="page-light" />
      {home && <nav ref={chapters} className="chapter-index" aria-label={locale === "en" ? "Jump to chapter" : "跳至章節"}>
        {[["site-heading","Home"],["selected-work","Work"],["beyond","Beyond"],["notebook","Notes"]].map(([id,label], i) =>
          <a key={id} href={"#" + id} aria-label={t(locale,label)}>
            <span>{t(locale,label)}</span><b aria-hidden="true">0{i}</b>
          </a>)}
      </nav>}
      <main id="main-content" ref={content} tabIndex={-1}>{children}</main>
      <footer className="world-wrap world-footer">
        <div className="footer-status">
          <LiveStatus locale={locale} />
          <div className="footer-links">
            <a className="text-link" download href={resumeData.resumeUrl}>{t(locale,"Download CV (PDF) ↗")}</a>
            <a href="#site-heading" aria-label={t(locale,"Back to top")} title={t(locale,"Back to top")}><ArrowUp size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer">
          <span>© {new Date().getFullYear()} {resumeData.title}</span>
          <span className="folio-note">{t(locale,"The geometry of curiosity. The shape of a life.")}</span>
          <nav aria-label={t(locale,"Social links")}>
            <a href={resumeData.socials.github}>{t(locale,"GitHub ↗")}</a><a href={resumeData.socials.googlescholar}>{t(locale,"Scholar ↗")}</a><a href={resumeData.socials.linkedin}>{t(locale,"LinkedIn ↗")}</a><a href={resumeData.socials.instagram}>{t(locale,"Instagram ↗")}</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function LanguageSwitch({locale,pathname}:{locale:Locale;pathname:string}) {
  const router=useRouter();
  if (localePath("zh-Hant", pathname) === pathname) return null;
  return <nav className="language-switch" aria-label={locale === "en" ? "Language" : "語言"}>
    {(["en","zh-Hant"] as const).map(value => <Link key={value} href={localePath(value,pathname)}
      hrefLang={value} lang={value} aria-current={locale === value ? "page" : undefined}
      aria-label={value === "en" ? "View this page in English" : "以繁體中文閱讀此頁"}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        router.push(localePath(value,pathname) + window.location.search + window.location.hash);
      }}>{value === "en" ? "EN" : "中"}</Link>)}
  </nav>;
}
