import { supabase } from '../../lib/supabase';
import { fmtDate } from '../../lib/data';

export const dynamic = 'force-dynamic';

export default async function Agenda() {
  const { data } = await supabase.from('evenement_agenda').select('*').eq('publie', true).order('date_heure');
  const maintenant = Date.now();
  const venir = (data || []).filter((e) => !e.date_heure || new Date(e.date_heure).getTime() >= maintenant);
  const passes = (data || []).filter((e) => e.date_heure && new Date(e.date_heure).getTime() < maintenant).reverse();
  const Bloc = ({ e }) => (
    <div className="card"><b>{e.titre}</b><div className="meta">{fmtDate(e.date_heure)}{e.lieu ? ` · ${e.lieu}` : ''}</div>{e.description && <p>{e.description}</p>}</div>
  );
  return (
    <>
      <h1>Agenda</h1>
      <h2>À venir</h2>
      {venir.length === 0 ? <p className="vide">Aucun rendez-vous programmé.</p> : venir.map((e) => <Bloc key={e.id} e={e} />)}
      {passes.length > 0 && (<><h2>Passés</h2>{passes.map((e) => <Bloc key={e.id} e={e} />)}</>)}
    </>
  );
}
