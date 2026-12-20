import React, { useState, useEffect } from "react";

// ---------------------------------------------------------------------------
// Public landing page. Shown to first-time visitors only; anyone with a school
// link, a remembered school or the installed app goes straight to sign-in.
// Requests to become a client are sent to the owner by email (and WhatsApp once
// a number is set). Nothing is written to the database from here.
// ---------------------------------------------------------------------------
const BRAND = "Shulebora";
const CONTACT_EMAIL = "Aligele06@gmail.com";
const WHATSAPP_NUMBER = ""; // e.g. "2547XXXXXXXX" — the WhatsApp button appears once this is set

const GOLD = "#E0B84F";
const INK = "#07241C";
const PANEL = "#0D3228";
const MUTED = "#A9BBB2";
const IVORY = "#F4EFE3";
const SERIF = "'Instrument Serif', 'Source Serif 4', Georgia, serif";
const SANS = "'Inter', system-ui, sans-serif";

const FEATURES = [
  { t: "Fees and receipts", d: "Record every payment, print a clean receipt, and see exactly who owes what. No more chasing paper." },
  { t: "Results and report cards", d: "Teachers enter marks once. Class positions and printable report cards are produced for every class." },
  { t: "Attendance, every day", d: "Teachers mark the register in seconds. Parents see attendance for their own child." },
  { t: "A window for parents", d: "Parents sign in to see their child's published results, attendance and fee balance, on any phone." },
  { t: "Works like an app", d: "Add it to the home screen. It opens full screen and keeps working when the connection is weak." },
  { t: "One portal, many schools", d: "Each school gets its own link, its own crest and its own private data." },
];

const STEPS = [
  ["01", "Tell us about your school", "Send a short request with your school name and contact. It takes a minute."],
  ["02", "We set it up for you", "We create your school, your crest and your administrator login."],
  ["03", "Your team starts using it", "Teachers, parents and the office sign in with their own accounts."],
];

const css = `
.shb-btn{transition:filter .15s, transform .15s}
.shb-btn:hover{filter:brightness(1.08)}
.shb-btn:active{transform:translateY(1px)}
.shb-link:hover{color:${IVORY}}
.shb-field{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:${IVORY};font:16px ${SANS};outline:none}
.shb-field::placeholder{color:#8DA398}
.shb-field:focus{border-color:${GOLD};box-shadow:0 0 0 3px rgba(224,184,79,.25)}
@media (prefers-reduced-motion: reduce){.shb-btn{transition:none}}
`;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

export default function Landing({ onSignIn }) {
  const [f, setF] = useState({ school: "", place: "", name: "", phone: "", pupils: "", note: "" });
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // the premium display face; the app falls back to Source Serif if it cannot load
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap";
    document.head.appendChild(l);
    const prev = document.title;
    document.title = `${BRAND} — school management for Kenyan schools`;
    return () => { try { document.head.removeChild(l); document.title = prev; } catch (e) {} };
  }, []);

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr(""); };

  const message = () =>
    [`New client request — ${BRAND}`, "",
     `School: ${f.school.trim()}`,
     `Location: ${f.place.trim() || "-"}`,
     `Contact person: ${f.name.trim() || "-"}`,
     `Phone: ${f.phone.trim()}`,
     `Approx. pupils: ${f.pupils.trim() || "-"}`,
     f.note.trim() ? `Note: ${f.note.trim()}` : ""].filter((x) => x !== "").join("\n");

  const valid = () => {
    if (f.school.trim().length < 3) { setErr("Please enter your school's name."); return false; }
    if (f.phone.replace(/\D/g, "").length < 9) { setErr("Please enter a phone number we can call."); return false; }
    return true;
  };

  const sendEmail = () => {
    if (!valid()) return;
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New client request: ${f.school.trim()}`)}&body=${encodeURIComponent(message())}`;
    window.location.href = url;
    setSent(true);
  };
  const sendWhatsApp = () => {
    if (!valid()) return;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
    setSent(true);
  };

  const wrap = { maxWidth: 1180, margin: "0 auto", padding: "0 28px" };
  const eyebrow = { fontSize: 13, letterSpacing: 2.2, textTransform: "uppercase", color: GOLD, fontWeight: 500 };
  const h2 = { margin: "14px 0 0", fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(36px,4.6vw,60px)", lineHeight: 1.05, letterSpacing: -0.5 };
  const goldBtn = { background: GOLD, color: INK, fontWeight: 600, border: "none", cursor: "pointer", borderRadius: 999, font: `600 16px ${SANS}` };

  return (
    <div style={{ minHeight: "100vh", background: INK, color: IVORY, fontFamily: SANS, lineHeight: 1.55, overflowX: "hidden" }}>
      <style>{css}</style>

      {/* NAV */}
      <header style={{ ...wrap, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, paddingTop: 24, paddingBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: SERIF, fontSize: 30 }}>
          <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: 10, border: `1px solid ${GOLD}`, color: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>S</span>
          {BRAND}
        </div>
        <nav style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
          <button className="shb-link" onClick={() => scrollToId("shb-features")} style={{ background: "none", border: "none", color: MUTED, font: `15px ${SANS}`, cursor: "pointer", padding: "10px 8px" }}>Features</button>
          <button className="shb-link" onClick={() => scrollToId("shb-how")} style={{ background: "none", border: "none", color: MUTED, font: `15px ${SANS}`, cursor: "pointer", padding: "10px 8px" }}>How it works</button>
          <button className="shb-btn" onClick={onSignIn} style={{ background: "none", border: "1px solid rgba(255,255,255,.3)", color: IVORY, font: `600 15px ${SANS}`, borderRadius: 999, padding: "11px 22px", cursor: "pointer" }}>Sign in</button>
          <button className="shb-btn" onClick={() => scrollToId("shb-client")} style={{ ...goldBtn, padding: "12px 22px", fontSize: 15 }}>Become a client</button>
        </nav>
      </header>

      {/* HERO */}
      <section style={{ ...wrap, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 56, paddingTop: 48, paddingBottom: 104 }}>
        <div style={{ flex: "1 1 500px", minWidth: 0 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid rgba(255,255,255,.16)", borderRadius: 999, padding: "8px 16px", fontSize: 14, color: GOLD }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: GOLD }} />School management for Kenyan schools
          </div>
          <h1 style={{ margin: "28px 0 0", fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(46px,6.2vw,86px)", lineHeight: 1, letterSpacing: -1 }}>
            Run your whole school from <em style={{ color: GOLD }}>one screen.</em>
          </h1>
          <p style={{ margin: "28px 0 0", fontSize: 20, color: MUTED, maxWidth: 540 }}>
            Fees and receipts, exam results and class positions, daily attendance, and a private window for every parent. One calm, simple system.
          </p>
          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <button className="shb-btn" onClick={() => scrollToId("shb-client")} style={{ ...goldBtn, padding: "18px 32px" }}>Become a client</button>
            <button className="shb-btn" onClick={onSignIn} style={{ background: "none", border: "1px solid rgba(255,255,255,.3)", color: IVORY, font: `600 16px ${SANS}`, borderRadius: 999, padding: "17px 30px", cursor: "pointer" }}>Sign in to your school</button>
          </div>
        </div>

        <div style={{ flex: "1 1 400px", minWidth: 0 }} aria-hidden="true">
          <div style={{ background: "linear-gradient(160deg,#10402F,#0A2B22)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 24, padding: 28, boxShadow: "0 40px 80px rgba(0,0,0,.45)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: MUTED }}>
              <span style={{ display: "flex", gap: 6 }}>{[0, 1, 2].map((i) => <i key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: "#2E5A4C" }} />)}</span>
              <span>Sample data</span>
            </div>
            <div style={{ marginTop: 26, fontSize: 14, color: MUTED }}>Fees collected this term</div>
            <div style={{ fontFamily: SERIF, fontSize: 54, lineHeight: 1.1 }}>KES 4,820,000</div>
            <div style={{ marginTop: 16, height: 8, borderRadius: 99, background: "rgba(255,255,255,.1)" }}><div style={{ width: "72%", height: 8, borderRadius: 99, background: GOLD }} /></div>
            <div style={{ marginTop: 8, fontSize: 13, color: MUTED }}>72% of the term target</div>
            <div style={{ marginTop: 24, display: "grid", gap: 10 }}>
              {[["Receipt printed", "Grade 6", "KES 18,500"], ["Receipt printed", "Form 2", "KES 32,000"], ["Report cards ready", "Grade 4 · Term 3", "Done"]].map(([a, b, c]) => (
                <div key={a + b} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,.05)", borderRadius: 14, padding: "13px 18px" }}>
                  <span>{a}<br /><span style={{ fontSize: 13, color: MUTED }}>{b}</span></span>
                  <span style={{ color: GOLD, fontWeight: 600 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="shb-features" style={{ background: "#0A2D24", borderTop: "1px solid rgba(255,255,255,.08)", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <div style={{ ...wrap, paddingTop: 104, paddingBottom: 104 }}>
          <div style={eyebrow}>What you get</div>
          <h2 style={{ ...h2, maxWidth: 760 }}>Less paperwork. More time for teaching.</h2>
          <div style={{ marginTop: 52, display: "flex", flexWrap: "wrap", gap: 20 }}>
            {FEATURES.map((x) => (
              <div key={x.t} style={{ flex: "1 1 320px", minWidth: 0, background: INK, border: "1px solid rgba(255,255,255,.1)", borderRadius: 22, padding: 34 }}>
                <div aria-hidden="true" style={{ width: 28, height: 2, background: GOLD, marginBottom: 22 }} />
                <h3 style={{ margin: 0, fontFamily: SERIF, fontWeight: 400, fontSize: 30, lineHeight: 1.15 }}>{x.t}</h3>
                <p style={{ margin: "12px 0 0", color: MUTED, fontSize: 16 }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="shb-how" style={{ ...wrap, paddingTop: 104, paddingBottom: 104 }}>
        <div style={eyebrow}>How it works</div>
        <h2 style={{ ...h2, maxWidth: 700 }}>Live in your school in three steps.</h2>
        <div style={{ marginTop: 52, display: "flex", flexWrap: "wrap", gap: 40 }}>
          {STEPS.map(([n, t, d]) => (
            <div key={n} style={{ flex: "1 1 260px", minWidth: 0, borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 22 }}>
              <div style={{ fontFamily: SERIF, fontSize: 54, color: GOLD, lineHeight: 1 }}>{n}</div>
              <h3 style={{ margin: "14px 0 0", fontSize: 21, fontWeight: 600 }}>{t}</h3>
              <p style={{ margin: "8px 0 0", color: MUTED }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BECOME A CLIENT */}
      <section id="shb-client" style={{ ...wrap, paddingBottom: 110 }}>
        <div style={{ background: "linear-gradient(135deg,#123F33,#07241C)", border: `1px solid ${GOLD}`, borderRadius: 32, padding: "clamp(28px,5vw,72px)", display: "flex", flexWrap: "wrap", gap: 48 }}>
          <div style={{ flex: "1 1 340px", minWidth: 0 }}>
            <div style={eyebrow}>Become a client</div>
            <h2 style={h2}>Bring your school onto <em style={{ color: GOLD }}>{BRAND}.</em></h2>
            <p style={{ margin: "20px 0 0", color: MUTED, fontSize: 18 }}>Tell us about your school and we will contact you to set everything up. There is no commitment in asking.</p>
            <p style={{ margin: "28px 0 0", color: MUTED, fontSize: 15 }}>Already a client?{" "}
              <button onClick={onSignIn} className="shb-link" style={{ background: "none", border: "none", padding: 0, color: GOLD, font: `600 15px ${SANS}`, cursor: "pointer", textDecoration: "underline" }}>Sign in</button>
            </p>
          </div>

          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
            {sent ? (
              <div role="status" style={{ border: "1px solid rgba(255,255,255,.2)", borderRadius: 20, padding: 28 }}>
                <div style={{ fontFamily: SERIF, fontSize: 32 }}>Thank you.</div>
                <p style={{ margin: "10px 0 0", color: MUTED }}>Your request is ready to send. If your email or WhatsApp did not open, write to us at <b style={{ color: IVORY }}>{CONTACT_EMAIL}</b> with your school name and phone number.</p>
                <button className="shb-btn" onClick={() => setSent(false)} style={{ marginTop: 18, background: "none", border: "1px solid rgba(255,255,255,.3)", color: IVORY, font: `600 15px ${SANS}`, borderRadius: 999, padding: "11px 22px", cursor: "pointer" }}>Edit the request</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); sendEmail(); }} style={{ display: "grid", gap: 12 }}>
                <label><span style={{ fontSize: 14, color: MUTED }}>School name *</span><input className="shb-field" value={f.school} onChange={set("school")} autoComplete="organization" /></label>
                <label><span style={{ fontSize: 14, color: MUTED }}>Town / county</span><input className="shb-field" value={f.place} onChange={set("place")} /></label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <label style={{ flex: "1 1 160px" }}><span style={{ fontSize: 14, color: MUTED }}>Your name</span><input className="shb-field" value={f.name} onChange={set("name")} autoComplete="name" /></label>
                  <label style={{ flex: "1 1 160px" }}><span style={{ fontSize: 14, color: MUTED }}>Phone *</span><input className="shb-field" type="tel" inputMode="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
                </div>
                <label><span style={{ fontSize: 14, color: MUTED }}>Approximate number of pupils</span><input className="shb-field" inputMode="numeric" value={f.pupils} onChange={set("pupils")} /></label>
                <label><span style={{ fontSize: 14, color: MUTED }}>Anything we should know?</span><textarea className="shb-field" rows={3} value={f.note} onChange={set("note")} style={{ resize: "vertical" }} /></label>
                {err && <div role="alert" style={{ color: "#F2A394", fontSize: 14 }}>{err}</div>}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
                  <button type="submit" className="shb-btn" style={{ ...goldBtn, padding: "16px 28px" }}>Send request by email</button>
                  {WHATSAPP_NUMBER && <button type="button" onClick={sendWhatsApp} className="shb-btn" style={{ background: "none", border: `1px solid ${GOLD}`, color: GOLD, font: `600 16px ${SANS}`, borderRadius: 999, padding: "15px 26px", cursor: "pointer" }}>Send on WhatsApp</button>}
                </div>
                <div style={{ fontSize: 13, color: MUTED }}>This opens your email app with the request filled in. Nothing is stored until you send it.</div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div style={{ ...wrap, padding: "32px 28px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 14, fontSize: 14, color: MUTED }}>
          <span style={{ fontFamily: SERIF, fontSize: 22, color: IVORY }}>{BRAND}</span>
          <span>{CONTACT_EMAIL}</span>
          <span>© {new Date().getFullYear()} {BRAND}</span>
        </div>
      </footer>
    </div>
  );
}
