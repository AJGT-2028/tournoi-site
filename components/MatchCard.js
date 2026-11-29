import { fmtDate } from '../lib/data';

function Equipe({ e }) {
  return (
    <div className="eq">
      {e && e.logo_url ? <img src={e.logo_url} alt="" /> : <span className="ph" />}
      <span>{e ? e.nom : '?'}</span>
    </div>
  );
}

export default function MatchCard({ m }) {
  const joue = m.statut === 'termine' || m.statut === 'en_cours';
  return (
    <div className="card match">
      <div className="ligne">
        <Equipe e={m.dom} />
        <div className="score">{joue ? `${m.buts_dom} - ${m.buts_ext}` : 'vs'}</div>
        <Equipe e={m.ext} />
      </div>
      <div className="meta">
        {fmtDate(m.date_heure)}{m.stade ? ` · ${m.stade}` : ''}
        {m.statut === 'en_cours' ? ' · EN COURS' : ''}
        {m.statut === 'reporte' ? ' · REPORTÉ' : ''}
      </div>
    </div>
  );
}
