import { supabase } from './supabase';

export async function getTournoi() {
  const { data } = await supabase.from('tournoi').select('*').order('id', { ascending: false }).limit(1);
  return data && data[0] ? data[0] : null;
}

export async function getMatchs(tournoiId) {
  const { data: matchs } = await supabase
    .from('match')
    .select('id,date_heure,statut,stade,journee,etiquette,libelle_dom,libelle_ext,grp:groupe(nom),dom:equipe!equipe_dom_id(id,nom,logo_url),ext:equipe!equipe_ext_id(id,nom,logo_url)')
    .eq('tournoi_id', tournoiId)
    .order('date_heure');
  const { data: scores } = await supabase.from('score_match').select('*');
  const map = {};
  (scores || []).forEach((s) => { map[s.match_id] = s; });
  return (matchs || []).map((m) => ({
    ...m,
    buts_dom: map[m.id] ? map[m.id].buts_dom : 0,
    buts_ext: map[m.id] ? map[m.id].buts_ext : 0,
  }));
}

export function fmtDate(d) {
  if (!d) return 'Date à confirmer';
  return new Date(d).toLocaleString('fr-FR', {
    timeZone: 'Africa/Abidjan', day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}
