import landingMarkup from './landing-content.html?raw'
import { useEffect, useState } from 'react'

const CRM_LOGIN_URL = 'https://flow-commerce-theta.vercel.app/login'
const CRM_REGISTER_URL = 'https://flow-commerce-theta.vercel.app/registro'

type Notice = { title: string; message: string; actionHref?: string; actionLabel?: string }

export default function App() {
  const [notice, setNotice] = useState<Notice | null>(null)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>('a[data-flow-notice]')
      if (!link) return
      event.preventDefault()

      const kind = link.dataset.flowNotice
      const title = link.dataset.flowTitle ?? 'FlowCommerce'
      if (kind === 'legal') {
        setNotice({ title, message: `El documento de ${title.toLowerCase()} todavía está en preparación para esta versión de la landing.` })
      } else if (kind === 'addon') {
        setNotice({ title, message: 'La activación y contratación de complementos todavía no está habilitada. Puedes abrir el CRM para conocer la plataforma.', actionHref: CRM_LOGIN_URL, actionLabel: 'Abrir el CRM' })
      } else {
        setNotice({ title, message: 'La contratación y las pruebas de planes de pago todavía no están habilitadas. Puedes crear una cuenta gratis mientras se prepara esta función.', actionHref: CRM_REGISTER_URL, actionLabel: 'Crear cuenta gratis' })
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    if (!notice) return
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setNotice(null) }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [notice])

  return <>
    <div dangerouslySetInnerHTML={{ __html: landingMarkup }} />
    {notice && <div className="fixed inset-0 z-[100] grid place-items-center bg-[#172B38]/55 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setNotice(null) }}>
      <section className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="flow-notice-title">
        <button className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-[#58707D] hover:bg-[#F1F5F9]" type="button" aria-label="Cerrar aviso" onClick={() => setNotice(null)}><span className="material-symbols-outlined">close</span></button>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#D9EAD7] text-[#4B8D4B]"><span className="material-symbols-outlined">info</span></span>
        <h2 id="flow-notice-title" className="mt-5 text-xl font-bold text-[#243C4C]">{notice.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#526875]">{notice.message}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {notice.actionHref && <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1F609C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#243C4C]" href={notice.actionHref}>{notice.actionLabel}<span className="material-symbols-outlined text-lg">arrow_forward</span></a>}
          <button className="min-h-11 rounded-lg border border-[#D8E1E7] px-5 py-2.5 text-sm font-semibold text-[#243C4C] hover:bg-[#F8FAFC]" type="button" onClick={() => setNotice(null)}>Volver a la landing</button>
        </div>
      </section>
    </div>}
  </>
}
