export default function StatCard({
    label, value
}) {
    return (
        <article>
            <strong>{value}</strong>
            <p>{label}</p>
        </article>
    );
}


/* fonksiyon parametrisindeki süslü paranteezler props nesnesinden label ve valur alanlarını alır
return içindeki süslü parantezlerin işi farklıdır javascript değerini jsx içine yerleştirir
value sözlüğünü parantezsiz yazarsak ekranda sayı yerine value metni görününr
article kartı kapsayıcıısı strong sayının p ise açıklamanın bulunduğu tagıdır
bir öncceki kartımızda özel class adları varssa bu tanıma taşıyın */
