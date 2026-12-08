import { motion } from "framer-motion";
import { Reveal, Arrow } from "./motion.jsx";
import { MAIL, REPO, GUIDE, DOCS, SURFACES, DRIFT, DRIFT_OUT, TEST_OUT, ROLE } from "./data.js";

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink2 h-[34px] px-4 py-2 text-center text-[12.5px] leading-[18px] text-white/80">
      Not Pocket's site. A job sample by Dhruv Paleja<span className="hidden sm:inline">, built from Pocket's public help pages. Nothing here is official</span>.
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-[34px] z-40 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-[58px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src="./img/logo.png" alt="Pocket" className="h-[24px] w-auto" />
          <span className="hidden text-[13px] text-gray sm:inline">help, rewritten · sample</span>
        </a>
        <nav className="flex items-center gap-5 text-[14px] font-medium">
          <a href="#drift" className="hidden hover:text-blue md:inline">Two help centers</a>
          <a href="#decoder" className="hidden hover:text-blue md:inline">Light decoder</a>
          <a href="#articles" className="hidden hover:text-blue md:inline">Articles</a>
          <a href={MAIL} className="btn bg-blue px-4 py-2 text-[14px] text-white hover:bg-blue2">Talk to Dhruv</a>
        </nav>
      </div>
    </header>
  );
}

const FRAMES = ["m1", "l2", "m2", "l3", "m4", "p3", "m3", "l4", "m5", "p1"];
export function Marquee() {
  const row = [...FRAMES, ...FRAMES];
  return (
    <section className="py-14 sm:py-20" aria-label="Frames from Pocket's own videos">
      <Reveal className="mx-auto mb-8 max-w-[1240px] px-5 sm:px-8">
        <p className="max-w-[640px] text-[clamp(20px,2.4vw,28px)] font-semibold leading-snug tracking-[-0.02em]">
          The people in Pocket's videos hold it up like a business card. <span className="text-gray">When the light does something new, they search. This is about what they find.</span>
        </p>
      </Reveal>
      <div className="relative overflow-hidden">
        <div className="marq flex w-max gap-3">
          {row.map((f, k) => (
            <img key={k} src={`./img/${f}.jpg`} alt="" loading="lazy" className="h-[clamp(170px,22vw,260px)] w-auto rounded-[8px] object-cover" />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white" />
      </div>
      <p className="mx-auto mt-4 max-w-[1240px] px-5 text-[12px] text-gray sm:px-8">Stills from videos on heypocket.com.</p>
    </section>
  );
}

export function Drift() {
  return (
    <section id="drift" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="mb-3 text-[14px] font-semibold text-blue">What I found</p>
        <h2 className="kin max-w-[900px] text-[clamp(34px,5.2vw,72px)]">Pocket has two help centers. Only one kept up.</h2>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <div className="space-y-4">
            <a href={GUIDE} target="_blank" rel="noreferrer" className="block rounded-[8px] border border-line p-5 hover:border-ink">
              <div className="flex items-baseline justify-between"><span className="font-semibold">Setup guide</span><span className="mono text-[12px] text-gray">guide.heypocket.com</span></div>
              <p className="mt-2 text-[15px] text-gray2">{DRIFT.guideArticles} articles. Six are dated {DRIFT.guideDated}, the seventh says 2021.</p>
            </a>
            <a href={DOCS} target="_blank" rel="noreferrer" className="block rounded-[8px] border border-line p-5 hover:border-ink">
              <div className="flex items-baseline justify-between"><span className="font-semibold">Docs</span><span className="mono text-[12px] text-gray">docs.heypocketai.com</span></div>
              <p className="mt-2 text-[15px] text-gray2">Kept current: pause, Resync, Wi-Fi Upload, the API. {DRIFT.docsOnly} help pages that the setup guide has no article for.</p>
            </a>
            <div className="rounded-[8px] bg-soft p-5">
              <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-gray">Where a customer lands</p>
              <ul className="space-y-2 text-[14.5px]">
                {SURFACES.map((s) => (
                  <li key={s.where} className="flex flex-wrap justify-between gap-x-4"><span>{s.where}</span><span className="text-gray2">{s.goes}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <div className="overflow-hidden rounded-[8px] border border-line">
            <div className="grid grid-cols-[1fr] border-b border-line bg-soft px-5 py-3 text-[13px] font-semibold text-gray sm:grid-cols-[1.1fr_1.2fr]">
              <span>In the docs, missing from the setup guide</span><span className="hidden sm:block">Why it matters</span>
            </div>
            {DRIFT.missing.map((m, k) => (
              <motion.div key={m.what} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * .05, duration: .5 }}
                className="grid gap-1 border-b border-line px-5 py-4 last:border-0 sm:grid-cols-[1.1fr_1.2fr] sm:gap-4">
                <div>
                  <p className="font-semibold">{m.what}</p>
                  <p className="text-[13px] text-gray">docs: {m.docs}</p>
                </div>
                <p className="text-[15px] text-gray2">{m.why}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DoublePress() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="mb-3 text-[14px] font-semibold text-blue">And one question I'd ask the team</p>
          <h2 className="kin text-[clamp(32px,4.6vw,62px)]">One button press, two jobs.</h2>
          <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-gray2">
            The status light page says a double-press shows the battery: green, amber or red. The Pause and Resume page says a double-press pauses the recording. Neither page says which one you get when. A customer checking the battery mid-meeting may pause it without knowing.
          </p>
        </Reveal>
        <Reveal delay={.1}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[8px] border border-line bg-white p-5">
              <p className="mono text-[12px] text-gray">status-light</p>
              <p className="mt-2 font-semibold">"Quick battery check: Double-press the side button"</p>
            </div>
            <div className="rounded-[8px] border border-line bg-white p-5">
              <p className="mono text-[12px] text-gray">pause-recording</p>
              <p className="mt-2 font-semibold">"With a recording in progress, double-press the side button to pause on the device"</p>
            </div>
            <div className="rounded-[8px] bg-ink p-5 text-white sm:col-span-2">
              <p className="text-[13px] text-white/55">One line that would settle it, once the team confirms the real behaviour</p>
              <p className="mt-2 text-[18px] font-semibold">Not recording? Double-press shows battery. Recording? Double-press pauses.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Check() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="mb-3 text-[14px] font-semibold text-blue">So it doesn't happen again</p>
        <h2 className="kin max-w-[860px] text-[clamp(32px,4.6vw,62px)]">A drift check that reads both help centers.</h2>
        <p className="mt-6 max-w-[640px] text-[17px] leading-relaxed text-gray2">
          It reads the setup guide's llms.txt and the docs' llms-full.txt, pairs up the articles that cover the same thing, and prints every light, heading and step one side has and the other doesn't. Run it weekly, or before the agent's knowledge is refreshed.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
        <Reveal>
          <pre className="mono scroll-thin max-h-[440px] overflow-auto rounded-[8px] bg-night p-5 text-[12.5px] leading-relaxed text-[#d6dde4]">{DRIFT_OUT}</pre>
        </Reveal>
        <Reveal delay={.1}>
          <pre className="mono scroll-thin overflow-auto rounded-[8px] bg-night p-5 text-[12.5px] leading-relaxed text-[#9be29b]">{TEST_OUT}</pre>
          <div className="mt-4 rounded-[8px] border border-line p-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-gray">Run it</p>
            <pre className="mono mt-3 whitespace-pre-wrap text-[12.5px] leading-relaxed text-ink">{`cd drift
node drift.mjs --json report.json`}</pre>
            <p className="mt-3 text-[14px] text-gray2">No packages to install. Node's built-in fetch reads both sites' public llms files.</p>
          </div>
          <a href={REPO} target="_blank" rel="noreferrer" className="btn mt-4 border border-line hover:border-ink">Code on GitHub <Arrow className="h-4 w-4" /></a>
        </Reveal>
      </div>
    </section>
  );
}

export function Role() {
  return (
    <section className="bg-night text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="mb-3 text-[14px] font-semibold text-[#7cc4ff]">Customer Support Specialist, remote</p>
          <h2 className="kin max-w-[900px] text-[clamp(32px,4.8vw,66px)]">How I'd do the job.</h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[8px] bg-white/10 sm:grid-cols-2">
          {ROLE.map(([h, b], k) => (
            <Reveal key={h} delay={k * .05} className="bg-night p-6 sm:p-8">
              <p className="text-[19px] font-semibold">{h}</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/65">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 max-w-[720px] text-[16px] leading-relaxed text-white/65">
            I'm Dhruv, in Mumbai. I've built for the web for five years, including the Jyotish app at Soul Yatri that 5,000 astrologers use, and I've done SEO for four. Writing help that people and AI can both read is the same work. I can start right away.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 text-center sm:px-8 sm:py-28">
      <Reveal>
        <h2 className="kin mx-auto max-w-[860px] text-[clamp(36px,5.6vw,80px)]">The articles are yours either way.</h2>
        <p className="mx-auto mt-6 max-w-[560px] text-[17px] text-gray2">Markdown, kb.json and an llms.txt, ready to drop into the help center or the agent.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={MAIL} className="btn bg-blue text-white hover:bg-blue2">Email Dhruv <Arrow className="h-4 w-4" /></a>
          <a href="./kb/llms.txt" className="btn border border-line hover:border-ink">Open the articles</a>
        </div>
        <p className="mt-14 text-[12.5px] text-gray">Sample by Dhruv Paleja, 8 Dec 2026. Pocket is a trademark of Open Vision Engineering Inc. Photos are stills from heypocket.com. Not affiliated.</p>
      </Reveal>
    </section>
  );
}
