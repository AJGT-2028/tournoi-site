import { getTournoi, getMatchs } from '../../lib/data';
import MatchCard from '../../components/MatchCard';
import TagNav from '../../components/TagNav';

export const dynamic = 'force-dynamic';

const libelle = (d) => {
  const t = new Date(d).toLocaleDateString('fr-FR', { timeZone: 'Africa/Abidjan', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const NOMS = { 0: "Match d'ouverture", 4: 'Huitièmes de finale', 5: 'Quarts de finale', 6: 'Demi-finales', 7: 'Finale' };
const COURTS = { 0: "Match d'ouverture", 4: 'Huitièmes', 5: 'Quarts', 6: 'Demi-finales', 7: 'Finale' };
const nomJournee = (n) => NOMS[n] || `Journée ${n}`;
const nomCourt = (n) => COURTS[n] || `Journée ${n}`;
const aJournee = (m) => m.journee !== null && m.journee !== undefined;

export default async function Matchs({ searchParams }) {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const matchs = await getMatchs(t.id);
  const nums = [...new Set(matchs.filter(aJournee).map((m) => m.journee))].sort((x, y) => x - y);
  const autres = matchs.filter((m) => !aJournee(m));

  let courant = searchParams && searchParams.j !== undefined ? Number(searchParams.j) : NaN;
  if (!nums.includes(courant)) {
    const f = nums.find((n) => matchs.some((m) => m.journee === n && m.statut !== 'termine'));
    courant = f !== undefined ? f : nums[nums.length - 1];
  }
  const liste = matchs
    .filter((m) => m.journee === courant)
    .sort((a, b) => new Date(a.date_heure) - new Date(b.date_heure) || (a.stade || '').localeCompare(b.stade || ''));

  return (
    <>
      <TagNav actif="matchs" />
      <h1>Matchs</h1>
      {matchs.length === 0 && <p className="vide">Aucun match programmé.</p>}
      {nums.length > 0 && (
        <>
          <div className="onglets">
            {nums.map((n) => (
              <a key={n} href={`/matchs?j=${n}`} className={n === courant ? 'on' : ''}>{nomCourt(n)}</a>
            ))}
          </div>
          <p className="date-journee">
            {nomJournee(courant)}{liste[0] && liste[0].date_heure ? ` · ${libelle(liste[0].date_heure)}` : ''}
          </p>
          {liste.map((m) => <MatchCard key={m.id} m={m} court />)}
        </>
      )}
      {autres.length > 0 && (
        <>
          <h2>Autres matchs</h2>
          {autres.map((m) => <MatchCard key={m.id} m={m} />)}
        </>
      )}
    </>
  );
}
