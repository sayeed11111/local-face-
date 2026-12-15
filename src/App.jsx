import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, INTRO, POSTS, SORTS, readMinutes } from "./data.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import PostModal from "./components/PostModal.jsx";
import { BlogCard, Dropdown, SkeletonCard } from "./components/Blog.jsx";
import { SearchIcon } from "./components/Icons.jsx";
import { useReveal } from "./useReveal.js";

const PAGE = 6; // Figma'da 6 ta karta, qolgani "Load More" bilan
const collage = `${import.meta.env.BASE_URL}images/collage.jpg`;
const TITLE = "Our Blog Collection";

export default function App() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [sort, setSort] = useState("default");
  const [visible, setVisible] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(null); // { post, from }
  const progressRef = useRef(null);
  const searchRef = useRef(null);
  const collageRef = useRef(null);
  const loadTimer = useRef(null);

  useReveal();

  /* sahifa scroll progressi */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* modal ochiq bo'lsa sahifa qotadi */
  useEffect(() => {
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = active ? "hidden" : "";
    document.body.style.paddingRight = active ? `${sbw}px` : "";
  }, [active]);

  useEffect(() => () => clearTimeout(loadTimer.current), []);

  const catOptions = useMemo(
    () =>
      CATEGORIES.map((c, i) => ({
        id: c,
        label: c,
        count: i === 0 ? POSTS.length : POSTS.filter((p) => p.category === c).length,
      })),
    []
  );

  /* "Default" — Figma'dagi ketma-ketlik */
  const sortOptions = useMemo(() => [{ id: "default", label: "Default" }, ...SORTS], []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const l = POSTS.filter(
      (p) =>
        (cat === CATEGORIES[0] || p.category === cat) &&
        (!q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q))
    );
    const by = {
      default: (a, b) => a.id - b.id,
      new: (a, b) => b.date.localeCompare(a.date),
      old: (a, b) => a.date.localeCompare(b.date),
      az: (a, b) => a.title.localeCompare(b.title),
      short: (a, b) => readMinutes(a) - readMinutes(b),
    };
    return [...l].sort(by[sort]);
  }, [query, cat, sort]);

  useEffect(() => {
    setVisible(PAGE);
    setLoading(false);
    clearTimeout(loadTimer.current);
  }, [query, cat, sort]);

  const shown = list.slice(0, visible);
  const hasMore = visible < list.length;

  const loadMore = () => {
    setLoading(true);
    loadTimer.current = setTimeout(() => {
      setVisible((v) => v + 3);
      setLoading(false);
    }, 700);
  };

  const openPost = useCallback((post, el) => {
    setActive({ post, from: el ? el.getBoundingClientRect() : null });
  }, []);
  const closePost = useCallback(() => setActive(null), []);
  const goPost = useCallback((post) => setActive({ post, from: null }), []);

  const focusSearch = () => {
    const el = searchRef.current;
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    setTimeout(() => el.focus({ preventScroll: true }), 450);
  };

  const onCollageMove = (e) => {
    const el = collageRef.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <>
      <div className="progress" ref={progressRef} />
      <Header onSearch={focusSearch} />

      <main id="top">
        <div className="container">
          <nav className="crumbs page-crumbs" aria-label="Breadcrumb">
            <a href="#top">Home</a>
            <span>/</span>
            <b>Blog</b>
          </nav>

          {/* ---------- Figma: Frame 483 ---------- */}
          <section className="intro">
            <h1 className="page-title" aria-label={TITLE}>
              {TITLE.split(" ").map((w, wi) => (
                <span className="w" key={wi} aria-hidden="true">
                  {[...w].map((ch, ci) => (
                    <span className="ch" key={ci} style={{ animationDelay: `${0.1 + (wi * 5 + ci) * 0.03}s` }}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <div className="intro-row" id="about">
              <div className="intro-text reveal">
                <h2>Discover the Art of Perfumery</h2>
                <div className="intro-ps">
                  {INTRO.map((t) => (
                    <p key={t.slice(0, 20)}>{t}</p>
                  ))}
                </div>
              </div>
              <div
                className="collage reveal"
                style={{ "--d": "0.12s" }}
                ref={collageRef}
                onMouseMove={onCollageMove}
                onMouseLeave={() => {
                  collageRef.current.style.setProperty("--mx", 0);
                  collageRef.current.style.setProperty("--my", 0);
                }}
              >
                <img src={collage} alt="Perfume collage" width="665" height="492" />
              </div>
            </div>
          </section>

          {/* ---------- Figma: Frame 486 (qidiruv + filtrlar) ---------- */}
          <div className="toolbar reveal" id="posts">
            <label className="search">
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search here"
                aria-label="Search here"
              />
              {query && (
                <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear">
                  ×
                </button>
              )}
              <SearchIcon className="search-ic" />
            </label>
            <Dropdown label="Filter by Category" value={cat} options={catOptions} onChange={setCat} />
            <Dropdown label="Sort by" value={sort} options={sortOptions} onChange={setSort} align="right" />
          </div>

          <p className="result-line" aria-live="polite">
            {(query || cat !== CATEGORIES[0]) &&
              (list.length ? `${list.length} article${list.length > 1 ? "s" : ""} found` : "")}
          </p>

          {/* ---------- Figma: Frame 488 (kartalar) ---------- */}
          {list.length === 0 ? (
            <div className="empty">
              <b>No articles found</b>
              <p>Try a different keyword or clear the filters.</p>
              <button
                type="button"
                className="read-more"
                onClick={() => {
                  setQuery("");
                  setCat(CATEGORIES[0]);
                }}
              >
                <span>Clear filters</span>
              </button>
            </div>
          ) : (
            <div className="grid">
              {shown.map((p, i) => (
                <BlogCard key={p.id} post={p} q={query} onOpen={openPost} delay={(i % 3) * 0.1} />
              ))}
              {loading && [0, 1, 2].map((i) => <SkeletonCard key={`sk${i}`} delay={i * 0.08} />)}
            </div>
          )}

          <div className="more">
            {hasMore ? (
              <button type="button" className="load-more" onClick={loadMore} disabled={loading}>
                {loading ? <span className="spinner" aria-label="Loading" /> : "Load More"}
              </button>
            ) : (
              list.length > PAGE && <p className="all-shown">You've reached the end ✦</p>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {active && (
        <PostModal post={active.post} from={active.from} list={list} onClose={closePost} onGo={goPost} />
      )}
    </>
  );
}
