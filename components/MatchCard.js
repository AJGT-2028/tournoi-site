import { fmtDate } from '../lib/data';

function heure(d) {
  return new Date(d).toLocaleTimeString('fr-FR', { timeZone: 'Africa/Abidjan', hour: '2-digit', minute: '2-digit' });
}

function Equipe({ e, libelle }) {
  return (
    <div className="eq">
      {e && e.logo_url ? <img src={e.logo_url} alt="" /> : <span className="ph" />}
      <span>{e ? e.nom : libelle || 'À déterminer'}</span>
    </div>
  );
}

export default function MatchCard({ m, court }) {
  const joue = m.statut === 'termine' || m.statut === 'en_cours';
  const quand = !m.date_heure ? 'Date à confirmer' : court ? heure(m.date_heure) : fmtDate(m.date_heure);
  const infos = [m.etiquette || (m.grp && m.grp.nom), quand, m.stade].filter(Boolean).join(' · ');
  return (
    <div className="card match">
      <div className="ligne">
        <Equipe e={m.dom} libelle={m.libelle_dom} />
        <div className="score">{joue ? `${m.buts_dom} - ${m.buts_ext}` : 'vs'}</div>
        <Equipe e={m.ext} libelle={m.libelle_ext} />
      </div>
      <div className="meta">
        {infos}
        {m.statut === 'en_cours' ? ' · EN COURS' : ''}
        {m.statut === 'reporte' ? ' · REPORTÉ' : ''}
      </div>
    </div>
  );
}
