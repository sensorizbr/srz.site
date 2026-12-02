// Google Analytics 4. Carrega depois que a página fica interativa, para não pesar no desempenho.
// O ID fica em SITE.gaId (lib/site.ts). Eventos próprios: lib/analytics.ts.
import Script from 'next/script';
import { SITE } from '@/lib/site';

export default function Analytics() {
  if (!SITE.gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${SITE.gaId}');`}
      </Script>
    </>
  );
}
