import TagNav from '../../components/TagNav';
import { supabase } from '../../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Stats() {
  const { data } = await supabase.from('buteurs').select('*').order('buts', { ascending: false }).limit(50);
  const buteurs = (data || []).filter((b) => b.buts > 0);
  const cartons = (data || []).filter((b) => b.jaunes > 0 || b.rouges > 0);
  return (
    <>
      <TagNav actif="stats" />
      <h1>Buteurs et stats</h1>
      <h2>Meilleurs buteurs</h2>
      {buteurs.length === 0 ? <p className="vide">Aucun but marqué.</p> : (
        <div className="wrap"><table>
          <thead><tr><th>#</th><th className="nom">Joueur</th><th className="nom">Équipe</th><th>Buts</th></tr></thead>
          <tbody>{buteurs.map((b, i) => (
            <tr key={b.joueur_id}><td>{i + 1}</td><td className="nom">{b.nom}</td><td className="nom">{b.equipe}</td><td><b>{b.buts}</b></td></tr>
          ))}</tbody>
        </table></div>
      )}
      <h2>Cartons</h2>
      {cartons.length === 0 ? <p className="vide">Aucun carton.</p> : (
        <div className="wrap"><table>
          <thead><tr><th className="nom">Joueur</th><th className="nom">Équipe</th><th>🟨</th><th>🟥</th></tr></thead>
          <tbody>{cartons.map((b) => (
            <tr key={b.joueur_id}><td className="nom">{b.nom}</td><td className="nom">{b.equipe}</td><td>{b.jaunes}</td><td>{b.rouges}</td></tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
