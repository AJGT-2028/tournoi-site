import { supabase } from '../../../lib/supabase';
import { fmtDate } from '../../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Activite({ params }) {
  const { data: a } = await supabase.from('activite').select('*').eq('slug', params.slug).single();
  if (!a) return <p className="vide">Activité introuvable.</p>;
  const { data: editions } = await supabase.from('edition').select('*').eq('activite_id', a.id).order('annee', { ascending: false });
  const { data: actus } = await supabase.from('actualite').select('id,titre,publie_le').eq('activite_id', a.id).eq('publie', true).order('publie_le', { ascending: false }).limit(5);
  const { data: photos } = await supabase.from('galerie').select('id,image_url,titre').eq('activite_id', a.id).order('ordre').limit(12);
  return (
    <>
      <h1>{a.nom}</h1>
      <p className="doux">{a.description || a.resume}</p>

      {a.slug === 'tag-ci' && (
        <div className="liens">
          <a href="/tag-ci">Tournoi en cours</a><a href="/matchs">Matchs</a><a href="/classement">Classement</a>
          <a href="/equipes">Équipes</a><a href="/stats">Buteurs</a>
        </div>
      )}

      <h2>Éditions</h2>
      {(editions || []).length === 0 ? <p className="vide">Les éditions seront ajoutées bientôt.</p> :
        editions.map((e) => (
          <div className="card" key={e.id}><h3>{e.titre || `Édition ${e.annee}`}</h3>
            <span className="doux">{e.annee}{e.lieu ? ` · ${e.lieu}` : ''}</span>
            {e.bilan && <p>{e.bilan}</p>}</div>
        ))}

      <h2>Actualités</h2>
      {(actus || []).length === 0 ? <p className="vide">Aucune actualité.</p> :
        actus.map((n) => <div className="card" key={n.id}><b>{n.titre}</b><div className="meta">{fmtDate(n.publie_le)}</div></div>)}

      {(photos || []).length > 0 && (<><h2>Photos</h2><div className="photos">{photos.map((p) => <img key={p.id} src={p.image_url} alt={p.titre || ''} />)}</div></>)}
    </>
  );
}
