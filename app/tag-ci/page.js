import { supabase } from '../../lib/supabase';
import { getTournoi, getMatchs, fmtDate } from '../../lib/data';
import MatchCard from '../../components/MatchCard';

export const dynamic = 'force-dynamic';

export default async function TagCi() {
  const t = await getTournoi();
  if (!t) return <p className="vide">Aucun tournoi pour le moment. Ajoute-en un dans Supabase.</p>;

  const matchs = await getMatchs(t.id);
  const joues = matchs.filter((m) => m.statut === 'termine');
  const aVenir = matchs.filter((m) => m.statut === 'prevu').slice(0, 5);
  const buts = joues.reduce((s, m) => s + m.buts_dom + m.buts_ext, 0);

  const { count } = await supabase.from('inscription').select('id', { count: 'exact', head: true }).eq('tournoi_id', t.id);
  const { data: communiques } = await supabase.from('communique').select('id,titre,publie_le').eq('tournoi_id', t.id).eq('publie', true).order('publie_le', { ascending: false }).limit(3);
  const { data: buteurs } = await supabase.from('buteurs').select('joueur_id,nom,equipe,buts').order('buts', { ascending: false }).limit(5);

  return (
    <>
      <h1>{t.nom}</h1>
      <div className="liens">
        <a href="/matchs">Matchs</a><a href="/classement">Classement</a><a href="/equipes">Équipes</a>
        <a href="/stats">Buteurs et stats</a><a href="/communiques">Communiqués</a><a href="/suspendus">Suspendus</a>
      </div>
      <div className="kpis">
        <div className="kpi"><b>{count || 0}</b><span>Équipes</span></div>
        <div className="kpi"><b>{joues.length}/{matchs.length}</b><span>Matchs joués</span></div>
        <div className="kpi"><b>{buts}</b><span>Buts</span></div>
      </div>

      <h2>À venir</h2>
      {aVenir.length === 0 ? <p className="vide">Aucun match programmé.</p> : aVenir.map((m) => <MatchCard key={m.id} m={m} />)}

      <h2>Communiqués</h2>
      {(communiques || []).length === 0 ? <p className="vide">Aucun communiqué.</p> :
        communiques.map((c) => (
          <div className="card" key={c.id}><b>{c.titre}</b><div className="meta" style={{ textAlign: 'left' }}>{fmtDate(c.publie_le)}</div></div>
        ))}

      <h2>Meilleurs buteurs</h2>
      <div className="card">
        {(buteurs || []).map((b, i) => (
          <div key={b.joueur_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
            <span>{i + 1}. {b.nom} <small style={{ opacity: .6 }}>{b.equipe}</small></span><b>{b.buts}</b>
          </div>
        ))}
      </div>
    </>
  );
}
