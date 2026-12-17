import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CATEGORIES, POSTS, SORTS, readMinutes } from "./posts.js";
import PostModal from "./PostModal.jsx";
import { JOURNAL_CARDS } from "./journal/cards.js";
import { BlogCard, Dropdown, SkeletonCard } from "./BlogParts.jsx";
import { SearchIcon } from "./Icons.jsx";
import { useReveal } from "./useReveal.js";
import { useBlogText } from "./texts.js";
import "./blog.css";

const ALL = [...POSTS, ...JOURNAL_CARDS];
const PAGE = 6; // Figma'da 6 ta karta, qolgani "Load More" bilan
const collage = `${import.meta.env.BASE_URL}images/collage.jpg`;

export default function BlogPage() {
  const text = useBlogText();
  const [params] = useSearchParams(); // /blog?post=2 opens that article (the Home page links here)
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [sort, setSort] = useState("default");
  const [visible, setVisible] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(() => {
    const post = POSTS.find((p) => String(p.id) === params.get("post"));
    return post ? { post, from: null } : null;
  }); // { post, from }
  const progressRef = useRef(null);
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
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [active]);

  useEffect(() => () => clearTimeout(loadTimer.current), []);

  const catOptions = useMemo(
    () =>
      CATEGORIES.map((c, i) => ({
        id: c,
        label: text.categories[i],
        count: i === 0 ? ALL.length : ALL.filter((p) => p.category === c).length,
      })),
    [text]
  );

  /* "Default" — Figma'dagi ketma-ketlik */
  const sortOptions = useMemo(
    () => [{ id: "default", label: text.sorts.default }, ...SORTS.map((s) => ({ id: s.id, label: text.sorts[s.id] }))],
    [text]
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const l = ALL.filter(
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

  // journal articles have their own page, the others open on top of the list
  const openPost = useCallback((post, el) => {
    if (post.to) navigate(post.to);
    else setActive({ post, from: el ? el.getBoundingClientRect() : null });
  }, [navigate]);
  const closePost = useCallback(() => setActive(null), []);
  const goPost = useCallback((post) => setActive({ post, from: null }), []);

  const onCollageMove = (e) => {
    const el = collageRef.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <div className="blog-root">
      <div className="progress" ref={progressRef} />

      <main id="top">
        <div className="container">
          <nav className="crumbs page-crumbs" aria-label="Breadcrumb">
            <Link to="/">{text.home}</Link>
            <span>/</span>
            <b>{text.blog}</b>
          </nav>

          {/* ---------- Figma: Frame 483 ---------- */}
          <section className="intro">
            <h1 className="blog-title" aria-label={text.title} key={text.title}>
              {text.title.split(" ").map((w, wi) => (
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
                <h2>{text.introTitle}</h2>
                <div className="intro-ps">
                  {text.intro.map((t) => (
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
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={text.search}
                aria-label={text.search}
              />
              {query && (
                <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label={text.clear}>
                  ×
                </button>
              )}
              <SearchIcon className="search-ic" />
            </label>
            <Dropdown label={text.filter} value={cat} options={catOptions} onChange={setCat} />
            <Dropdown label={text.sortBy} value={sort} options={sortOptions} onChange={setSort} align="right" />
          </div>

          <p className="result-line" aria-live="polite">
            {(query || cat !== CATEGORIES[0]) &&
              (list.length ? text.found.replace("{n}", list.length) : "")}
          </p>

          {/* ---------- Figma: Frame 488 (kartalar) ---------- */}
          {list.length === 0 ? (
            <div className="empty">
              <b>{text.emptyTitle}</b>
              <p>{text.emptyText}</p>
              <button
                type="button"
                className="read-more"
                onClick={() => {
                  setQuery("");
                  setCat(CATEGORIES[0]);
                }}
              >
                <span>{text.clearFilters}</span>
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
                {loading ? <span className="spinner" aria-label={text.loading} /> : text.loadMore}
              </button>
            ) : (
              list.length > PAGE && <p className="all-shown">{text.end}</p>
            )}
          </div>
        </div>
      </main>

      {active && (
        <PostModal post={active.post} from={active.from} list={list.filter((p) => !p.to)} onClose={closePost} onGo={goPost} />
      )}
    </div>
  );
}
