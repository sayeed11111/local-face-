import { useEffect, useState } from "react";
import { HeartIcon, SearchIcon, UserIcon } from "./Icons.jsx";

const logo = `${import.meta.env.BASE_URL}images/logo.svg`;

/* Bitta sahifa: menyu havolalari shu sahifaning bo'limlariga olib boradi */
const NAV = [
  { label: "Home", to: "top" },
  { label: "Shop", to: "posts" },
  { label: "About us", to: "about" },
  { label: "Services", to: "footer" },
  { label: "Blog", to: "posts", active: true },
];

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top: y, behavior: "smooth" });
};

export default function Header({ onSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <div className="header-in">
        <a href="#top" className="logo" onClick={(e) => go(e, "top")} aria-label="Local Face">
          <img src={logo} alt="Local Face" width="172" height="27" />
        </a>

        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={`#${n.to}`}
              className={n.active ? "active" : ""}
              onClick={(e) => go(e, n.to)}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-icons">
          <button type="button" aria-label="Search" onClick={onSearch}>
            <SearchIcon />
          </button>
          <button type="button" aria-label="Account">
            <UserIcon />
          </button>
          <button type="button" aria-label="Favorites">
            <HeartIcon />
          </button>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
