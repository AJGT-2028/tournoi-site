import { CONTACT } from '../../lib/site';

export default function Contact() {
  const lignes = [
    ['WhatsApp', CONTACT.whatsapp, CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}` : ''],
    ['E-mail', CONTACT.email, CONTACT.email ? `mailto:${CONTACT.email}` : ''],
    ['Facebook', CONTACT.facebook, CONTACT.facebook],
  ];
  return (
    <>
      <h1>Contact</h1>
      <div className="card"><b>Localisation</b><div className="meta">Treichville, Abidjan, Côte d'Ivoire</div></div>
      {lignes.map(([nom, val, lien]) => (
        <div className="card" key={nom}><b>{nom}</b>
          <div className="meta">{val ? <a href={lien}>{val}</a> : 'Bientôt disponible'}</div></div>
      ))}
    </>
  );
}
