// Teşekkür sayfasındaki "WhatsApp açılmadıysa" bağlantısı. Kişisel veri içerdiği için
// adrese ya da tarayıcı deposuna yazılmaz; yalnız bellekte durur, sayfa yenilenince silinir.
let lastUrl = "";
export const rememberQuoteUrl = (url: string) => { lastUrl = url; };
export const getQuoteUrl = () => lastUrl;

// Panel kaydının sonucu; teşekkür sayfası kayıt olmadıysa "alındı" demesin diye.
let saved: Promise<boolean> = Promise.resolve(true);
export const rememberQuoteSave = (result: Promise<boolean>) => { saved = result; };
export const getQuoteSave = () => saved;
