import Image from 'next/image';
import { MapPin, Instagram, Facebook, Phone, Mail, Award, Wheat, ExternalLink } from 'lucide-react';

const mapsUrl = 'https://share.google/0w6TV7VN4o5eCflM3';
const facebookUrl = 'https://www.facebook.com/GraniantichisicilianiNoto';
const instagramUrl = 'https://www.instagram.com/panificio_maidda';

const products = [
  {
    title: 'Pane di grani antichi',
    text: 'Crosta fragrante, mollica profumata e farine selezionate da filiere controllate.',
    image: '/images/pane-semi.jpg'
  },
  {
    title: 'Sfincioni',
    text: 'Alti, morbidi e appena sfornati, con tutto il carattere della panificazione siciliana.',
    image: '/images/sfincione-rosso.jpg'
  },
  {
    title: 'Lumere e focacce',
    text: 'Specialità salate da gustare calde, preparate ogni giorno nel nostro laboratorio.',
    image: '/images/lumera.jpg'
  }
];

const gallery = [
  ['/images/pane-farina.jpg', 'Pane con farina di grani antichi'],
  ['/images/pane-dettaglio-semi.jpg', 'Dettaglio del pane con semi'],
  ['/images/focacce-assortite.jpg', 'Focacce assortite'],
  ['/images/focaccia-bianca.jpg', 'Focaccia bianca appena sfornata'],
  ['/images/pane-mollica.jpg', 'Mollica del pane'],
  ['/images/pani-cestino.jpg', 'Pani in esposizione']
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Panificio Maidda home">
          <Image src="/images/logo-maidda.png" alt="Logo Panificio Maidda" width={86} height={86} priority />
        </a>
        <nav aria-label="Navigazione principale">
          <a href="#panificio">Il panificio</a>
          <a href="#prodotti">Prodotti</a>
          <a href="#filiera">Filiera</a>
          <a href="#dove-siamo">Dove siamo</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="heroImageWrap">
          <Image src="/images/sfincione-rosso.jpg" alt="Sfincione rosso appena sfornato" fill priority className="heroImage" />
          <div className="heroOverlay" />
        </div>
        <div className="heroContent">
          <p className="eyebrow">Grani antichi di Sicilia · Noto</p>
          <h1>Panificio Maidda</h1>
          <p className="lead">Nel cuore del centro storico, a pochi passi dalla Cattedrale, il profumo dei prodotti appena sfornati incontra la forza dei grani antichi siciliani.</p>
          <div className="heroActions">
            <a className="button primary" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} /> Raggiungici su Google Maps
            </a>
            <a className="button ghost" href="#prodotti">Scopri i prodotti</a>
          </div>
        </div>
      </section>

      <section id="panificio" className="section introGrid">
        <div className="sectionText">
          <p className="kicker">Il nostro panificio</p>
          <h2>Farina, acqua, tempo e una scelta precisa.</h2>
          <p>La “Maidda” era l’antico utensile siciliano usato per preparare l’impasto del pane. Da questa immagine nasce il nostro modo di lavorare: pochi ingredienti, farine di grani antichi siciliani macinati a pietra e lunghe lievitazioni.</p>
          <p>Ogni giorno prepariamo pane, focacce, sfincioni, lumere, scacce e specialità dolci, con attenzione alla qualità delle materie prime e al profumo vero del forno.</p>
        </div>
        <div className="imageCard tall">
          <Image src="/images/laboratorio-maidda.jpg" alt="Laboratorio del Panificio Maidda" fill className="cover" />
        </div>
      </section>

      <section id="filiera" className="section split muted">
        <div className="imageCard">
          <Image src="/images/pane-farina.jpg" alt="Pane con farina di grani antichi" fill className="cover" />
        </div>
        <div className="sectionText">
          <p className="kicker">Sulla filiera</p>
          <h2>Grani antichi siciliani, aziende locali e prodotti controllati.</h2>
          <p>Utilizziamo farine di grani antichi siciliani provenienti da aziende locali e da filiere controllate. Conoscere la storia degli ingredienti che entrano nel laboratorio ci permette di lavorare con più consapevolezza.</p>
          <p>Scegliere materie prime del territorio significa anche sostenere il tessuto sociale della nostra terra, mantenendo un rapporto diretto con ciò che portiamo ogni giorno in teglia e sul banco.</p>
          <div className="miniFeatures">
            <span><Wheat size={17} /> Macinati a pietra</span>
            <span>Lunghe lievitazioni</span>
            <span>Prodotti appena sfornati</span>
          </div>
        </div>
      </section>

      <section id="prodotti" className="section products">
        <div className="centerTitle">
          <p className="kicker">Dal forno</p>
          <h2>Pane, sfincioni e specialità artigianali.</h2>
          <p>Una selezione semplice e concreta dei prodotti che raccontano meglio il nostro laboratorio.</p>
        </div>
        <div className="cards">
          {products.map((item) => (
            <article className="productCard" key={item.title}>
              <div className="productImage">
                <Image src={item.image} alt={item.title} fill className="cover" />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section editorialBand">
        <div>
          <p className="kicker">Dolce e salato</p>
          <h2>Una pausa nel centro storico di Noto.</h2>
        </div>
        <p>Nel nostro banco trovi biscotti, muffin, torte, panitozzi e specialità salate da gustare appena sfornate. Prodotti freschi, profumi intensi e una posizione centrale, a pochi passi da Corso Vittorio Emanuele e dalla Cattedrale.</p>
      </section>

      <section className="section award">
        <div className="awardText">
          <p className="kicker"><Award size={16} /> Qualità riconosciuta</p>
          <h2>Panificio Maidda in “Pane e panettieri d’Italia 2024”.</h2>
          <p>Il riconoscimento del Gambero Rosso è un segnale importante del percorso portato avanti dal laboratorio: cura dell’impasto, attenzione alla materia prima e identità siciliana.</p>
        </div>
        <div className="imageCard awardPhoto">
          <Image src="/images/gambero-rosso-2024.jpeg" alt="Riconoscimento Gambero Rosso Pane e panettieri d’Italia 2024" fill className="cover" />
        </div>
      </section>

      <section className="section gallery">
        <div className="centerTitle">
          <p className="kicker">Gallery</p>
          <h2>Dentro il profumo del forno.</h2>
        </div>
        <div className="galleryGrid">
          {gallery.map(([src, alt]) => (
            <div className="galleryItem" key={src}>
              <Image src={src} alt={alt} fill className="cover" />
            </div>
          ))}
        </div>
      </section>

      <section id="dove-siamo" className="section location muted">
        <div>
          <p className="kicker">Dove siamo</p>
          <h2>Nel centro storico di Noto.</h2>
          <p>Ci trovi a pochi passi da Corso Vittorio Emanuele e dalla Cattedrale di Noto. Passa dal panificio e lasciati guidare dal profumo dei prodotti appena sfornati.</p>
        </div>
        <div className="contactBox">
          <a className="button primary wide" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={18} /> Apri Google Maps
          </a>
          <a href="tel:+3909311622930"><Phone size={17} /> 0931.1622930</a>
          <a href="mailto:info@panificiomaidda.it"><Mail size={17} /> info@panificiomaidda.it</a>
          <div className="socials">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer"><Facebook size={18} /> Facebook</a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={18} /> Instagram</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <Image src="/images/logo-maidda.png" alt="Logo Panificio Maidda" width={74} height={74} />
        <p>Panificio Maidda - P.I: 01888890892</p>
        <div className="footerLinks">
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer">Facebook <ExternalLink size={13} /></a>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ExternalLink size={13} /></a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">Google Maps <ExternalLink size={13} /></a>
        </div>
      </footer>
    </main>
  );
}
