'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'eschen11-karte-laden'

// Lagekarte von liveTour (map.livetour.ch, seit 2026-12-02 statt Atlist).
// Geladen erst nach Klick auf «Karte laden»; die Wahl merkt sich der Browser.
const KARTEN_URL = 'https://map.livetour.ch/k/eschen11'

export default function Lagekarte() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === '1') setLoaded(true)
    } catch {
      // localStorage nicht verfügbar: Karte bleibt bis zum Klick ausgeblendet
    }
  }, [])

  function loadMap() {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Auswahl kann nicht gespeichert werden, Karte wird trotzdem geladen
    }
    setLoaded(true)
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg h-[460px] md:h-[520px]"
      style={{
        border: '1px solid rgba(82,68,52,0.08)',
        boxShadow: 'var(--shadow-soft)',
        background: loaded ? undefined : 'var(--color-card)',
      }}
    >
      {loaded ? (
        <iframe
          src={KARTEN_URL}
          allow="fullscreen"
          width="100%"
          height="100%"
          loading="lazy"
          title="Lagekarte Eschen 11, Rapperswilerstrasse 11, Eschenbach"
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
        />
      ) : (
        <div
          data-map-placeholder
          className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
        >
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              color: 'var(--color-text-core)',
              marginBottom: '0.75rem',
            }}
          >
            Interaktive Karte
          </p>
          <p
            className="max-w-md text-sm font-light leading-relaxed mb-6"
            style={{ color: 'var(--color-text-light)' }}
          >
            Die Lagekarte von liveTour wird von map.livetour.ch (bereitgestellt über Vercel, USA)
            geladen, die Kartengrundlage von swisstopo. Dabei wird Ihre IP-Adresse an diese Server
            übermittelt. Die Karte setzt keine Cookies und enthält kein Tracking. Weitere
            Informationen finden Sie in der{' '}
            <Link href="/datenschutz" style={{ color: 'var(--color-accent)' }}>
              Datenschutzerklärung
            </Link>
            .
          </p>
          <button type="button" className="btn-primary" onClick={loadMap}>
            Karte laden
          </button>
        </div>
      )}
    </div>
  )
}
