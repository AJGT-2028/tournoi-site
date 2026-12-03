import { supabase } from '../../lib/supabase';
import { fmtDate } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Actualites() {
  const { data } = await supabase.from('actualite').select('*').eq('publie', true).order('publie_le', { ascending: false });
  return (
    <>
      <h1>Actualités</h1>
      {(data || []).length === 0 && <p className="vide">Aucune actualité pour le moment.</p>}
      {(data || []).map((a) => (
        <div className="card" key={a.id}>
          <h3>{a.titre}</h3>
          <div className="meta">{fmtDate(a.publie_le)}</div>
          {a.image_url && <img src={a.image_url} alt="" style={{ maxWidth: '100%', borderRadius: 10, marginTop: 10 }} />}
          {a.contenu && <p style={{ whiteSpace: 'pre-wrap' }}>{a.contenu}</p>}
        </div>
      ))}
    </>
  );
}
