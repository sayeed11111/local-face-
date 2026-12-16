import { useEffect, useRef, useState } from "react";
import { Caret } from "./Icons.jsx";
import { useBlogText } from "./texts.js";

/* qidirilgan so'zni ajratib ko'rsatish */
export function Highlight({ text, q }) {
  const s = q.trim();
  if (!s) return text;
  const i = text.toLowerCase().indexOf(s.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + s.length)}</mark>
      {text.slice(i + s.length)}
    </>
  );
}

/* Figma: "Filter by Category ⌄" va "Sort by ⌄" */
export function Dropdown({ label, value, options, onChange, align = "left" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const changed = value !== options[0].id;
  return (
    <div className={`dd ${open ? "open" : ""} dd-${align}`} ref={ref}>
      <button
        type="button"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{changed ? options.find((o) => o.id === value)?.label : label}</span>
        <Caret className="dd-caret" />
      </button>
      <ul className="dd-menu" role="listbox" aria-label={label}>
        {options.map((o, i) => (
          <li key={o.id} style={{ "--i": i }}>
            <button
              type="button"
              role="option"
              aria-selected={o.id === value}
              className={o.id === value ? "on" : ""}
              onClick={() => {
                onChange(o.id);
                setOpen(false);
              }}
            >
              {o.label}
              {o.count != null && <small>{o.count}</small>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Figma: rasm 375×375, sarlavha 20/27 bold, matn 16/22, "Read More" tugmasi */
export function BlogCard({ post, q, onOpen, delay }) {
  const text = useBlogText();
  return (
    <article className="card reveal" style={{ "--d": `${delay}s` }}>
      <button
        type="button"
        className="card-img"
        onClick={(e) => onOpen(post, e.currentTarget)}
        aria-label={`Open: ${post.title}`}
      >
        <img src={post.image} alt={post.title} loading="lazy" width="375" height="375" />
        <span className="card-cat">{text.category(post.category)}</span>
      </button>
      <div className="card-body">
        <div className="card-text">
          <h3>
            <Highlight text={post.title} q={q} />
          </h3>
          <p>{post.excerpt}</p>
        </div>
        <button
          type="button"
          className="read-more"
          onClick={(e) => onOpen(post, e.currentTarget.closest(".card").querySelector(".card-img"))}
        >
          <span>{text.readMore}</span>
        </button>
      </div>
    </article>
  );
}

export function SkeletonCard({ delay }) {
  return (
    <div className="card skel" style={{ "--d": `${delay}s` }} aria-hidden="true">
      <div className="skel-img" />
      <div className="skel-line w90" />
      <div className="skel-line w60" />
      <div className="skel-line w100" />
      <div className="skel-line w80" />
    </div>
  );
}
