import { studio } from '../data/studioData.js';

// live: true ise veri güncel, false ise bağlantı koptu, null ise henüz veri yok.
export default function Toolbar({ live }) {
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
      <p className={`live ${live === false ? 'live-off' : ''}`} role="status">
        {live === true && 'Canlı'}
        {live === false && 'Bağlantı koptu, yeniden deneniyor'}
      </p>
    </header>
  );
}
