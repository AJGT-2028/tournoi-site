import TagNav from '../../../components/TagNav';
import { supabase } from '../../../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Equipe({ params }) {
  const { data: eq } = await supabase.from('equipe').select('*').eq('id', params.id).single();
  if (!eq) return <p className="vide">Équipe introuvable.</p>;
  const { data: joueurs } = await supabase.from('joueur').select('id,nom,numero,poste').eq('equipe_id', eq.id).order('numero');
  const { data: stats } = await supabase.from('buteurs').select('joueur_id,buts,jaunes,rouges').eq('equipe_id', eq.id);
  const st = {};
  (stats || []).forEach((s) => { st[s.joueur_id] = s; });
  return (
    <>
      <TagNav actif="equipes" />
      <h1>{eq.nom}</h1>
      <div className="wrap">
        <table>
          <thead><tr><th>N°</th><th className="nom">Joueur</th><th>Poste</th><th>Buts</th><th>🟨</th><th>🟥</th></tr></thead>
          <tbody>
            {(joueurs || []).map((j) => (
              <tr key={j.id}>
                <td>{j.numero || '-'}</td><td className="nom">{j.nom}</td><td>{j.poste || '-'}</td>
                <td>{st[j.id] ? st[j.id].buts : 0}</td><td>{st[j.id] ? st[j.id].jaunes : 0}</td><td>{st[j.id] ? st[j.id].rouges : 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
