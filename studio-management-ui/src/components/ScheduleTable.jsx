export default function ScheduleTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Saat</th>
          <th>Ders</th>
          <th>Salon</th>
          <th>Eğitmen</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.id}>
            <td>{s.time}</td>
            <td>{s.lesson}</td>
            <td>{s.lesson}</td>
            <td>{s.trainer}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


/* her kayıt için fonkisyon çalıştırır key aynı liste için de satırı güncelleöeler arasında tanıtır
s bu turda işlenen tek oturum nesnesidir s yerine session yazabilirdik önemli olan ayno adı bütün aşan erişimlerinde
kullanmak ok işareti sağındaki paranetz jsx satırını doğrudan dödürür
her td bir veri hücresidir ve sırası başlıkların sırasıyla eşleşmelidir
key için her kayıtta farklı ve zaman içinde aynı kalan id kullanırız
bu derğer tabloya ayrıca basılmaz */