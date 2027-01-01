import { useSmoothScroll } from './lib/useSmoothScroll.js';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Intro from './sections/Intro.jsx';
import Perks from './sections/Perks.jsx';
import Requirements from './sections/Requirements.jsx';
import Checker from './sections/Checker.jsx';
import Steps from './sections/Steps.jsx';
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
        <Requirements />
        <Checker />
        <Steps />
        <Duties />
        <Faq />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
