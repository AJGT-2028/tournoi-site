import { supabase } from '../../lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Amicale() {
  const { data: bureau } = await supabase.from('membre_bureau').select('*').order('ordre');
  return (
    <>
      <h1>L'Amicale</h1>
      <div className="card">
        <p>L'Amicale des Jeunes Guinéens de Treichville (AJGT) existe depuis 2021. Elle réunit des jeunes Guinéens de Treichville autour d'activités sportives, sanitaires et sociales.</p>
        <p className="doux">Notre mission et nos valeurs seront présentées ici prochainement.</p>
      </div>
      <h2>Le bureau</h2>
      {(bureau || []).length === 0 ? <p className="vide">La composition du bureau sera bientôt publiée.</p> : (
        <div className="grille">
          {bureau.map((m) => (
            <div className="card" key={m.id}><h3>{m.nom}</h3><span className="doux">{m.poste}</span></div>
          ))}
        </div>
      )}
    </>
  );
}
