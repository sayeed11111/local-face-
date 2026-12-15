import { useState } from "react";
import { CopyrightIcon, Socials } from "./Icons.jsx";

const logo = `${import.meta.env.BASE_URL}images/logo.svg`;

const COLS = [
  { h: "Categories", l: ["Fashion", "Jewelry", "Sports", "Electronics", "Indoor"] },
  { h: "Shopping", l: ["Payments", "Delivery options", "Buyer protection"] },
  {
    h: "Customer care",
    l: ["Help center", "Terms & Conditions", "Privacy policy", "Returns & refund", "Survey & feedback"],
  },
  { h: "Pages", l: ["About Us", "Shop", "Contact Us", "Services", "Blog"] },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("err");
      return;
    }
    setState("ok");
    setEmail("");
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-glow" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="footer-in">
        <div className="footer-top">
          <div className="footer-news reveal">
            <img src={logo} alt="Local Face" width="172" height="27" className="footer-logo" />
            <h4>Subscribe to Our Newsletter:</h4>
            <p>Receive Updates on New Arrivals and Special Promotions!</p>
            <form className="news-form" onSubmit={submit} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState(null);
                }}
                placeholder="Your email here"
                aria-label="Email"
              />
              <button type="submit">Submit</button>
            </form>
            <p className={`news-msg ${state || ""}`} aria-live="polite">
              {state === "ok" && "Thank you! You're subscribed."}
              {state === "err" && "Please enter a valid email."}
            </p>
            <Socials />
          </div>

          <div className="footer-cols">
            {COLS.map((c, i) => (
              <div key={c.h} className="footer-col reveal" style={{ "--d": `${i * 0.07}s` }}>
                <h5>{c.h}</h5>
                {c.l.map((x) => (
                  <a key={x} href="#top" onClick={(e) => e.preventDefault()}>
                    {x}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <hr />

        <div className="copyright">
          <CopyrightIcon />
          <span>2023 Local Face Inc. All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
