'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function Rejoindre() {
  const [etat, setEtat] = useState('attente');
  const [f, setF] = useState({ nom: '', telephone: '', quartier: '', email: '', message: '' });
  const maj = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function envoyer(e) {
    e.preventDefault();
    setEtat('envoi');
    const { error } = await supabase.from('adhesion').insert(f);
    setEtat(error ? 'erreur' : 'ok');
  }

  if (etat === 'ok') return <div className="ok"><h1>Merci !</h1><p>Ta demande a bien été envoyée. L'équipe de l'AJGT te contactera.</p></div>;

  return (
    <>
      <h1>Rejoindre l'amicale</h1>
      <p className="doux">Remplis ce formulaire, nous te recontacterons.</p>
      <form onSubmit={envoyer}>
        <input placeholder="Nom et prénom *" required value={f.nom} onChange={maj('nom')} />
        <input placeholder="Téléphone / WhatsApp *" required value={f.telephone} onChange={maj('telephone')} />
        <input placeholder="Quartier" value={f.quartier} onChange={maj('quartier')} />
        <input type="email" placeholder="E-mail (facultatif)" value={f.email} onChange={maj('email')} />
        <textarea rows="3" placeholder="Message (facultatif)" value={f.message} onChange={maj('message')} />
        <button disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi…' : 'Envoyer ma demande'}</button>
        {etat === 'erreur' && <p style={{ color: '#ff9b94' }}>Une erreur est survenue. Réessaie dans un instant.</p>}
      </form>
    </>
  );
}
