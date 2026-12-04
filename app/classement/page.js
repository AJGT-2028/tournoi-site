import TagNav from '../../components/TagNav';
import { supabase } from '../../lib/supabase';
import { getTournoi } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Classement() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const { data: lignes } = await supabase.from('classement').select('*').eq('tournoi_id', t.id);
  const { data: groupes } = await supabase.from('groupe').select('id,nom').order('nom');
  const nomGroupe = {};
  (groupes || []).forEach((g) => { nomGroupe[g.id] = g.nom; });

  const parGroupe = {};
  (lignes || []).forEach((l) => {
    const k = l.groupe_id || 0;
    (parGroupe[k] = parGroupe[k] || []).push(l);
  });
  const cles = Object.keys(parGroupe).sort((a, b) => (nomGroupe[a] || '').localeCompare(nomGroupe[b] || ''));

  return (
    <>
      <TagNav actif="classement" />
      <h1>Classement</h1>
      {cles.length === 0 && <p className="vide">Aucune équipe inscrite.</p>}
      {cles.map((k) => {
        const rows = parGroupe[k].sort((a, b) => b.points - a.points || b.diff - a.diff || b.bp - a.bp);
        return (
          <div key={k}>
            <h2>{k === '0' ? 'Général' : nomGroupe[k]}</h2>
            <div className="wrap">
              <table>
                <thead><tr><th>#</th><th className="nom">Équipe</th><th>J</th><th>G</th><th>N</th><th>P</th><th>BP</th><th>BC</th><th>Diff</th><th>Pts</th></tr></thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.equipe_id}>
                      <td>{i + 1}</td>
                      <td className="nom"><a href={`/equipes/${r.equipe_id}`}>{r.equipe}</a></td>
                      <td>{r.joues}</td><td>{r.gagnes}</td><td>{r.nuls}</td><td>{r.perdus}</td>
                      <td>{r.bp}</td><td>{r.bc}</td><td>{r.diff}</td><td><b>{r.points}</b></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </>
  );
}
