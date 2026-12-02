// Lagekarte von liveTour (map.livetour.ch, seit 2026-12-02 statt Atlist).
// Laedt direkt ohne Klick (Auftrag Kushtrim 2026-12-02): eigener Dienst von
// liveTour ohne Cookies und Tracking, Kartenkacheln von swisstopo.
const KARTEN_URL = 'https://map.livetour.ch/k/eschen11'

export default function Lagekarte() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-lg h-[460px] md:h-[520px]"
      style={{
        border: '1px solid rgba(82,68,52,0.08)',
        boxShadow: 'var(--shadow-soft)',
      }}
    >
      <iframe
        src={KARTEN_URL}
        allow="fullscreen"
        width="100%"
        height="100%"
        loading="lazy"
        title="Lagekarte Eschen 11, Rapperswilerstrasse 11, Eschenbach"
        style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
      />
    </div>
  )
}
