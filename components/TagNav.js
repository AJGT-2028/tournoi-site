const items = [
  ['accueil', 'TAG-CI', '/tag-ci'],
  ['matchs', 'Matchs', '/matchs'],
  ['classement', 'Classement', '/classement'],
  ['equipes', 'Équipes', '/equipes'],
  ['stats', 'Buteurs', '/stats'],
  ['suspendus', 'Suspendus', '/suspendus'],
  ['communiques', 'Communiqués', '/communiques'],
];

export default function TagNav({ actif }) {
  return (
    <div className="sousnav">
      {items.map(([k, label, href]) => (
        <a key={k} href={href} className={k === actif ? 'on' : ''}>{label}</a>
      ))}
    </div>
  );
}
