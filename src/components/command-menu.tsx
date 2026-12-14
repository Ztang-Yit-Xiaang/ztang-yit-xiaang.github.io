"use client";

import { Fragment, useEffect, useRef, useState, useTransition } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { 
  Search, 
  FileText, 
  FolderGit2, 
  BookOpen, 
  Camera, 
  Sparkles, 
  Sun, 
  Moon, 
  Copy, 
  Check, 
  Download, 
  GraduationCap,
  CornerDownLeft, X
} from "lucide-react";
import { getResumeData, localePath, t, type Locale } from "@/lib/i18n";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Projects" | "Research" | "Blog" | "Photography" | "Actions";
  icon: React.ReactNode;
  keywords?: string;
  action: () => void;
}

export function CommandMenu({
  onToggleTheme,
  isDark,
  locale = "en",
}: {
  onSelectTab?: (tab: string) => void;
  onToggleTheme: () => void;
  isDark: boolean;
  locale?: Locale;
}) {
  const resumeData=getResumeData(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [, startTransition] = useTransition();

  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  // Build the complete command catalog
  const items: CommandItem[] = [
    // Quick Actions
    {
      id: "action-cv",
      title: "Download Resume / CV (PDF)",
      category: "Actions",
      keywords: "resume cv download pdf bio",
      icon: <Download className="h-4 w-4 text-cinnabar" />,
      action: () => {
        const link = document.createElement("a");
        link.href = resumeData.resumeUrl;
        link.download = "";
        link.click();
        setIsOpen(false);
      },
    },
    {
      id: "action-email",
      title: `Copy Email (${resumeData.email})`,
      category: "Actions",
      keywords: "email contact message mail",
      icon: copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-indigo-500" />,
      action: () => {
        void copyEmail();
      },
    },
    {
      id: "action-theme",
      title: `Switch to ${isDark ? "Light" : "Dark"} Mode`,
      category: "Actions",
      keywords: "theme mode dark light toggle color",
      icon: isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-500" />,
      action: () => {
        onToggleTheme();
        setIsOpen(false);
      },
    },
    {
      id: "action-github",
      title: "Visit GitHub Profile",
      category: "Actions",
      keywords: "github code repository git",
      icon: <FolderGit2 className="h-4 w-4 text-zinc-500" />,
      action: () => {
        window.open(resumeData.socials.github, "_blank");
        setIsOpen(false);
      },
    },
    {
      id: "action-scholar",
      title: "Visit Google Scholar",
      category: "Actions",
      keywords: "google scholar citations papers publications research",
      icon: <GraduationCap className="h-4 w-4 text-emerald-500" />,
      action: () => {
        window.open(resumeData.socials.googlescholar, "_blank");
        setIsOpen(false);
      },
    },

    { id: "nav-home", title: "Go to Home", category: "Navigation", keywords: "home profile portrait introduction", icon: <Sparkles className="h-4 w-4" />, action: () => { router.push(localePath(locale,"/")); setIsOpen(false); } },
    // Main pages
    {
      id: "nav-about",
      title: "Go to Beyond & Culture",
      category: "Navigation",
      keywords: "profile about bio culture language wenzhounese",
      icon: <Sparkles className="h-4 w-4 text-cinnabar" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,"/beyond/"));
        });
        setIsOpen(false);
      },
    },
    {
      id: "nav-projects",
      title: "Go to Work & Research",
      category: "Navigation",
      keywords: "projects portfolio software systems code",
      icon: <FolderGit2 className="h-4 w-4 text-cyan-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,"/work/"));
        });
        setIsOpen(false);
      },
    },
    {
      id: "nav-research",
      title: "Go to Research & Publications",
      category: "Navigation",
      keywords: "research papers publications education experience teaching cv osqp sketching",
      icon: <BookOpen className="h-4 w-4 text-emerald-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,"/academic/#publications"));
        });
        setIsOpen(false);
      },
    },
    {
      id: "nav-photography",
      title: "Go to Photography Journal",
      category: "Navigation",
      keywords: "photos photography gallery travel pictures dalian",
      icon: <Camera className="h-4 w-4 text-amber-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,"/photography/"));
        });
        setIsOpen(false);
      },
    },
    {
      id: "nav-blog",
      title: "Go to Notes",
      category: "Navigation",
      keywords: "blog posts essays thoughts articles notes",
      icon: <FileText className="h-4 w-4 text-purple-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,"/notes/"));
        });
        setIsOpen(false);
      },
    },

    {
      id: "nav-playground",
      title: "Optimization playground",
      category: "Navigation",
      keywords: "gradient descent quadratic step size",
      icon: <Sparkles size={17} />,
      action: () => { router.push(localePath(locale,"/work/optimization-playground/")); setIsOpen(false); },
    },

    // Individual Projects
    ...resumeData.projects.map((project) => ({
      id: `project-${project.link}`,
      title: project.title,
      category: "Projects" as const,
      keywords: `${project.title} ${project.category} ${project.description}`,
      icon: <FolderGit2 className="h-4 w-4 text-cyan-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,project.link + "/"));
        });
        setIsOpen(false);
      },
    })),

    // Blog Posts
    ...resumeData.blog.map((post) => ({
      id: `blog-${post.slug}`,
      title: post.title,
      category: "Blog" as const,
      keywords: `${post.title} ${post.summary} ${post.date}`,
      icon: <FileText className="h-4 w-4 text-purple-500" />,
      action: () => {
        startTransition(() => {
          router.push(localePath(locale,post.link + "/"));
        });
        setIsOpen(false);
      },
    })),

    // Take readers to the selected publication. Copying is explicit on its card.
    ...resumeData.publications.map((pub) => ({
      id: `pub-${pub.id}`,
      title: `${pub.title} (${pub.year})`,
      category: "Research" as const,
      keywords: `BibTeX ${pub.title} ${pub.authors} ${pub.venue} ${pub.year}`,
      icon: <BookOpen className="h-4 w-4 text-emerald-500" />,
      action: () => {
        setIsOpen(false);
        window.location.assign(localePath(locale, "/academic/#publication-" + pub.id));
      },
    })),
  ];

  // Filter items based on user query
  const filteredItems = items.filter((item) => {
    if (!query.trim()) return true;
    const cleanQuery = query.toLowerCase().trim();
    const matchTitle = [item.title,t(locale,item.title)].some(title=>title.toLowerCase().includes(cleanQuery));
    const matchCategory = [item.category,t(locale,item.category)].some(title=>title.toLowerCase().includes(cleanQuery));
    const matchKeywords = item.keywords?.toLowerCase().includes(cleanQuery);
    return matchTitle || matchCategory || matchKeywords;
  });

  // Keep the text field focused while navigating a single list of results.
  const clearSearch = () => {
    setQuery("");
    setSelectedIndex(0);
    setCopyFailed(false);
    setCopied(false);
    if (listRef.current) listRef.current.scrollTop = 0;
  };

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      if (!isOpen && document.querySelector("dialog[open], [data-slot=dialog-content]")) return;
      event.preventDefault();
      if (event.repeat) return;
      if (!isOpen) {
        previousActiveElement.current = document.activeElement as HTMLElement;
        clearSearch();
      }
      setIsOpen(!isOpen);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) listRef.current?.querySelectorAll('[role="option"]')[selectedIndex]?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, isOpen, query]);

  const selected = filteredItems[selectedIndex];
  return <>
    <button type="button" aria-haspopup="dialog" aria-expanded={isOpen}
      onClick={event => {
        previousActiveElement.current = event.currentTarget;
        clearSearch();
        setIsOpen(true);
      }}
      aria-label={t(locale,"Open Command Menu (Press Ctrl+K)")}
      title={t(locale,"Open Command Menu (Press Ctrl+K)")} className="command-toggle">
      <Search size={19} aria-hidden="true" />
    </button>

    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="command-panel" initialFocus={inputRef} finalFocus={previousActiveElement}
        closeLabel={t(locale,"Close")} aria-describedby={undefined}>
        <DialogTitle className="command-heading">{t(locale,"Search the atlas")}</DialogTitle>
        <div className="command-field">
          <Search size={19} aria-hidden="true" />
          <input aria-label={t(locale,"Search site commands and pages")} ref={inputRef}
            role="combobox" aria-autocomplete="list" aria-expanded={!!selected} aria-controls="command-options"
            aria-activedescendant={selected ? "command-" + selected.id : undefined}
            type="text" value={query} autoComplete="off"
            onKeyDown={event => {
              if (event.nativeEvent.isComposing || !selected) return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const step = event.key === "ArrowDown" ? 1 : -1;
                setSelectedIndex((selectedIndex + step + filteredItems.length) % filteredItems.length);
              } else if (event.key === "Enter") {
                event.preventDefault();
                selected.action();
              }
            }}
            onChange={event => { setQuery(event.target.value); setSelectedIndex(0); setCopyFailed(false); }}
            placeholder={locale === "en" ? "Find a page or project" : "搜尋頁面、專案或隨筆"} />
          {query && <button type="button" aria-label={t(locale,"Clear search")}
            onClick={() => { clearSearch(); inputRef.current?.focus(); }}>
            <X size={16} aria-hidden="true" />
          </button>}
        </div>
        <div ref={listRef} className="command-results" role="listbox" id="command-options"
          aria-label={t(locale,"Search the atlas")} hidden={!selected}>
          {filteredItems.map((item, idx) => <Fragment key={item.id}>
            {filteredItems[idx - 1]?.category !== item.category &&
              <div className="command-group" aria-hidden="true">{t(locale,item.category)}</div>}
            <button type="button" id={"command-" + item.id} role="option" tabIndex={-1}
              aria-selected={idx === selectedIndex} aria-label={t(locale,item.category) + " · " + t(locale,item.title)}
              onClick={() => { inputRef.current?.focus(); item.action(); }}
              onMouseDown={event => event.preventDefault()} onMouseMove={() => setSelectedIndex(idx)}>
              {item.icon}<span>{t(locale,item.title)}</span>
              <CornerDownLeft size={16} aria-hidden="true" />
            </button>
          </Fragment>)}
        </div>
        {!selected && <div className="command-empty" role="status">
          <p>{t(locale,'No matching commands or pages found for "')}{query}{t(locale,'".')}</p>
          <button type="button" onClick={() => { clearSearch(); inputRef.current?.focus(); }}>{t(locale,"Browse all results")}</button>
        </div>}
        <div className="command-foot">
          <span>{t(locale,"↑↓ Navigate")}</span><span>{t(locale,"↵ Select")}</span><span>{t(locale,"ESC Close")}</span>
          <span role="status">
            {copied && t(locale,"Copied to clipboard!")}
            {copyFailed && <>{t(locale,"Copy failed. Select the email address below.")} <strong>{resumeData.email}</strong></>}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
