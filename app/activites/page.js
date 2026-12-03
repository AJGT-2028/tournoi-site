import { supabase } from '../../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Activites() {
  const { data } = await supabase.from('activite').select('slug,nom,resume').order('ordre');
  return (
    <>
      <h1>Nos activités</h1>
      <div className="grille">
        {(data || []).map((a) => (
          <a key={a.slug} href={`/activites/${a.slug}`} className="card"><h3>{a.nom}</h3><span className="doux">{a.resume}</span></a>
        ))}
      </div>
    </>
  );
}
