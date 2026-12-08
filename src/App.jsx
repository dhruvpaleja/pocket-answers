import { useState } from "react";
import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Decoder, Articles } from "./Tools.jsx";
import { Strip, Nav, Marquee, Drift, DoublePress, Check, Role, Final } from "./Sections.jsx";

export default function App() {
  const [open, setOpen] = useState("white-light");
  const openArticle = (id) => {
    setOpen(id);
    const el = document.getElementById("articles");
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90 }); else el?.scrollIntoView();
  };
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top" className="pt-[100px]">
        <Hero />
        <Marquee />
        <Drift />
        <Decoder onOpen={openArticle} />
        <DoublePress />
        <Articles open={open} setOpen={setOpen} />
        <Check />
        <Role />
        <Final />
      </main>
    </>
  );
}
