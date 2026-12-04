import './globals.css';
import { NOM, SIGLE } from '../lib/site';

export const metadata = {
  title: `${SIGLE} – ${NOM}`,
  description: 'Tournoi TAG-CI, journée de la santé et activités sociales de la communauté guinéenne de Treichville.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header>
          <div className="bar">
            <a href="/" className="marque"><img src="/logo.png" alt={SIGLE} /><span>{SIGLE}</span></a>
          </div>
          <nav>
            <a href="/">Accueil</a>
            <a href="/lamicale">L'Amicale</a>
            <a href="/activites">Activités</a>
            <a href="/actualites">Actualités</a>
            <a href="/galerie">Galerie</a>
            <a href="/agenda">Agenda</a>
            <a href="/contact">Contact</a>
            <a href="/rejoindre" className="cta">Rejoindre</a>
          </nav>
          <div className="tricolore" />
        </header>
        <main>{children}</main>
        <footer>
          <div className="tricolore" />
          <p>{NOM} · Depuis 2021 · Treichville, Abidjan</p>
        </footer>
      </body>
    </html>
  );
}
