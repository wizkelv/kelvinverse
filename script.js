/* KELVINVERSE — CINEMATIC STUDIO SYSTEM
   Custom dark theme for the existing KelvinVerse HTML structure.
   Built to remain editable: change the variables below to adjust the identity. */

:root {
  color-scheme: dark;
  --bg: #05080d;
  --bg-soft: #080e15;
  --panel: #0b131d;
  --panel-raised: #101d29;
  --cyan: #45e4ff;
  --cyan-deep: #08a9ca;
  --white: #f3f8fb;
  --muted: #9aabb8;
  --quiet: #687d8c;
  --line: rgba(150, 198, 215, .16);
  --display: "Space Grotesk", sans-serif;
  --body: "DM Sans", sans-serif;
  --content: 1440px;
  --gutter: clamp(22px, 7.5vw, 116px);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 92px; }
body {
  margin: 0;
  overflow-x: hidden;
  background:
    radial-gradient(ellipse at 82% 5%, rgba(0, 150, 190, .10), transparent 31rem),
    radial-gradient(ellipse at 0% 44%, rgba(0, 91, 130, .08), transparent 34rem),
    var(--bg);
  color: var(--white);
  font-family: var(--body);
  -webkit-font-smoothing: antialiased;
}
body::selection { background: var(--cyan); color: #031017; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }
img, video { display: block; max-width: 100%; }
.ambient {
  position: absolute; width: 440px; height: 440px; border-radius: 50%;
  filter: blur(120px); opacity: .12; pointer-events: none; z-index: -1;
}
.ambient-one { background: #00bde8; top: 120px; left: -270px; }
.ambient-two { background: #006d9b; top: 1100px; right: -290px; }

.site-header {
  min-height: 84px; padding: 0 var(--gutter); display: flex; align-items: center;
  justify-content: space-between; gap: 24px; border-bottom: 1px solid var(--line);
  position: sticky; top: 0; z-index: 50;
  background: rgba(5, 8, 13, .84); backdrop-filter: blur(22px);
}
.brand { display: inline-flex; align-items: center; gap: 12px; font: 700 14px var(--display); letter-spacing: 1.5px; }
.brand > span:last-child { line-height: 1.08; }
.brand small { display: block; color: var(--quiet); font: 600 8px var(--body); letter-spacing: 2.5px; margin-top: 6px; }
.brand-mark {
  width: 42px; height: 42px; display: grid; place-items: center; position: relative;
  border: 1px solid rgba(69, 228, 255, .7); color: var(--white);
  font: 700 15px var(--display); box-shadow: 0 0 24px rgba(69, 228, 255, .10);
}
.brand-mark span, .cyan { color: var(--cyan); }
.nav { display: flex; align-items: center; gap: clamp(17px, 2.5vw, 36px); }
.nav-link { color: #a8b7c1; font-size: 11px; font-weight: 600; transition: color .25s ease; }
.nav-link:hover, .nav-link.active { color: var(--cyan); }
.nav-cta {
  border: 1px solid rgba(69, 228, 255, .55); color: var(--cyan);
  padding: 12px 17px; font-size: 11px; font-weight: 700; transition: .25s ease;
}
.nav-cta:hover { background: var(--cyan); color: #031017; box-shadow: 0 0 28px rgba(69, 228, 255, .18); }
.nav-cta span { margin-left: 12px; }
.menu-toggle {
  display: none; background: transparent; border: 1px solid var(--line);
  width: 42px; height: 42px; padding: 10px; cursor: pointer;
}
.menu-toggle span { display: block; width: 20px; height: 2px; margin: 5px auto; background: var(--cyan); transition: transform .2s ease; }

.section { width: 100%; max-width: var(--content); margin: 0 auto; padding: 116px var(--gutter); }
.hero {
  min-height: 690px; display: grid; grid-template-columns: 1.08fr .92fr;
  align-items: center; gap: 38px; position: relative; padding-top: 90px; padding-bottom: 105px;
}
.eyebrow, .overline, .section-kicker, .hero-meta, .scroll-note,
.price-label, .contact-panel-label {
  color: var(--cyan); font-size: 9px; font-weight: 700; letter-spacing: 2px;
}
.eyebrow { display: flex; align-items: center; gap: 11px; }
.pulse { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 15px var(--cyan); }
h1, h2, h3, p { margin-top: 0; }
h1 {
  margin: 30px 0 23px; font: 600 clamp(54px, 7.1vw, 96px)/.98 var(--display);
  letter-spacing: -.065em; max-width: 780px;
}
.gradient-text {
  color: transparent; background: linear-gradient(105deg, #f4fbff 2%, #54e8ff 49%, #0a9bbd 100%);
  -webkit-background-clip: text; background-clip: text;
}
.hero-lead { max-width: 490px; color: #a4b4bf; font-size: 15px; line-height: 1.9; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 32px; }
.button {
  display: inline-flex; align-items: center; justify-content: center; gap: 23px;
  padding: 15px 19px; font-size: 11px; font-weight: 700; transition: .25s ease;
}
.button-primary { background: var(--cyan); color: #031017; box-shadow: 0 8px 30px rgba(28, 201, 231, .14); }
.button-primary:hover { transform: translateY(-3px); background: #a5f4ff; box-shadow: 0 12px 36px rgba(28, 201, 231, .24); }
.button-quiet { border: 1px solid var(--line); color: #d3e0e7; }
.button-quiet:hover { border-color: var(--cyan); color: var(--cyan); }
.hero-meta { display: flex; flex-wrap: wrap; gap: 25px; margin-top: 58px; color: var(--quiet); font-size: 8px; letter-spacing: 1.5px; }
.hero-meta i { display: inline-block; width: 5px; height: 5px; margin-right: 7px; border-radius: 50%; background: var(--cyan); }
.hero-art { height: 430px; display: grid; place-items: center; position: relative; isolation: isolate; }
.hero-art::before {
  content: ""; position: absolute; width: 290px; height: 290px; border-radius: 50%;
  background: rgba(0, 185, 225, .12); filter: blur(75px); z-index: -1;
}
.core {
  width: 220px; height: 220px; border: 1px solid rgba(69, 228, 255, .55);
  border-radius: 50%; display: grid; place-items: center; position: relative;
  box-shadow: 0 0 75px rgba(0, 184, 223, .13), inset 0 0 50px rgba(0, 184, 223, .08);
  animation: coreFloat 7s ease-in-out infinite;
}
.core::before, .core::after { content: ""; position: absolute; inset: 17px; border: 1px solid rgba(69, 228, 255, .25); border-radius: 50%; }
.core::after { inset: 38px; border-color: rgba(69, 228, 255, .48); }
.core-inner {
  width: 100px; height: 100px; display: grid; place-items: center; z-index: 2;
  border-radius: 50%; color: #e7fbff; font: 700 36px var(--display); letter-spacing: -4px;
  background: radial-gradient(circle at 35% 25%, #1d6174, #07131d 72%);
  text-shadow: 0 0 22px var(--cyan); box-shadow: 0 0 42px rgba(19, 201, 233, .35);
}
.orbit { position: absolute; width: 340px; height: 145px; border: 1px solid rgba(69, 228, 255, .24); border-radius: 50%; transform: rotate(-32deg); }
.orbit-b { width: 390px; height: 230px; transform: rotate(54deg); border-color: rgba(69, 228, 255, .15); }
.floating-tag { position: absolute; padding: 11px 14px; border: 1px solid rgba(69, 228, 255, .34); background: rgba(7, 17, 26, .88); color: #c8e9f0; font-size: 8px; letter-spacing: 2px; }
.tag-top { top: 64px; right: 0; } .tag-top b { color: var(--cyan); margin-left: 12px; }
.tag-bottom { bottom: 50px; left: 0; color: var(--cyan); }
.art-cross { position: absolute; color: var(--cyan); text-shadow: 0 0 15px var(--cyan); }
.cross-one { top: 68px; left: 30px; } .cross-two { bottom: 68px; right: 30px; font-size: 22px; }
.scroll-note { position: absolute; bottom: 27px; left: var(--gutter); display: flex; align-items: center; gap: 12px; color: var(--quiet); font-size: 8px; }
.scroll-note span { width: 36px; height: 1px; background: var(--cyan); }

.ticker { overflow: hidden; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: #08111a; padding: 18px 0; }
.ticker-track { display: flex; justify-content: space-around; gap: 38px; min-width: 900px; color: #9aabb5; font: 600 10px var(--display); letter-spacing: 2px; }
.ticker-track span:nth-child(odd) { color: var(--cyan); }

.section-kicker { border-bottom: 1px solid var(--line); padding-bottom: 19px; color: var(--quiet); }
.about-grid, .section-topline { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; margin-top: 53px; }
.overline { font-size: 8px; margin-bottom: 21px; }
.section h2, .contact-section h2 { margin-bottom: 0; font: 600 clamp(38px, 5vw, 64px)/1.08 var(--display); letter-spacing: -.055em; }
.muted { color: #738694; }
.about-copy { max-width: 520px; padding-top: 23px; }
.about-copy p, .section-intro { color: var(--muted); font-size: 13px; line-height: 1.95; }
.text-link { display: inline-block; margin-top: 17px; color: var(--cyan); font-size: 11px; font-weight: 700; }
.text-link span { margin-left: 10px; }
.principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 65px; padding-top: 23px; border-top: 1px solid var(--line); }
.principles div { display: flex; align-items: center; gap: 16px; }
.principles b { color: var(--cyan); font: 500 10px var(--display); }
.principles span { color: #a8b7c0; font-size: 11px; }

.services-section, .work-section, .pricing-section { padding-top: 105px; }
.section-topline { align-items: end; margin-bottom: 45px; }
.section-intro { max-width: 390px; margin: 0 0 4px; }
.service-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.service-card {
  min-height: 260px; padding: 26px 26px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line);
  position: relative; background: linear-gradient(145deg, rgba(13, 25, 36, .95), rgba(7, 13, 20, .98));
  transition: background .3s ease, transform .3s ease, border-color .3s ease;
}
.service-card:hover { z-index: 1; background: linear-gradient(145deg, #102b3a, #0a141e); transform: translateY(-4px); border-color: rgba(69, 228, 255, .35); }
.service-number { position: absolute; top: 26px; right: 26px; color: #617987; font-size: 8px; }
.service-icon { margin: 11px 0 28px; color: var(--cyan); font-size: 26px; }
.service-card h3 { margin-bottom: 11px; font: 600 18px var(--display); }
.service-card p { max-width: 280px; color: #91a3af; font-size: 11px; line-height: 1.85; }
.service-arrow { position: absolute; right: 25px; bottom: 23px; color: var(--cyan); }
.service-card-note { background: linear-gradient(135deg, #0b2632, #09121b); }
.note-symbol { margin: 10px 0 27px; color: var(--cyan); font-size: 26px; }
.service-card-note .text-link { margin-top: 0; }

.work-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.work-card { min-width: 0; }
.work-visual {
  height: 300px; position: relative; overflow: hidden; display: grid; place-items: center;
  border: 1px solid var(--line); background: #0a1722;
}
.work-large .work-visual { height: 350px; }
.mock-browser {
  width: 72%; height: 74%; background: #0d1c28; border: 1px solid rgba(69, 228, 255, .35);
  box-shadow: 0 18px 60px #000a; transform: perspective(850px) rotateY(-7deg);
}
.browser-bar { height: 27px; padding: 0 10px; display: flex; align-items: center; gap: 5px; border-bottom: 1px solid #29404c; }
.browser-bar i { width: 5px; height: 5px; border-radius: 50%; background: #4b7686; }
.browser-bar span { margin: auto; color: #78909d; font-size: 7px; }
.browser-content { padding: 27px; }
.browser-content small { color: var(--cyan); font-size: 7px; letter-spacing: 2px; }
.browser-content strong { display: block; margin-top: 17px; font: 600 32px/.98 var(--display); }
.mock-line { width: 65px; height: 3px; margin-top: 20px; background: var(--cyan); }
.visual-web::after { content: ""; position: absolute; width: 250px; height: 250px; right: -90px; bottom: -120px; border: 1px solid rgba(69, 228, 255, .18); border-radius: 50%; }
.visual-motion { background: radial-gradient(circle at center, #12394b, #071018 72%); }
.motion-ring {
  width: 175px; height: 175px; display: grid; place-content: center; border: 1px solid var(--cyan);
  border-radius: 50%; color: var(--white); text-align: center; font: 700 23px var(--display);
  box-shadow: 0 0 48px rgba(25, 200, 235, .18), inset 0 0 38px rgba(25, 200, 235, .08);
}
.motion-ring span { color: var(--cyan); font-size: 8px; letter-spacing: 3px; }
.motion-caption, .ai-caption { position: absolute; bottom: 19px; left: 21px; color: #9db7c2; font-size: 8px; letter-spacing: 2px; }
.visual-graphic { background: linear-gradient(145deg, #102b38, #07121a); }
.poster { width: 190px; height: 235px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; background: #c9f7f7; color: #061018; transform: rotate(4deg); box-shadow: 0 20px 48px #0009; }
.poster small, .poster i { font-size: 7px; letter-spacing: 1px; font-style: normal; }
.poster strong { font: 700 32px/.9 var(--display); letter-spacing: -2px; }
.poster strong span { color: #009fbd; }
.visual-ai { background: radial-gradient(ellipse at center, #12394b, #071019 68%); }
.ai-orb { width: 165px; height: 165px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #d7fbff, #25cde8 21%, #08749b 49%, #07121d 73%); box-shadow: 0 0 80px rgba(26, 200, 230, .35), 0 0 130px rgba(14, 136, 186, .18); }
.work-info { display: flex; justify-content: space-between; align-items: flex-start; gap: 15px; padding: 17px 2px; }
.work-info h3 { margin-bottom: 6px; font: 600 15px var(--display); }
.work-info p, .work-info > span { color: #8295a1; font-size: 9px; }
.work-info > span { color: var(--cyan); white-space: nowrap; }

.statement {
  padding: 100px 20px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
  text-align: center; background: radial-gradient(ellipse at 50% 100%, #0c3444 0%, #07111a 48%, #05080d 82%);
}
.statement h2 { margin: 21px 0 31px; font: 600 clamp(34px, 5vw, 60px)/1.18 var(--display); letter-spacing: -.05em; }

.pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
.price-card { min-height: 330px; padding: 29px 26px; border: 1px solid var(--line); background: #09121b; position: relative; }
.price-featured { border-color: rgba(69, 228, 255, .58); background: linear-gradient(145deg, #102633, #09121b); }
.price-label { font-size: 8px; }
.popular { position: absolute; top: 28px; right: 19px; color: var(--cyan); font-size: 7px; letter-spacing: 1px; }
.price-card h3 { margin: 24px 0 10px; font: 600 20px var(--display); }
.price-card p { min-height: 45px; color: #91a1ac; font-size: 11px; line-height: 1.8; }
.price-card ul { margin: 18px 0; padding: 14px 0; border-top: 1px solid var(--line); list-style: none; }
.price-card li { margin: 11px 0; color: #b0bdc5; font-size: 10px; }
.price-card li::before { content: "+"; margin-right: 10px; color: var(--cyan); }
.price-link { color: var(--cyan); font-size: 10px; font-weight: 700; }

.contact-section { border-top: 1px solid var(--line); background: #08121b; }
.contact-inner { padding-top: 105px; padding-bottom: 105px; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 75px; margin-top: 52px; }
.contact-lead { max-width: 350px; margin-top: 23px; color: #91a1ac; font-size: 12px; line-height: 1.9; }
.contact-panel { padding: 33px; border: 1px solid #254454; background: linear-gradient(145deg, #0d1c27, #09131d); }
.contact-panel-label { font-size: 8px; }
.contact-panel h3 { margin: 20px 0 10px; font: 600 22px var(--display); }
.contact-panel p { color: #91a1ac; font-size: 11px; line-height: 1.8; }
.contact-button { margin: 12px 0 17px; }
.email-link { display: block; color: #a8bbc5; font-size: 10px; }
.social-row { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--line); }
.social-row a, .social-pending { color: #8297a3; font-size: 9px; }
.social-row a:hover, .email-link:hover { color: var(--cyan); }
.footer { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 26px var(--gutter); }
.footer > span, .back-top { color: #71828e; font-size: 8px; letter-spacing: 1px; }
.back-top { color: var(--cyan); }

.reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
@keyframes coreFloat { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-9px) rotate(2deg); } }

@media (max-width: 900px) {
  .site-header { padding-left: 5%; padding-right: 5%; }
  .nav { gap: 17px; }
  .section { padding-left: 7%; padding-right: 7%; }
  .hero { padding-top: 70px; }
  .hero-art { transform: scale(.9); }
  .service-card { padding: 22px 18px; }
  .contact-grid { gap: 38px; }
}
@media (max-width: 680px) {
  .site-header { min-height: 70px; }
  .menu-toggle { display: block; }
  .nav {
    display: none; position: absolute; top: 69px; left: 0; right: 0; padding: 22px 7%;
    flex-direction: column; align-items: stretch; gap: 20px;
    background: rgba(5, 10, 16, .98); border-bottom: 1px solid var(--line);
  }
  .nav.open { display: flex; }
  .nav-cta { text-align: center; }
  .hero { display: flex; flex-direction: column; align-items: flex-start; min-height: auto; padding-top: 64px; padding-bottom: 88px; gap: 5px; }
  .hero-copy { width: 100%; }
  h1 { font-size: clamp(48px, 13vw, 70px); letter-spacing: -.06em; }
  .hero-lead { font-size: 13px; }
  .hero-actions { gap: 10px; }
  .hero-art { width: 100%; height: 315px; margin: 0 0 -5px; transform: scale(.82); transform-origin: center; }
  .hero-meta { flex-direction: column; gap: 11px; margin-top: 35px; }
  .scroll-note { left: 7%; bottom: 20px; }
  .section { padding: 77px 7%; }
  .about-grid, .section-topline, .contact-grid { grid-template-columns: 1fr; gap: 22px; margin-top: 35px; }
  .about-copy { padding-top: 0; }
  .principles { margin-top: 42px; gap: 13px; }
  .principles div { flex-direction: column; align-items: flex-start; gap: 8px; }
  .principles span { font-size: 9px; }
  .section h2, .contact-section h2 { font-size: 41px; }
  .section-intro { margin-top: 0; }
  .service-grid { grid-template-columns: 1fr 1fr; }
  .service-card { min-height: 230px; padding: 18px 14px; }
  .service-card h3 { font-size: 14px; }
  .service-card p { font-size: 10px; }
  .service-number { top: 17px; right: 13px; }
  .service-arrow { right: 14px; }
  .work-grid { grid-template-columns: 1fr; gap: 18px; }
  .work-visual, .work-large .work-visual { height: 270px; }
  .pricing-grid { grid-template-columns: 1fr; }
  .price-card { min-height: 0; }
  .price-card p { min-height: 0; }
  .statement { padding: 75px 7%; }
  .statement h2 { font-size: 35px; }
  .contact-panel { padding: 24px 19px; }
  .footer { padding: 22px 7%; flex-wrap: wrap; }
  .footer > span { order: 3; width: 100%; }
}
@media (max-width: 390px) {
  .service-grid { grid-template-columns: 1fr; }
  .service-card { min-height: 205px; }
  .hero-art { transform: scale(.72); width: 116%; margin-left: -8%; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
  .reveal { opacity: 1; transform: none; }
    }
    
