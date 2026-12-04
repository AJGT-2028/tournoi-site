import TagNav from '../../components/TagNav';
import { supabase } from '../../lib/supabase';
import { getTournoi, fmtDate } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Communiques() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi.</p>;
  const { data } = await supabase.from('communique').select('*').eq('tournoi_id', t.id).eq('publie', true).order('publie_le', { ascending: false });
  return (
    <>
      <TagNav actif="communiques" />
      <h1>Communiqués</h1>
      {(data || []).length === 0 && <p className="vide">Aucun communiqué.</p>}
      {(data || []).map((c) => (
        <div className="card" key={c.id}>
          <b>{c.titre}</b>
          <div className="meta" style={{ textAlign: 'left' }}>{fmtDate(c.publie_le)}</div>
          {c.image_url && <img src={c.image_url} alt="" style={{ maxWidth: '100%', borderRadius: 8, marginTop: 8 }} />}
          {c.contenu && <p style={{ whiteSpace: 'pre-wrap' }}>{c.contenu}</p>}
        </div>
      ))}
    </>
  );
}
