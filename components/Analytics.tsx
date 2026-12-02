// Google Analytics 4 com Consent Mode v2. Carrega depois que a página fica interativa.
// Começa SEM gravar cookies (analytics_storage negado). Quem já aceitou antes é reconhecido na hora.
// O ID fica em SITE.gaId (lib/site.ts). Eventos próprios: lib/analytics.ts e components/Medicao.tsx.
import Script from 'next/script';
import { SITE } from '@/lib/site';
import { CHAVE_COOKIES } from '@/lib/consentimento';

export default function Analytics() {
  if (!SITE.gaId) return null;
  const inicio =
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;` +
    `gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});` +
    `try{if(localStorage.getItem('${CHAVE_COOKIES}')==='aceito')gtag('consent','update',{analytics_storage:'granted'});}catch(e){}` +
    `gtag('js',new Date());gtag('config','${SITE.gaId}');`;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">{inicio}</Script>
    </>
  );
}
