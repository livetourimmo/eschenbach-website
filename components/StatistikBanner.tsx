'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  EINSTELLUNGEN_EVENT,
  gaAktiv,
  statistikSpeichern,
  type StatistikEntscheid,
} from '@/lib/statistik'

// Fragt einmal nach der Statistik (Google Analytics). Beide Knöpfe sind
// gleichwertig; über «Datenschutz-Einstellungen» in der Fusszeile erscheint
// der Hinweis erneut.
//
// Das Banner steht schon im ausgelieferten HTML (Ladezeit: es erscheint mit dem
// ersten Bild statt erst nach allen Skripten). Wer schon entschieden hat, sieht
// es nicht: das Inline-Skript in components/GoogleTag.tsx setzt dann
// <html data-statistik="entschieden">, und globals.css blendet es aus.
export default function StatistikBanner() {
  // 'start': wie ausgeliefert (CSS entscheidet), 'offen': über die
  // Datenschutz-Einstellungen geöffnet, 'zu': entschieden.
  const [zustand, setZustand] = useState<'start' | 'offen' | 'zu'>('start')

  useEffect(() => {
    if (!gaAktiv) return
    const oeffnen = () => setZustand('offen')
    window.addEventListener(EINSTELLUNGEN_EVENT, oeffnen)
    return () => window.removeEventListener(EINSTELLUNGEN_EVENT, oeffnen)
  }, [])

  function entscheiden(wert: StatistikEntscheid) {
    statistikSpeichern(wert)
    document.documentElement.setAttribute('data-statistik', 'entschieden')
    setZustand('zu')
  }

  if (!gaAktiv || zustand === 'zu') return null

  return (
    <aside
      aria-label="Datenschutz-Einstellungen"
      className={`fixed inset-x-0 bottom-0 z-50 p-4 md:p-6 ${zustand === 'start' ? 'statistik-banner' : ''}`}
    >
      <div
        className="mx-auto max-w-4xl rounded-lg p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
        style={{
          background: 'var(--color-card)',
          border: '1px solid rgba(82,68,52,0.12)',
          boxShadow: 'var(--shadow-medium)',
          color: 'var(--color-text-core)',
        }}
      >
        <p className="text-sm leading-relaxed" style={{ fontWeight: 300 }}>
          Für die Besucherstatistik nutzen wir Google Analytics im Einwilligungsmodus. Ohne Ihre
          Zustimmung setzt Google keine Cookies und erhält nur cookielose Signale. Mit «Statistik
          erlauben» darf Google Analytics Cookies setzen. Ihre Wahl können Sie jederzeit über
          «Datenschutz-Einstellungen» in der Fusszeile ändern. Mehr in der{' '}
          <Link href="/datenschutz" className="underline underline-offset-4">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <div className="flex shrink-0 flex-col sm:flex-row gap-3">
          <button type="button" className="btn-primary justify-center" onClick={() => entscheiden('ja')}>
            Statistik erlauben
          </button>
          <button type="button" className="btn-primary justify-center" onClick={() => entscheiden('nein')}>
            Ablehnen
          </button>
        </div>
      </div>
    </aside>
  )
}
