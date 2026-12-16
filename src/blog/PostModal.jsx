import { useEffect, useLayoutEffect, useRef } from "react";
import { fmtDate, readMinutes } from "./posts.js";
import { useBlogText } from "./texts.js";
import { ArrowIcon, CloseIcon, Socials } from "./Icons.jsx";

/*
  Rasm bosilganda chiqadigan to'liq ma'lumot — Figma'dagi "Blog page" maketi asosida.
  Ochilishda karta rasmi silliq kattalashib, maqola rasmiga aylanadi.
*/
export default function PostModal({ post, from, list, onClose, onGo }) {
  const text = useBlogText();
  const scrollRef = useRef(null);
  const heroRef = useRef(null);
  const closeRef = useRef(null);
  const hero = post.hero || post.image;

  const idx = list.findIndex((p) => p.id === post.id);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;

  /* klaviatura: Esc — yopish, ← → — oldingi/keyingi maqola */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && prev) onGo(prev);
      if (e.key === "ArrowRight" && next) onGo(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onGo, prev, next]);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  /* maqola almashganda tepaga qaytish */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [post.id]);

  /* karta rasmidan katta rasmga uchib o'tish (FLIP) */
  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!from || !heroEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const r1 = from;
    const r2 = heroEl.getBoundingClientRect();
    const ghost = document.createElement("img");
    ghost.src = post.image;
    ghost.className = "ghost-img";
    document.querySelector(".blog-root").appendChild(ghost);
    heroEl.style.opacity = "0";
    const anim = ghost.animate(
      [
        { left: `${r1.left}px`, top: `${r1.top}px`, width: `${r1.width}px`, height: `${r1.height}px`, borderRadius: "0px" },
        { left: `${r2.left}px`, top: `${r2.top}px`, width: `${r2.width}px`, height: `${r2.height}px`, borderRadius: "14px" },
      ],
      { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" }
    );
    const done = () => {
      heroEl.style.opacity = "";
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220 }).onfinish = () => ghost.remove();
    };
    anim.onfinish = done;
    return () => {
      anim.cancel();
      ghost.remove();
      heroEl.style.opacity = "";
    };
    // faqat birinchi ochilishda
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={post.title}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-scroll" ref={scrollRef}>
        <button type="button" className="modal-close" onClick={onClose} ref={closeRef} aria-label={text.close}>
          <CloseIcon />
        </button>

        <article className="post" key={post.id}>
          <nav className="crumbs post-in" style={{ "--d": "0.05s" }} aria-label="Breadcrumb">
            <button type="button" onClick={onClose}>{text.home}</button>
            <span>/</span>
            <button type="button" onClick={onClose}>{text.blog}</button>
            <span>/</span>
            <b>{post.title}</b>
          </nav>

          <header className="post-head">
            <time className="post-in" style={{ "--d": "0.1s" }} dateTime={post.date}>
              {fmtDate(post.date, text.locale)}
            </time>
            <span className="post-cat post-in" style={{ "--d": "0.14s" }}>
              {text.category(post.category)}
            </span>
            <h2 className="post-in" style={{ "--d": "0.18s" }}>
              {post.title}
            </h2>
            <p className="post-meta post-in" style={{ "--d": "0.22s" }}>
              {post.author} · {text.minutes.replace("{n}", readMinutes(post))}
            </p>
          </header>

          <div className="post-hero" ref={heroRef}>
            <img src={hero} alt={post.title} />
          </div>

          <div className="post-body">
            {post.body.map((b, i) =>
              b.img ? (
                <section key={i} className={`post-split ${b.side === "right" ? "img-right" : ""} post-in`} style={{ "--d": `${0.3 + i * 0.05}s` }}>
                  <figure>
                    <img src={b.img} alt="" loading="lazy" />
                  </figure>
                  <div>
                    {b.groups.map((g) => (
                      <div key={g.h} className="post-group">
                        <h3>{g.h}</h3>
                        {g.p.map((t, k) => (
                          <p key={k}>{t}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                </section>
              ) : (
                <section key={i} className="post-sec post-in" style={{ "--d": `${0.3 + i * 0.05}s` }}>
                  {b.h && <h3>{b.h}</h3>}
                  {b.p.map((t, k) => (
                    <p key={k}>{t}</p>
                  ))}
                </section>
              )
            )}
            <div className="post-sign">
              <p>{post.signoff || "Happy exploring!"}</p>
              <p>{post.author}</p>
            </div>
          </div>

          <footer className="post-foot">
            <button type="button" className="pn" disabled={!prev} onClick={() => prev && onGo(prev)}>
              <ArrowIcon dir="left" /> {text.prevPost}
            </button>
            <div className="share">
              <span>{text.share}</span>
              <Socials />
            </div>
            <button type="button" className="pn" disabled={!next} onClick={() => next && onGo(next)}>
              {text.nextPost} <ArrowIcon />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
}
