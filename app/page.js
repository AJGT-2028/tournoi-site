import { supabase } from '../lib/supabase';
import { fmtDate } from '../lib/data';

export const dynamic = 'force-dynamic';

export default async function Accueil() {
  const { data: activites } = await supabase.from('activite').select('slug,nom,resume').order('ordre');
  const { data: agenda } = await supabase.from('evenement_agenda').select('id,titre,date_heure,lieu').eq('publie', true).gte('date_heure', new Date().toISOString()).order('date_heure').limit(3);
  const { data: actus } = await supabase.from('actualite').select('id,titre,publie_le').eq('publie', true).order('publie_le', { ascending: false }).limit(3);
  return (
    <>
      <section className="hero">
        <img src="/logo.jpg" alt="AJGT" />
        <h1>Amicale des Jeunes Guinéens de Treichville</h1>
        <p>Depuis 2021 · Treichville, Abidjan</p>
        <div className="boutons">
          <a className="btn plein" href="/rejoindre">Rejoindre l'amicale</a>
          <a className="btn" href="/activites">Nos activités</a>
        </div>
      </section>

      <h2>Nos activités</h2>
      <div className="grille">
        {(activites || []).map((a) => (
          <a key={a.slug} href={`/activites/${a.slug}`} className="card"><h3>{a.nom}</h3><span className="doux">{a.resume}</span></a>
        ))}
      </div>

      <h2>Prochains rendez-vous</h2>
      {(agenda || []).length === 0 ? <p className="vide">Aucun rendez-vous programmé.</p> :
        agenda.map((e) => <div className="card" key={e.id}><b>{e.titre}</b><div className="meta">{fmtDate(e.date_heure)}{e.lieu ? ` · ${e.lieu}` : ''}</div></div>)}

      <h2>Actualités</h2>
      {(actus || []).length === 0 ? <p className="vide">Aucune actualité pour le moment.</p> :
        actus.map((a) => <a href="/actualites" className="card" key={a.id} style={{ display: 'block' }}><b>{a.titre}</b><div className="meta">{fmtDate(a.publie_le)}</div></a>)}
    </>
  );
}
