/**
 * Keeps people where they were.
 *   data-back  goes back to the page before, at the same spot. If there is
 *              none (they opened the page from Google), it opens the home page.
 *   data-keep  language switch: opens the other language at the same spot.
 * Every other visit opens at the top, also when the browser reopens an old tab
 * or Google links to a sentence in the middle (see OPEN_AT_TOP).
 * The spot is saved as "this block, this far into it", because the same block
 * has another height in the other language.
 */
const PLACE = "pd-place:";
const RETURN = "pd-return";

/** "/es/terms" and "/terms" are the same page. */
const pageName = (path: string) => path.replace(/^\/es(?=\/|$)/, "").replace(/^\/|\/$/g, "") || "home";

/**
 * Runs before anything is drawn (Shell.tsx). Browsers scroll a reopened or
 * reloaded page to its old spot. This stops that, except for the back arrow.
 */
export const OPEN_AT_TOP = `(function(){var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="back_forward")return;window.__pdFresh=1;history.scrollRestoration="manual";["touchstart","wheel","keydown","mousedown"].forEach(function(e){addEventListener(e,function(){window.__pdFresh=0},{once:true,passive:true})})})()`;

const read = (key: string) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null; // Storage is blocked. Links still work, they just open at the top.
  }
};
const write = (key: string, value: string | null) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    // Same as above.
  }
};

const blocks = () => Array.from(document.querySelector("#main")?.children ?? []) as HTMLElement[];
const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

function save(page: string) {
  const y = window.scrollY;
  const all = blocks();
  const i = all.findLastIndex((el) => topOf(el) <= y);
  const el = all[i];
  write(PLACE + page, el ? `${i}:${((y - topOf(el)) / el.offsetHeight).toFixed(4)}` : null);
}

function goTo(place: string) {
  const [i, part] = place.split(":").map(Number);
  const el = blocks()[i];
  if (!el || !Number.isFinite(part)) return;
  window.scrollTo({ top: topOf(el) + part * el.offsetHeight, behavior: "instant" });
}

export function startPlace(nameOf = pageName) {
  const page = nameOf(location.pathname);
  const off = new AbortController();
  const { signal } = off;

  const place = read(PLACE + page);
  const returning = read(RETURN) === page && place;
  const fresh = () => (window as { __pdFresh?: number }).__pdFresh === 1 && !signal.aborted;
  const reloaded = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload";
  // The "#join" in an address would bring them back to the middle next time.
  const clean = () => {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  };
  // A link to a section ("/#business") opens there. Everything else opens at the top.
  const start = () => {
    if (!fresh() || returning) return;
    const section = !reloaded && location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  };
  const settle = () => {
    start();
    clean();
    // Back to normal, so the back arrow can return to this spot later.
    history.scrollRestoration = "auto";
  };
  start();
  if (document.readyState === "complete") setTimeout(settle, 60);
  else window.addEventListener("load", () => setTimeout(settle, 60), { signal });

  if (returning) {
    goTo(place);
    // Fonts can change the heights a little. Adjust, unless they already scrolled.
    const y = window.scrollY;
    document.fonts.ready.then(() => {
      if (!signal.aborted && Math.abs(window.scrollY - y) < 2) goTo(place);
    });
  }
  write(RETURN, null);

  // Moving inside this page adds steps, so "one step back" would stay here.
  let moved = false;
  window.addEventListener("hashchange", () => {
    moved = true;
    // Wait for the smooth scroll to end.
    setTimeout(clean, 1500);
  }, { signal });
  window.addEventListener("pagehide", () => {
    clean();
    save(page);
  }, { signal });

  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.<HTMLAnchorElement>("a[data-back], a[data-keep]");
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.hasAttribute("data-keep")) {
      save(page);
      write(RETURN, page);
      return;
    }
    write(RETURN, "home");
    let before = "";
    try {
      const from = new URL(document.referrer);
      if (from.origin === location.origin) before = nameOf(from.pathname);
    } catch {
      // They came from outside, or typed the address.
    }
    if (before && before !== page && !moved && history.length > 1) {
      e.preventDefault();
      // The browser goes back to the exact spot and keeps what they typed.
      const plan = setTimeout(() => location.assign(link.href), 800);
      window.addEventListener("pagehide", () => clearTimeout(plan), { signal, once: true });
      history.back();
    }
  }, { signal });

  return () => off.abort();
}
