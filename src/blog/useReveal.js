import { useEffect } from "react";

/* .reveal elementlari ekranga kirganda silliq paydo bo'ladi (keyin qo'shilganlari ham) */
export function useReveal() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!("IntersectionObserver" in window)) {
      const all = () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      all();
      const mo = new MutationObserver(all);
      mo.observe(root, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const seen = new WeakSet();
    const scan = () =>
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}
