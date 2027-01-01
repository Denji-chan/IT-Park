import { LINKS, NAV } from '../data/content.js';
import Logo from './Logo.jsx';
import './Footer.css';

const Out = ({ href, children }) => <li><a href={href} target="_blank" rel="noopener">{children}</a></li>;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo className="footer__logo" />
        <div className="footer__cols">
          <div><h3>Sahifada</h3><ul>{NAV.map(([h, l]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></div>
          <div><h3>Rasmiy hujjatlar</h3><ul>
            <Out href={LINKS.law}>589-son qaror va nizom</Out>
            <Out href={LINKS.offer}>Ommaviy oferta</Out>
            <Out href={LINKS.requirements}>Talablar</Out>
          </ul></div>
          <div><h3>Xizmatlar</h3><ul>
            <Out href={LINKS.office}>Ofis ijarasi arizasi</Out>
            <Out href={LINKS.virtual}>Virtual ofisdagi rezidentlar</Out>
          </ul></div>
          <div><h3>IT Park markaziy ofisi, Toshkent</h3><p>
            <a href="tel:+998712091199">+998 71 209 11 99</a><br />
            <a href="mailto:info@it-park.uz">info@it-park.uz</a><br />
            Tepamasjid ko‘chasi, 4
          </p></div>
        </div>
        <p className="footer__legal">
          Konsept loyiha. Bu IT Parkning rasmiy sayti emas. Bosh rasm sun’iy intellekt yordamida tayyorlangan,
          bino atrofi haqiqiy ko‘rinishdan farq qiladi. Ma’lumotlar 2027-yil 1-yanvar holatiga, rasmiy manbalardan
          qisqartirib olingan. Qaror qabul qilishdan oldin asl hujjatni o‘qing.
        </p>
      </div>
    </footer>
  );
}
