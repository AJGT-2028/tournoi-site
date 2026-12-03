import { supabase } from '../../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Galerie() {
  const { data } = await supabase.from('galerie').select('id,image_url,titre').order('id', { ascending: false });
  return (
    <>
      <h1>Galerie</h1>
      {(data || []).length === 0 ? <p className="vide">Les photos arrivent bientôt.</p> : (
        <div className="photos">{data.map((p) => <img key={p.id} src={p.image_url} alt={p.titre || ''} />)}</div>
      )}
    </>
  );
}
