import TagNav from '../../components/TagNav';
import { supabase } from '../../lib/supabase';
import { getTournoi } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Equipes() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const { data } = await supabase.from('inscription').select('equipe:equipe_id(id,nom,logo_url)').eq('tournoi_id', t.id);
  const equipes = (data || []).map((d) => d.equipe).filter(Boolean).sort((a, b) => a.nom.localeCompare(b.nom));
  return (
    <>
      <TagNav actif="equipes" />
      <h1>Équipes</h1>
      {equipes.length === 0 && <p className="vide">Aucune équipe inscrite.</p>}
      <div className="grille">
        {equipes.map((e) => (
          <a key={e.id} href={`/equipes/${e.id}`} className="card equipe-card">
            {e.logo_url ? <img src={e.logo_url} alt="" /> : <span className="ph" />}
            <b>{e.nom}</b>
          </a>
        ))}
      </div>
    </>
  );
}
