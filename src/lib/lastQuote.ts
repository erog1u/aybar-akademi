// Teşekkür sayfasındaki "WhatsApp açılmadıysa" bağlantısı. Kişisel veri içerdiği için
// adrese ya da tarayıcı deposuna yazılmaz; yalnız bellekte durur, sayfa yenilenince silinir.
let lastUrl = "";
export const rememberQuoteUrl = (url: string) => { lastUrl = url; };
export const getQuoteUrl = () => lastUrl;
