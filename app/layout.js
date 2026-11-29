import './globals.css';
import { getTournoi } from '../lib/data';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const t = await getTournoi();
  return { title: t ? t.nom : 'Tournoi', description: 'Résultats, calendrier et classement en direct' };
}

export default async function RootLayout({ children }) {
  const t = await getTournoi();
  return (
    <html lang="fr">
      <body>
        <header>
          <div className="bar">
            <div className="titre">{t ? t.nom : 'Tournoi'}</div>
            <div className="sous">{t && t.edition ? `${t.edition}e édition` : ''}{t && t.saison ? ` · ${t.saison}` : ''}</div>
          </div>
          <nav>
            <a href="/">Accueil</a>
            <a href="/matchs">Matchs</a>
            <a href="/classement">Classement</a>
            <a href="/equipes">Équipes</a>
            <a href="/stats">Buteurs et stats</a>
            <a href="/communiques">Communiqués</a>
            <a href="/suspendus">Suspendus</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>{t ? t.nom : ''}</footer>
      </body>
    </html>
  );
}
