// Reklam ajansının istediği iki ek metin (16.12.2026). Avukat metinlerindeki (legal.ts) bilgilere dayanır,
// yeni taahhüt içermez. AVUKAT ONAYI BEKLİYOR.
import type { LegalDoc } from "./legal";

const contact = [
  { t: "p" as const, text: "Adres: Carousel AVM - Workinton, Zeytinlik Mah. Fişekhane Cad. No:5 İçkapı No:17 Bakırköy/İstanbul" },
  { t: "p" as const, text: "Telefon: 0543 976 67 34" },
  { t: "p" as const, text: "E-posta: baybar@aybaristakademi.com" },
];

export const gizlilikDoc: LegalDoc = {
  title: "GİZLİLİK POLİTİKASI",
  updated: "Son Güncelleme: 16 Aralık 2026",
  blocks: [
    { t: "p", text: "Bu politika, aybaristakademi.com adresini kullandığınızda hangi bilgilerin alındığını ve bu bilgilerin nasıl kullanıldığını özetler. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi KVKK Aydınlatma Metni'nde, çerezlere ilişkin bilgi Çerez Politikası'nda yer alır. Bu özet ile KVKK Aydınlatma Metni arasında fark olması hâlinde KVKK Aydınlatma Metni esas alınır." },
    { t: "h2", text: "1. Alınan Bilgiler" },
    { t: "ul", items: [
      "Teklif formu: öğrenci adı soyadı, sınıf düzeyi veya yaşı, ilçe veya semt, ders tercihi, dersin yüz yüze ya da online olması, telefon numarası ve öğrenci 18 yaşından küçükse veli adı soyadı.",
      "Yorum formu: ad soyadı, veli veya öğrenci olduğunuz bilgisi, puan ve yorum metni. Sitede yalnızca adınız ve soyadınızın baş harfi görünür.",
      "Telefon, WhatsApp ve e-posta yazışmaları: sizin paylaştığınız bilgiler.",
      "Sayfa görüntülenme sayıları: kişisel veri içermeyen günlük toplamlar.",
    ] },
    { t: "h2", text: "2. Bilgilerin Kullanım Amacı" },
    { t: "p", text: "Form bilgileri talebinizi değerlendirmek, size teklif hazırlamak ve sizinle iletişime geçmek için kullanılır. Form gönderildiğinde bilgiler kurumun teknik altyapısında kaydedilir ve WhatsApp bağlantısına aktarılır." },
    { t: "h2", text: "3. Reklam ve Analiz" },
    { t: "p", text: "Google Tag Manager, Google Ads ve Google Analytics yalnızca çerez penceresinde onay vermeniz hâlinde çalışır. Teklif formuna yazdığınız bilgiler bu hizmetlere iletilmez; yalnızca formun gönderildiği bilgisi ölçülür. Tercihinizi sayfanın altındaki \"Çerez Tercihleri\" bağlantısından değiştirebilirsiniz." },
    { t: "h2", text: "4. Bilgilerin Paylaşıldığı Hizmet Sağlayıcılar" },
    { t: "p", text: "Sitenin barındırılması ve güvenliği için Cloudflare, WhatsApp iletişimi için Meta Platforms, kurumsal e-posta için Google Workspace ve sitenin teknik bakımı için Eroğlu Solutions ile çalışılır. Yasal zorunluluk hâlinde bilgiler yetkili kurumlarla paylaşılabilir. Bu sağlayıcıların bir bölümü yurt dışında bulunabilir." },
    { t: "h2", text: "5. Saklama Süresi" },
    { t: "p", text: "Teklif formu bilgileri kural olarak en fazla bir yıl saklanır. Diğer saklama süreleri KVKK Aydınlatma Metni'nin 5. bölümünde açıklanır." },
    { t: "h2", text: "6. Çocukların Bilgileri" },
    { t: "p", text: "18 yaşından küçük öğrenciler için form, veli veya kanuni temsilci tarafından doldurulmalıdır." },
    { t: "h2", text: "7. Haklarınız ve İletişim" },
    { t: "p", text: "Bilgilerinize erişme, düzeltilmesini veya silinmesini isteme dâhil KVKK'nın 11. maddesindeki haklarınızı aşağıdaki adreslere başvurarak kullanabilirsiniz." },
    ...contact,
  ],
};

export const sartlarDoc: LegalDoc = {
  title: "HİZMET ŞARTLARI",
  updated: "Son Güncelleme: 16 Aralık 2026",
  blocks: [
    { t: "p", text: "Bu metin, aybaristakademi.com internet sitesinin kullanımına ilişkin şartları açıklar. Eğitim hizmetinin kapsamı, ücreti, ödeme, iptal ve iade koşulları bu metinde düzenlenmez; bunlar kayıt sırasında öğrenci veya veli ile ayrıca kararlaştırılır." },
    { t: "h2", text: "1. Site Sahibi" },
    { t: "p", text: "AYBARİst AKADEMİ (Kurucu: Bahadır AYBAR)" },
    ...contact,
    { t: "h2", text: "2. Sitenin Amacı" },
    { t: "p", text: "Site, AYBARİst AKADEMİ'nin eğitim programları hakkında bilgi vermek ve teklif taleplerini almak için hazırlanmıştır. Site üzerinden ödeme alınmaz ve sözleşme kurulmaz." },
    { t: "h2", text: "3. Teklif Formu" },
    { t: "p", text: "Formun gönderilmesi bir bilgi ve teklif talebidir; kayıt anlamına gelmez. Formdaki bilgilerin doğru ve size ait olması gerekir. Öğrenci 18 yaşından küçükse formu veli doldurmalıdır." },
    { t: "h2", text: "4. Bilgilendirme İçeriği" },
    { t: "p", text: "Sitedeki program, sınav ve ders bilgileri genel bilgilendirme amaçlıdır. Sınavların yapısı ve başvuru koşulları ilgili kurumlar tarafından değiştirilebilir; güncel bilgi için sınavı düzenleyen kurumun duyuruları esas alınmalıdır. Sitedeki ifadeler belirli bir sınav sonucu veya puan taahhüdü değildir." },
    { t: "h2", text: "5. Yorumlar" },
    { t: "p", text: "Yorumlar, yayın kurallarına uygunluğu kontrol edildikten sonra yayınlanır. Yorumun olumlu ya da olumsuz olması yayınlanmasını etkilemez. Kişisel veri, hakaret, reklam içeren veya kurumla ilgisi olmayan yorumlar yayınlanmaz ya da sebebi belirtilerek gizlenir." },
    { t: "h2", text: "6. Fikri Haklar" },
    { t: "p", text: "Sitedeki metinler, AYBARİst AKADEMİ adı ve logosu izinsiz kopyalanamaz ve ticari amaçla kullanılamaz." },
    { t: "h2", text: "7. Dış Bağlantılar" },
    { t: "p", text: "Site; WhatsApp ve Google Haritalar gibi üçüncü taraf hizmetlere bağlantı içerir. Bu hizmetlerin kullanımında ilgili hizmetin kendi şartları geçerlidir." },
    { t: "h2", text: "8. Değişiklikler" },
    { t: "p", text: "Bu şartlar güncellenebilir. Güncel metin bu sayfada yayımlanır." },
  ],
};
