import TagNav from '../../components/TagNav';
import { supabase } from '../../lib/supabase';
import { getTournoi } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Suspendus() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const { data } = await supabase.from('suspendus').select('*').eq('tournoi_id', t.id);
  const motifs = { rouge: 'Carton rouge', jaunes: 'Cumul de jaunes', autre: 'Décision disciplinaire' };
  return (
    <>
      <TagNav actif="suspendus" />
      <h1>Suspendus</h1>
      <p className="vide">Joueurs indisponibles au prochain match.</p>
      {(data || []).length === 0 ? <p className="vide">Aucun joueur suspendu.</p> : (
        <div className="wrap"><table>
          <thead><tr><th className="nom">Joueur</th><th className="nom">Équipe</th><th>Motif</th><th>Matchs</th></tr></thead>
          <tbody>{data.map((s) => (
            <tr key={s.id}><td className="nom">{s.joueur}</td><td className="nom">{s.equipe}</td><td><span className="badge">{motifs[s.motif] || s.motif}</span></td><td>{s.nb_matchs}</td></tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
