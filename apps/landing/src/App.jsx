import { useSmoothScroll } from './lib/useSmoothScroll.js';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Intro from './sections/Intro.jsx';
import Perks from './sections/Perks.jsx';
import Directions from './sections/Directions.jsx';
// ARXIV: import Requirements from './sections/Requirements.jsx';
// ARXIV: import Checker from './sections/Checker.jsx';
// ARXIV: import Steps from './sections/Steps.jsx';
import Duties from './sections/Duties.jsx';
import Faq from './sections/Faq.jsx';
import Finale from './sections/Finale.jsx';

// Bo'limlar tartibi muhim: ScrollTrigger joylarni yuqoridan pastga hisoblaydi.
export default function App() {
  useSmoothScroll();
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Intro />
        <Perks />
        {/* ARXIV: "Kim rezident bo‘la oladi" shu yerda turardi: <Requirements /> */}
        <Directions />
        {/* ARXIV: "Mos kelamanmi?" shu yerda turardi: <Checker />. Qaytarsangiz, Nav va Intro dagi #talab ni #tekshir qiling. */}
        {/* ARXIV: "Arizadan guvohnomagacha 18 ish kuni" shu yerda turardi: <Steps />. Qaytarsangiz, content.js dagi NAV da 'Ariza' ni ham oching. */}
        <Duties />
        <Faq />
      </main>
      {/* Footer yozuv ustiga ko'tariladi, shuning uchun Finale ichida */}
      <Finale><Footer /></Finale>
    </>
  );
}
