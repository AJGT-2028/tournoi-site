import { getTournoi, getMatchs } from '../../lib/data';
import MatchCard from '../../components/MatchCard';
import TagNav from '../../components/TagNav';

export const dynamic = 'force-dynamic';

const jourAbidjan = (d) => new Date(d).toLocaleDateString('fr-CA', { timeZone: 'Africa/Abidjan' });
const libelle = (d) => {
  const t = new Date(d).toLocaleDateString('fr-FR', { timeZone: 'Africa/Abidjan', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export default async function Matchs({ searchParams }) {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const matchs = await getMatchs(t.id);
  const datés = matchs.filter((m) => m.date_heure);
  const sansDate = matchs.filter((m) => !m.date_heure);
  const jours = [...new Set(datés.map((m) => jourAbidjan(m.date_heure)))].sort();

  // Journée affichée : celle demandée, sinon la première qui contient un match non terminé
  let courant = Number(searchParams && searchParams.j);
  if (!courant || courant < 1 || courant > jours.length) {
    const i = jours.findIndex((j) => datés.some((m) => jourAbidjan(m.date_heure) === j && m.statut !== 'termine'));
    courant = i === -1 ? jours.length : i + 1;
  }
  const jour = jours[courant - 1];
  const liste = datés
    .filter((m) => jourAbidjan(m.date_heure) === jour)
    .sort((a, b) => new Date(a.date_heure) - new Date(b.date_heure) || (a.stade || '').localeCompare(b.stade || ''));

  return (
    <>
      <TagNav actif="matchs" />
      <h1>Matchs</h1>
      {matchs.length === 0 && <p className="vide">Aucun match programmé.</p>}
      {jours.length > 0 && (
        <>
          <div className="onglets">
            {jours.map((j, i) => (
              <a key={j} href={`/matchs?j=${i + 1}`} className={i + 1 === courant ? 'on' : ''}>Journée {i + 1}</a>
            ))}
          </div>
          <p className="date-journee">{libelle(liste[0].date_heure)}</p>
          {liste.map((m) => <MatchCard key={m.id} m={m} court />)}
        </>
      )}
      {sansDate.length > 0 && (
        <>
          <h2>Date à confirmer</h2>
          {sansDate.map((m) => <MatchCard key={m.id} m={m} />)}
        </>
      )}
    </>
  );
}
