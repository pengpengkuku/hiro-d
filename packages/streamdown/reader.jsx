import React, { useEffect, useLayoutEffect, useState, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { BookMarkdown, slug } from "./BookMarkdown.jsx";

const pages = BOOK_DATA;
const themes = ["Auto", "Light", "Rust", "Coal", "Navy", "Ayu"];
const icons = {
  menu: "M1 3h14v2H1zm0 5h14v2H1zm0 5h14v2H1z",
  brush: "M14 1q2-1 1 2l-6 8-4-4zM4 8q4 0 4 4c-1 4-6 3-8 1 4 0 1-3 4-5",
  search:
    "M6 1a5.5 5.5 0 1 0 3.1 10L14 16l1.6-1.6L11 9.8A5.5 5.5 0 0 0 6 1m0 2a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7",
  print: "M3 0h10v4H3zm-1 5h12q2 0 2 2v5h-3v4H3v-4H0V7q0-2 2-2M4 9v5h8V9zM13 6v1h1V6z",
  next: "M3 2l6 6-6 6 2 2 8-8-8-8z",
  prev: "M13 2L7 8l6 6-2 2-8-8 8-8z",
};
function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path fillRule="evenodd" d={icons[name]} />
    </svg>
  );
}
function read(key) {
  try {
    return localStorage.getItem("hiro.reader." + key);
  } catch {
    return null;
  }
}
function save(key, v) {
  try {
    localStorage.setItem("hiro.reader." + key, v);
  } catch {
    /* Storage can be unavailable on file URLs. */
  }
}
const wide = matchMedia("(min-width:1080px)");
const dark = matchMedia("(prefers-color-scheme:dark)");
function route() {
  const [id, anchor] = location.hash.slice(1).split("/");
  let title = "";
  try {
    title = decodeURIComponent(anchor || "");
  } catch {
    title = "";
  }
  return {
    index: Math.max(
      0,
      pages.findIndex((p) => p.id === (id || "design")),
    ),
    anchor: title,
  };
}
function go(index) {
  if (pages[index]) location.hash = pages[index].id;
}
function searchBook(query) {
  const needle = query.trim().toLocaleLowerCase();
  if (!needle) return [];
  const result = [];
  for (const page of pages) {
    let anchor = "",
      heading = "";
    for (const line of page.body.split("\n")) {
      if (/^#{1,6} /.test(line)) {
        heading = line.replace(/^#+ /, "");
        anchor = slug(heading);
      }
      const plain = line
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*>#`|]/g, "")
        .trim();
      const at = plain.toLocaleLowerCase().indexOf(needle);
      if (at < 0) continue;
      result.push({
        href: "#" + page.id + (anchor ? "/" + anchor : ""),
        title: [page.title, heading].filter((v, i, a) => v && a.indexOf(v) === i).join(" › "),
        before: plain.slice(Math.max(0, at - 30), at),
        hit: plain.slice(at, at + needle.length),
        after: plain.slice(at + needle.length, at + needle.length + 56),
      });
    }
  }
  return result;
}

function App() {
  const [{ index, anchor }, setRoute] = useState(route);
  const page = pages[index];
  const [open, setOpen] = useState(() => wide.matches && read("sidebar") !== "closed");
  const [theme, setTheme] = useState(() => themes.find((t) => t === read("theme")) || "Auto");
  const [density, setDensity] = useState("immersive");
  function changeDensity(mode) {
    if (density === mode) return;
    const blocks = main.current.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,pre,table");
    const target = [...blocks].find(el => el.getBoundingClientRect().bottom > 50);
    const top = target?.getBoundingClientRect().top;
    flushSync(() => setDensity(mode));
    if (target) window.scrollBy(0, target.getBoundingClientRect().top - top);
  }
  const [palette, setPalette] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, select] = useState(0);
  const [fold, setFold] = useState([]);
  const [outline, setOutline] = useState([]);
  const [printing, setPrinting] = useState(false);
  const [cursor, seek] = useState(() => (location.search === "?play" ? 0 : null));
  const [paused, pause] = useState(false);
  const [fast, speed] = useState(false);
  const main = useRef(),
    help = useRef(),
    sidebar = useRef(),
    input = useRef(),
    paletteEl = useRef(),
    brush = useRef(),
    chapterLink = useRef(),
    menu = useRef();
  const pendingOffset = useRef(null);
  const savedPrintPosition = useRef(null);
  const hits = useMemo(() => searchBook(query), [query]);
  const playing = cursor !== null;
  const text = playing ? page.body.slice(0, cursor).replace(/[\uD800-\uDBFF]$/, "") : page.body;
  function toggle(show) {
    setOpen(show);
    if (wide.matches) save("sidebar", show ? "open" : "closed");
  }
  function dismiss() {
    setSearch(false);
    setPalette(false);
    setQuery("");
    select(0);
  }
  function start() {
    dismiss();
    pause(false);
    seek(0);
    window.scrollTo(0, 0);
  }
  function showSearch() {
    setSearch(true);
    setPalette(false);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      input.current?.focus();
      input.current?.select();
    });
  }
  function follow(href) {
    dismiss();
    seek(null);
    if (!wide.matches) toggle(false);
    if (href === location.hash) {
      const section = document.getElementById(anchor);
      if (section) section.scrollIntoView();
      else window.scrollTo(0, 0);
      pendingOffset.current = null;
    } else location.hash = href;
  }
  useEffect(() => {
    if (!playing || paused) return;
    const timer = setInterval(
      () =>
        seek((old) =>
          old === null || old + (fast ? 32 : 3) >= page.body.length ? null : old + (fast ? 32 : 3),
        ),
      36,
    );
    return () => clearInterval(timer);
  }, [playing, paused, fast, page]);
  useLayoutEffect(() => {
    const apply = () =>
      (document.documentElement.dataset.theme = (
        theme === "Auto" ? (dark.matches ? "Navy" : "Light") : theme
      ).toLowerCase());
    apply();
    dark.addEventListener("change", apply);
    return () => dark.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    const changed = () => {
      setRoute(route());
      dismiss();
      seek(null);
      setFold([]);
    };
    const resize = () => setOpen(wide.matches && read("sidebar") !== "closed");
    const outside = (e) => {
      if (!paletteEl.current?.contains(e.target) && !brush.current?.contains(e.target))
        setPalette(false);
    };
    const before = () => {
      savedPrintPosition.current = scrollY;
      flushSync(() => setPrinting(true));
    };
    const after = () => setPrinting(false);
    const events = [
      [window, "hashchange", changed],
      [wide, "change", resize],
      [document, "pointerdown", outside],
      [window, "beforeprint", before],
      [window, "afterprint", after],
    ];
    for (const [el, name, fn] of events) el.addEventListener(name, fn);
    return () => events.forEach(([el, name, fn]) => el.removeEventListener(name, fn));
  }, []);
  useLayoutEffect(() => {
    if (printing) return;
    if (savedPrintPosition.current !== null) {
      window.scrollTo(0, savedPrintPosition.current);
      savedPrintPosition.current = null;
    }
    document.title = page.title + " - HIRO D 设计指南";
    const sections = Array.from(main.current.querySelectorAll("h2,h3,h4,h5,h6")).map((el) => ({
      id: el.id,
      title: el.textContent,
      level: Number(el.tagName[1]),
    }));
    setOutline((prev) => (JSON.stringify(prev) === JSON.stringify(sections) ? prev : sections));
  }, [page, text, printing]);
  useLayoutEffect(() => {
    if (printing) return;
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (chapterLink.current && sidebar.current) {
      const link = chapterLink.current,
        offset = pendingOffset.current;
      pendingOffset.current = null;
      if (offset !== null) sidebar.current.scrollTop += link.getBoundingClientRect().top - offset;
      else if (
        link.getBoundingClientRect().bottom > innerHeight ||
        link.getBoundingClientRect().top < 0
      )
        sidebar.current.scrollTop += link.getBoundingClientRect().top - innerHeight / 2;
    }
  }, [page, anchor]);
  useEffect(() => {
    let y = scrollY,
      threshold = 150;
    const sync = () => {
      const dy = scrollY - y;
      y = scrollY;
      const remaining = document.documentElement.scrollHeight - innerHeight - y;
      threshold = dy < 0 ? Math.min(300, threshold - dy) : Math.max(150, threshold - dy);
      const cut = Math.max(
        Math.min(Math.max(150, y), threshold),
        innerHeight - Math.max(0, remaining),
      );
      const anchored = outline.find((s) => s.id === anchor);
      const atTarget =
        anchored &&
        Math.abs((document.getElementById(anchor)?.getBoundingClientRect().top ?? -1) - 56) <= 1;
      const section = atTarget
        ? anchored
        : outline.findLast(
            (s) => document.getElementById(s.id)?.getBoundingClientRect().top <= cut,
          ) || outline[0];
      for (const link of sidebar.current?.querySelectorAll("[data-section]") || []) {
        if (link.dataset.section === section?.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
      menu.current?.classList.toggle("away", dy > 0 && y > 50);
      document.body.classList.toggle("moved", y > 0);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [outline, open, fold, anchor]);
  useEffect(() => {
    if (search && hits.length)
      document.querySelector(".search li.focus")?.scrollIntoView({ block: "nearest" });
  }, [search, hits, selected]);
  useEffect(() => {
    function keys(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || help.current.open) return;
      if (e.key === "Escape") {
        if (palette) brush.current?.focus();
        else if (!search && !wide.matches) toggle(false);
        dismiss();
        return;
      }
      if (palette) {
        if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          const list = [...paletteEl.current.children],
            at = list.indexOf(document.activeElement);
          list[
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? list.length - 1
                : (at + (e.key === "ArrowUp" ? -1 : 1) + list.length) % list.length
          ].focus();
        }
        return;
      }
      if (search && e.target === input.current) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          select(
            (n) =>
              (n + (e.key === "ArrowDown" ? 1 : -1) + Math.max(1, hits.length)) %
              Math.max(1, hits.length),
          );
        }
        if (e.key === "Enter" && hits[selected]) follow(hits[selected].href);
        return;
      }
      if (e.target.matches('input,textarea,select,[role="separator"]')) return;
      if (e.key === "/" || e.key === "s") {
        e.preventDefault();
        showSearch();
      }
      if (e.key === "?") help.current.showModal();
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "r") start();
      if (e.key === "p" && playing) pause(!paused);
      if (e.key === "f") speed(!fast);
      if (e.key === "End" && playing) seek(null);
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  useEffect(() => {
    let origin;
    function touch(e) {
      origin = { x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() };
    }
    function move(e) {
      if (!origin) return;
      const t = e.touches[0],
        dx = t.clientX - origin.x;
      if (
        Date.now() - origin.time < 250 &&
        Math.abs(dx) >= 150 &&
        Math.abs(dx) > Math.abs(t.clientY - origin.y)
      ) {
        if (dx > 0 && origin.x < Math.min(innerWidth * 0.25, 300)) toggle(true);
        if (dx < 0 && t.clientX < 300) toggle(false);
        origin = null;
      }
    }
    document.addEventListener("touchstart", touch, { passive: true });
    document.addEventListener("touchmove", move, { passive: true });
    return () => {
      document.removeEventListener("touchstart", touch);
      document.removeEventListener("touchmove", move);
    };
  }, []);
  function resize(x) {
    if (x < 20) {
      toggle(false);
      return;
    }
    document.documentElement.style.setProperty("--width", Math.min(x, innerWidth - 100) + "px");
  }
  const nav = (() => {
    let skip = 8;
    return outline.map((h, i) => {
      if (h.level > skip) return null;
      const folded = fold.includes(h.id);
      skip = folded ? h.level : 8;
      return (
        <div key={h.id} style={{ paddingLeft: 20 * (h.level - 2) }}>
          <a
            href={"#" + page.id + "/" + h.id}
            data-section={h.id}
            onClick={(e) => {
              e.preventDefault();
              follow(e.currentTarget.hash);
            }}
          >
            {h.title}
          </a>
          {h.level >= 3 && outline[i + 1]?.level > h.level && (
            <button
              aria-label={"折叠 " + h.title}
              aria-expanded={!folded}
              onClick={() => setFold(folded ? fold.filter((x) => x !== h.id) : [...fold, h.id])}
            >
              {folded ? "❱" : "⌄"}
            </button>
          )}
        </div>
      );
    });
  })();
  return (
    <div className={open ? "open" : "closed"}>
      {open && (
        <nav className="sidebar" aria-label="目录">
          <div className="sidebar-scrollbox" ref={sidebar}>
            <div className="toc">
              {pages.map((item, i) => (
                <section
                  key={item.id}
                  className={
                    item.no.includes(".")
                      ? "child"
                      : i === 1 || item.id === "awake"
                        ? "separate"
                        : ""
                  }
                >
                  <a
                    href={"#" + item.id}
                    ref={index === i ? chapterLink : null}
                    className={i === index ? "active" : ""}
                    aria-current={index === i ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      pendingOffset.current = e.currentTarget.getBoundingClientRect().top;
                      follow(e.currentTarget.hash);
                    }}
                  >
                    {item.no && <strong>{item.no}. </strong>}
                    {item.title}
                  </a>
                  {i === index && <div className="outline">{nav}</div>}
                </section>
              ))}
            </div>
          </div>
          <button
            className="handle"
            aria-label="调整目录宽度"
            title="拖动调整目录，双击恢复"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={(e) => {
              if (e.buttons && e.currentTarget.hasPointerCapture(e.pointerId)) resize(e.clientX);
            }}
            onDoubleClick={() => document.documentElement.style.removeProperty("--width")}
            onKeyDown={(e) => {
              if (e.key.startsWith("Arrow")) {
                e.stopPropagation();
                e.preventDefault();
                resize(
                  e.currentTarget.getBoundingClientRect().x + (e.key === "ArrowLeft" ? -16 : 16),
                );
              }
            }}
          />
        </nav>
      )}
      <div
        className="sheet"
        onClick={(e) => {
          if (open && innerWidth < 620 && !e.target.closest("button,a")) toggle(false);
        }}
      >
        <header className="menu-bar" ref={menu}>
          <div className="tools">
            <button
              title="目录"
              aria-label="目录"
              aria-expanded={open}
              onClick={() => toggle(!open)}
            >
              <Icon name="menu" />
            </button>
            <button
              title="切换主题"
              aria-label="切换主题"
              ref={brush}
              aria-haspopup="menu"
              aria-expanded={palette}
              onClick={() => {
                setPalette(!palette);
                if (!palette)
                  requestAnimationFrame(() =>
                    paletteEl.current?.querySelector("[aria-checked=true]")?.focus(),
                  );
              }}
            >
              <Icon name="brush" />
            </button>
            <button
              title="搜索 (/)"
              aria-label="搜索"
              aria-expanded={search}
              onClick={() => (search ? dismiss() : showSearch())}
            >
              <Icon name="search" />
            </button>
          </div>
          {palette && (
            <div
              role="menu"
              aria-label="主题"
              ref={paletteEl}
              className="themes"
              onBlur={(e) => {
                if (
                  e.relatedTarget &&
                  !e.currentTarget.contains(e.relatedTarget) &&
                  e.relatedTarget !== brush.current
                )
                  setPalette(false);
              }}
            >
              {themes.map((t) => (
                <button
                  role="menuitemradio"
                  aria-checked={theme === t}
                  key={t}
                  onClick={() => {
                    save("theme", t);
                    setTheme(t);
                    setPalette(false);
                    brush.current.focus();
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          <button
            className="menu-title"
            title="回到顶部"
            aria-label="HIRO D 设计指南 · 回到顶部"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            HIRO D 设计指南
          </button>
          <div className="hd-density" role="group" aria-label="阅读密度">
            <button aria-pressed={density === "compact"} onClick={() => changeDensity("compact")}>
              紧凑
            </button>
            <button aria-pressed={density === "immersive"} onClick={() => changeDensity("immersive")}>
              沉浸
            </button>
          </div>
          <button
            className="print"
            title="打印全书"
            aria-label="打印全书"
            onClick={() => window.print()}
          >
            <Icon name="print" />
          </button>
        </header>
        {search && (
          <section className="search" aria-label="搜索全书">
            <input
              type="search"
              placeholder="搜索全书…"
              aria-label="搜索全书"
              ref={input}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                select(0);
              }}
            />
            {query.trim() && (
              <>
                <p role="status">
                  {hits.length ? "找到 " + hits.length + " 处匹配" : "没有匹配的内容"}
                </p>
                <ol>
                  {hits.map((hit, i) => (
                    <li key={i} className={i === selected ? "focus" : ""}>
                      <a
                        href={hit.href}
                        onClick={(e) => {
                          e.preventDefault();
                          follow(hit.href);
                        }}
                      >
                        {hit.title}
                      </a>
                      <small>
                        {hit.before}
                        <mark>{hit.hit}</mark>
                        {hit.after}
                      </small>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>
        )}
        <main ref={main} className="hd-precision" data-density={density}>
          {printing ? (
            pages.map((item) => (
              <BookMarkdown key={item.id} pageId={item.id} text={item.body} print />
            ))
          ) : (
            <BookMarkdown pageId={page.id} text={text} streaming={playing} />
          )}
        </main>
        {playing && (
          <div className="demo">
            <button onClick={start}>从头回放</button>
            <button onClick={() => pause(!paused)}>{paused ? "继续" : "暂停"}</button>
            <button onClick={() => seek(null)}>显示全文</button>
            <button onClick={() => speed(!fast)}>{fast ? "快速" : "常速"}</button>
            <button onClick={() => help.current.showModal()}>快捷键</button>
          </div>
        )}
        <nav className="flip" aria-label="翻页">
          {index > 0 && (
            <a href={"#" + pages[index - 1].id} className="prev" aria-label="上一章">
              <Icon name="prev" />
            </a>
          )}
          {index < pages.length - 1 && (
            <a href={"#" + pages[index + 1].id} className="next" aria-label="下一章">
              <Icon name="next" />
            </a>
          )}
        </nav>
      </div>
      <dialog ref={help} aria-label="快捷键">
        <button onClick={() => help.current.close()}>关闭</button>
        <h2>快捷键</h2>
        <p>
          <kbd>←</kbd> <kbd>→</kbd> 切换章节
        </p>
        <p>
          <kbd>S</kbd> 或 <kbd>/</kbd> 搜索全书
        </p>
        <p>
          <kbd>R</kbd> 回放本章串流　<kbd>P</kbd> 暂停或继续
        </p>
        <p>
          <kbd>F</kbd> 切换速度　<kbd>End</kbd> 显示全文
        </p>
        <p>
          <kbd>?</kbd> 快捷键　<kbd>Esc</kbd> 关闭
        </p>
      </dialog>
    </div>
  );
}
createRoot(document.querySelector("#root")).render(<App />);
