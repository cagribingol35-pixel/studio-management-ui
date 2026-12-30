import { studio } from '../data/studioData.js';

export default function Toolbar() {
  const today = new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  return (
    <header className="toolbar">
      <p className="brand">{studio.name}</p>
      <h1>Yönetim Paneli</h1>
      <p className="today">{today}</p>
    </header>
  );
}
