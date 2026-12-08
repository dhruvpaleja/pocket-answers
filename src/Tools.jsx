import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { Reveal, Arrow } from "./motion.jsx";
import { Device } from "./Hero.jsx";
import { LIGHTS } from "./data.js";
import { KB, CONTACT_TEMPLATE } from "./kb.js";

export function Decoder({ onOpen }) {
  const [id, setId] = useState("white");
  const L = LIGHTS.find((l) => l.id === id);
  return (
    <section id="decoder" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="mb-3 text-[14px] font-semibold text-blue">Try it</p>
        <h2 className="kin max-w-[860px] text-[clamp(32px,4.8vw,66px)]">What is my Pocket's light saying?</h2>
        <p className="mt-5 max-w-[600px] text-[17px] text-gray2">Tap the light you see. Every answer comes from Pocket's docs, written so a customer, or the support agent, can act on the first line.</p>
      </Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-[auto_1fr] md:items-start [&>*]:min-w-0">
        <Reveal className="flex justify-center rounded-[10px] bg-night p-10 md:sticky md:top-[120px] md:p-14">
          <Device light={L} />
        </Reveal>
        <div>
          <div role="radiogroup" aria-label="Pick the light you see" className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9 md:grid-cols-5">
            {LIGHTS.map((l) => (
              <button key={l.id} role="radio" aria-checked={l.id === id} onClick={() => setId(l.id)}
                className={`flex flex-col items-center gap-2 rounded-[8px] border px-2 py-3 text-[12px] leading-tight transition-colors ${l.id === id ? "border-ink bg-soft" : "border-line hover:border-gray"}`}>
                <span className={`h-3.5 w-3.5 rounded-full border border-black/10 ${l.mode === "blink" ? "led-blink" : l.mode === "fast" ? "led-fast" : ""}`}
                  style={{ backgroundColor: l.color, boxShadow: l.mode === "off" ? "none" : `0 0 8px ${l.color}` }} />
                <span className="text-center">{l.name}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={L.id} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }}
              className="mt-6 rounded-[10px] border border-line p-6 sm:p-8" aria-live="polite">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-gray">{L.name}</p>
              <p className="kin mt-2 text-[clamp(30px,3.6vw,46px)]">{L.means}.</p>
              <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed text-gray2">{L.todo}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-[14px]">
                <span><span className="text-gray">Docs:</span> listed</span>
                <span><span className="text-gray">Setup guide:</span> {L.guide ? "listed" : <b className="text-[#b26a00]">not listed</b>}</span>
                {L.kb && <button onClick={() => onOpen(L.kb)} className="ml-auto inline-flex items-center gap-1.5 font-semibold text-blue hover:underline">Full article <Arrow className="h-4 w-4" /></button>}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const score = (k, q) => {
  const words = q.toLowerCase().split(/[^a-z0-9-]+/).filter((w) => w.length > 2);
  const hay = (k.q + " " + k.a + " " + k.tags.join(" ") + " " + k.steps.join(" ")).toLowerCase();
  return words.reduce((s, w) => s + (k.q.toLowerCase().includes(w) ? 3 : 0) + (hay.includes(w) ? 1 : 0), 0);
};

export function Articles({ open, setOpen }) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    if (!q.trim()) return KB;
    return [...KB].map((k) => [k, score(k, q)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  }, [q]);
  const art = KB.find((k) => k.id === open) || KB[0];
  return (
    <section id="articles" className="bg-soft">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="mb-3 text-[14px] font-semibold text-blue">For the help center and the agent</p>
          <h2 className="kin max-w-[900px] text-[clamp(32px,4.8vw,66px)]">Eight answers, first line first.</h2>
          <p className="mt-5 max-w-[640px] text-[17px] text-gray2">The topics from the job post: pairing, battery, sync, transcription, returns and warranty, plus the white light. One question per article, so the agent can quote the top and stop.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.3fr] [&>*]:min-w-0">
          <div>
            <label className="flex items-center gap-3 rounded-[8px] border border-line bg-white px-4 py-3 focus-within:border-ink">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-gray" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="9" cy="9" r="6" /><path d="M14 14l4 4" strokeLinecap="round" /></svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask like a customer: light is white, can't pair, refund…"
                className="w-full bg-transparent text-[15px] outline-none placeholder:text-gray" aria-label="Search the articles" />
            </label>
            <ul className="mt-3 space-y-1.5">
              {list.length === 0 && <li className="px-4 py-3 text-[15px] text-gray">Nothing matched. The agent would hand this one to a person.</li>}
              {list.map((k) => (
                <li key={k.id}>
                  <button onClick={() => { setOpen(k.id); if (window.innerWidth < 1024) setTimeout(() => { const el = document.getElementById("art"); if (window.__lenis) window.__lenis.scrollTo(el, { offset: -100 }); else el?.scrollIntoView(); }, 60); }}
                    className={`w-full rounded-[8px] px-4 py-3 text-left text-[15px] transition-colors ${k.id === art.id ? "bg-white font-semibold shadow-[0_1px_0_#e5e5ea]" : "hover:bg-white/70"}`}>
                    {k.q}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <AnimatePresence mode="wait">
            <motion.article id="art" key={art.id} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: .35 }}
              className="md rounded-[10px] bg-white p-6 sm:p-9">
              <h1>{art.q}</h1>
              <p className="rounded-[6px] bg-[#eaf3fe] px-4 py-3 text-[16px] leading-relaxed text-ink">{art.a}</p>
              <ol className="mt-5 space-y-2.5">
                {art.steps.map((s, i) => (
                  <li key={i} className="grid grid-cols-[26px_1fr] text-[15.5px] leading-relaxed text-gray2"><span className="mono pt-[2px] text-[13px] text-gray">{i + 1}.</span><span>{s}</span></li>
                ))}
              </ol>
              {art.open && <div className="mt-6 rounded-[6px] border border-amber/60 bg-[#fff8eb] p-4 text-[14.5px] leading-relaxed"><b>Open question for the team.</b> {art.open}</div>}
              <details className="mt-6 text-[14px]">
                <summary className="cursor-pointer font-semibold">Still stuck? What to send hey@heypocket.com</summary>
                <pre className="mono mt-3 whitespace-pre-wrap rounded-[6px] bg-soft p-4 text-[12.5px] text-gray2">{CONTACT_TEMPLATE}</pre>
              </details>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[13px] text-gray">
                <span>Sources:</span>
                {art.src.map((s) => <a key={s} href={s} target="_blank" rel="noreferrer" className="mono break-all hover:text-blue">{s.replace("https://", "").replace("docs.heypocketai.com/docs/", "docs/")}</a>)}
                <a href={`./kb/${art.id}.md`} className="ml-auto font-semibold text-blue hover:underline">.md</a>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
