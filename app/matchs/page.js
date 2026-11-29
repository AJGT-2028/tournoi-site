import { getTournoi, getMatchs } from '../../lib/data';
import MatchCard from '../../components/MatchCard';

export const dynamic = 'force-dynamic';

export default async function Matchs() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const matchs = await getMatchs(t.id);
  const aVenir = matchs.filter((m) => m.statut === 'prevu' || m.statut === 'en_cours' || m.statut === 'reporte');
  const termines = matchs.filter((m) => m.statut === 'termine').reverse();
  return (
    <>
      <h1>Matchs</h1>
      <h2>À venir</h2>
      {aVenir.length === 0 ? <p className="vide">Aucun match à venir.</p> : aVenir.map((m) => <MatchCard key={m.id} m={m} />)}
      <h2>Résultats</h2>
      {termines.length === 0 ? <p className="vide">Aucun résultat.</p> : termines.map((m) => <MatchCard key={m.id} m={m} />)}
    </>
  );
}
