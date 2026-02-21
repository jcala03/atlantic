import AppLayout from '@/Layouts/AppLayout'
import { Link, router, usePage } from '@inertiajs/react'
import { motion } from 'framer-motion'

const TIPOS = {
    homicidio:         { label: 'Homicidio',        color: '#f87171', bg: 'rgba(248,113,113,0.10)', border: 'rgba(248,113,113,0.2)' },
    rina:              { label: 'Riña',              color: '#fb923c', bg: 'rgba(251,146,60,0.10)',  border: 'rgba(251,146,60,0.2)' },
    robo_vehiculo:     { label: 'Robo Vehículo',     color: '#fbbf24', bg: 'rgba(251,191,36,0.10)',  border: 'rgba(251,191,36,0.2)' },
    hurto_persona:     { label: 'Hurto Persona',     color: '#c084fc', bg: 'rgba(192,132,252,0.10)', border: 'rgba(192,132,252,0.2)' },
    emergencia_medica: { label: 'Emergencia Médica', color: '#60a5fa', bg: 'rgba(96,165,250,0.10)',  border: 'rgba(96,165,250,0.2)' },
}

function Badge({ type }) {
    const t = TIPOS[type] || { label: type, color: 'var(--text-2)', bg: 'var(--elevated)', border: 'var(--border)' }
    return (
        <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, color: t.color, background: t.bg, border: `1px solid ${t.border}`, whiteSpace: 'nowrap' }}>
            {t.label}
        </span>
    )
}

function shareWhatsApp(inc) {
    const t = TIPOS[inc.type]?.label || inc.type
    const msg = encodeURIComponent(
        `*Incidente reportado — Barranquilla*\nTipo: ${t}\nDescripción: ${inc.description}\nFecha: ${new Date(inc.occurred_at).toLocaleString('es-CO')}\nUbicación: https://maps.google.com/?q=${inc.latitude},${inc.longitude}\nMapa de Riesgo Atlántico`
    )
    window.open(`https://wa.me/?text=${msg}`, '_blank')
}

export default function Index({ incidents }) {
    const { auth } = usePage().props

    function deleteIncident(id) {
        if (confirm('¿Eliminar este incidente?')) router.delete(route('incidents.destroy', id))
    }

    return (
        <AppLayout subtitle="Monitoreo" title="Reportes de Incidentes">

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <p style={{ fontSize: 13, color: 'var(--text-3)' }}>{incidents.total} incidente(s) registrado(s)</p>
                <Link href={route('incidents.create')}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', background: 'var(--red)', color: 'white', borderRadius: 9, fontSize: 13, fontWeight: 600, transition: 'opacity 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.82'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Reportar incidente
                </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.06 }}
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                            {['Tipo', 'Descripción', 'Reportado por', 'Fecha', 'Acciones'].map(h => (
                                <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {incidents.data.length === 0 ? (
                            <tr>
                                <td colSpan={5} style={{ padding: 56, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>
                                    No hay incidentes registrados.
                                </td>
                            </tr>
                        ) : incidents.data.map((inc, i) => (
                            <motion.tr key={inc.id}
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'var(--elevated)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                <td style={{ padding: '14px 18px' }}><Badge type={inc.type} /></td>
                                <td style={{ padding: '14px 18px', fontSize: 13, color: 'var(--text-2)', maxWidth: 280 }}>
                                    {inc.description.length > 65 ? inc.description.slice(0, 65) + '…' : inc.description}
                                </td>
                                <td style={{ padding: '14px 18px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--elevated)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--text-2)', flexShrink: 0 }}>
                                            {inc.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{inc.user?.name}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '14px 18px', fontSize: 12, color: 'var(--text-3)', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                                    {new Date(inc.occurred_at).toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </td>
                                <td style={{ padding: '14px 18px' }}>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button onClick={() => shareWhatsApp(inc)}
                                            style={{ padding: '4px 10px', background: 'rgba(48,164,108,0.1)', color: '#4ade80', border: '1px solid rgba(48,164,108,0.2)', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(48,164,108,0.18)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(48,164,108,0.1)'}>
                                            Compartir
                                        </button>
                                        {auth?.user?.isAdmin && (
                                            <button onClick={() => deleteIncident(inc.id)}
                                                style={{ padding: '4px 10px', background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid var(--red-glow)', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s' }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(229,72,77,0.18)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'var(--red-dim)'}>
                                                Eliminar
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                {incidents.last_page > 1 && (
                    <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
                        {incidents.links.map((link, i) => (
                            link.url ? (
                                <Link key={i} href={link.url}
                                    style={{ padding: '5px 11px', borderRadius: 7, fontSize: 12, fontWeight: 500, background: link.active ? 'var(--red)' : 'var(--elevated)', color: link.active ? 'white' : 'var(--text-2)', border: '1px solid var(--border)', transition: 'all 0.15s' }}
                                    dangerouslySetInnerHTML={{ __html: link.label }} />
                            ) : (
                                <span key={i} style={{ padding: '5px 11px', fontSize: 12, color: 'var(--text-3)' }} dangerouslySetInnerHTML={{ __html: link.label }} />
                            )
                        ))}
                    </div>
                )}
            </motion.div>
        </AppLayout>
    )
}
