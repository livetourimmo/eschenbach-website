import { STATISTIK_KEY } from '@/lib/statistik'

// Google-Tag im Einwilligungsmodus (Consent Mode v2). Es steht immer im <head>,
// damit Google es findet. Standard ist für alle Speicherarten 'denied': ohne
// Zustimmung setzt Google keine Cookies und sendet nur cookielose Signale.
// Ein früher gespeicherter Entscheid wird sofort übernommen; spätere
// Änderungen meldet components/Statistik.tsx. Werbefunktionen bleiben aus.
// Liegt schon ein Entscheid vor, markiert das Skript <html data-statistik>,
// damit das Banner (components/StatistikBanner.tsx) gar nicht erst erscheint.
export default function GoogleTag() {
  const messId = process.env.NEXT_PUBLIC_GA_ID
  if (!messId) return null

  const einrichten = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var statistik = false;
try {
  var entscheid = localStorage.getItem(${JSON.stringify(STATISTIK_KEY)});
  statistik = entscheid === 'ja';
  if (entscheid === 'ja' || entscheid === 'nein') document.documentElement.setAttribute('data-statistik', 'entschieden');
} catch (e) {}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: statistik ? 'granted' : 'denied',
  wait_for_update: 500
});
gtag('js', new Date());
gtag('config', '${messId}');`

  return (
    <>
      <script id="google-tag-einwilligung" dangerouslySetInnerHTML={{ __html: einrichten }} />
      {/* gtag.js erst nach dem Laden der Seite (googleTagNachladen unten). */}
      <script id="google-tag-laden" dangerouslySetInnerHTML={{ __html: googleTagNachladen(`https://www.googletagmanager.com/gtag/js?id=${messId}`) }} />
    </>
  )
}

/**
 * Laedt gtag.js erst nach dem load-Ereignis, sobald der Browser Zeit hat
 * (spaetestens nach 2 s). So konkurriert der Tag (~180 KB) nicht mit dem
 * Startbild. Die Einwilligung (Consent Mode v2) ist vorher schon gesetzt; alle
 * gtag-Befehle warten bis dahin in dataLayer. Entscheid 2026-12-02.
 */
function googleTagNachladen(quelle: string): string {
  const url = JSON.stringify(quelle).replace(/</g, "\\u003c");
  return (
    "(function(){function l(){var s=document.createElement(\"script\");s.async=true;s.src=" +
    url +
    ";document.head.appendChild(s)}function w(){\"requestIdleCallback\"in window?requestIdleCallback(l,{timeout:2000}):setTimeout(l,1)}" +
    "document.readyState===\"complete\"?w():addEventListener(\"load\",w,{once:true})})();"
  );
}
