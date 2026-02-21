import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/react'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const RC = {
    gray:   { text: '#6b7a95', bg: 'rgba(107,122,149,0.10)', border: 'rgba(107,122,149,0.2)' },
    green:  { text: '#4ade80', bg: 'rgba(74,222,128,0.08)',  border: 'rgba(74,222,128,0.2)' },
    yellow: { text: '#fbbf24', bg: 'rgba(251,191,36,0.08)',  border: 'rgba(251,191,36,0.2)' },
    orange: { text: '#fb923c', bg: 'rgba(251,146,60,0.08)',  border: 'rgba(251,146,60,0.2)' },
    red:    { text: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.2)' },
}

const TYPE_COLORS = {
    homicidio: '#f87171', rina: '#fb923c', robo_vehiculo: '#fbbf24',
    hurto_persona: '#c084fc', emergencia_medica: '#60a5fa',
}

const TYPE_LABELS = {
    homicidio: 'Homicidio', rina: 'Riña', robo_vehiculo: 'Robo Vehículo',
    hurto_persona: 'Hurto Persona', emergencia_medica: 'Emergencia Médica',
}

export default function Panel({ stats, ultimos, incidents }) {
    const mapRef = useRef(null)
    const mapInstance = useRef(null)
    const rc = RC[stats.color] || RC.gray

    useEffect(() => {
        let map
        import('leaflet').then(({ default: L }) => {
            if (mapInstance.current) return
            map = L.map(mapRef.current, { zoomControl: false }).setView([10.9639, -74.7964], 12)
            L.control.zoom({ position: 'bottomright' }).addTo(map)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map)
            mapInstance.current = map

            const ms = []
            incidents.forEach(inc => {
                const color = TYPE_COLORS[inc.type] || '#7a8fa8'
                const m = L.circleMarker([inc.latitude, inc.longitude], {
                    radius: 7, fillColor: color, color: 'rgba(0,0,0,0.4)', weight: 1, fillOpacity: 0.9
                }).addTo(map)
                ms.push(m)
            })
            if (ms.length > 0) map.fitBounds(L.featureGroup(ms).getBounds().pad(0.2))
        })
        return () => { if (map) { map.remove(); mapInstance.current = null } }
    }, [])

    const STAT_ROWS = [
        { label: 'Homicidios',      val: stats.h,  color: '#f87171', mult: 5  },
        { label: 'Robos vehículo',  val: stats.rv, color: '#fbbf24', mult: 3  },
        { label: 'Riñas',           val: stats.r,  color: '#fb923c', mult: 2  },
        { label: 'Hurtos persona',  val: stats.hp, color: '#c084fc', mult: null },
        { label: 'Emergencias',     val: stats.em, color: '#60a5fa', mult: null },
    ]

    return (
        <AppLayout subtitle="Análisis" title="Panel de Riesgo">

            {/* Top row: IR + formula + scale */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>

                {/* IR Score */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                    style={{ background: 'var(--surface)', border: `1px solid ${rc.border}`, borderTop: `3px solid ${rc.text}`, borderRadius: 14, padding: '22px 24px' }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 14 }}>Índice de Riesgo</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 64, fontWeight: 800, lineHeight: 1, color: rc.text, marginBottom: 14 }}>{stats.ir}</p>
                    <span style={{ display: 'inline-block', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, color: rc.text, background: rc.bg, border: `1px solid ${rc.border}` }}>
                        Riesgo {stats.nivel}
                    </span>
                </motion.div>

                {/* Formula */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.07 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px' }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 16 }}>Cálculo del índice</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {[['Homicidios × 5', stats.h, 5, '#f87171'], ['Robos vehículo × 3', stats.rv, 3, '#fbbf24'], ['Riñas × 2', stats.r, 2, '#fb923c']].map(([label, val, mult, color]) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{label}</span>
                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color }}>{val} × {mult} = {val * mult}</span>
                            </div>
                        ))}
                        <div style={{ height: 1, background: 'var(--border)', margin: '2px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Total IR</span>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: rc.text }}>{stats.ir}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Level scale */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.14 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px' }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 16 }}>Escala de niveles</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {[['0–10','Bajo','green'],['11–30','Medio','yellow'],['31–60','Alto','orange'],['+60','Crítico','red']].map(([range, label, color]) => {
                            const c = RC[color]
                            const active = stats.nivel === label
                            return (
                                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)', width: 38, flexShrink: 0 }}>{range}</span>
                                    <div style={{ flex: 1, height: 4, borderRadius: 2, background: active ? c.text : 'var(--elevated)', transition: 'background 0.3s' }} />
                                    <span style={{ fontSize: 12, fontWeight: active ? 700 : 400, color: active ? c.text : 'var(--text-3)', width: 50, textAlign: 'right' }}>{label}</span>
                                </div>
                            )
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Type counts */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginBottom: 12 }}>
                {STAT_ROWS.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 + i * 0.06 }}
                        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: `2px solid ${s.color}`, borderRadius: 12, padding: '16px 18px', transition: 'transform 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                        <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: s.color, lineHeight: 1, marginBottom: 6 }}>{s.val}</p>
                        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{s.label}</p>
                        {s.mult && <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-3)', marginTop: 4 }}>× {s.mult} = {s.val * s.mult} pts</p>}
                    </motion.div>
                ))}
            </div>

            {/* Map + Last incidents */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 12 }}>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.35 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Distribución geográfica</p>
                    </div>
                    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
                    <div ref={mapRef} style={{ height: 380 }} />
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.42 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Últimos reportes</p>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {ultimos.length === 0 ? (
                            <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>Sin reportes.</div>
                        ) : ultimos.map(inc => {
                            const color = TYPE_COLORS[inc.type] || '#7a8fa8'
                            const label = TYPE_LABELS[inc.type] || inc.type
                            return (
                                <div key={inc.id}
                                    style={{ padding: '13px 18px', borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', gap: 12, transition: 'background 0.12s', cursor: 'default' }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'var(--elevated)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                    <div style={{ width: 3, borderRadius: 2, background: color, flexShrink: 0, margin: '2px 0' }} />
                                    <div style={{ minWidth: 0 }}>
                                        <p style={{ fontSize: 12, fontWeight: 600, color, marginBottom: 3 }}>{label}</p>
                                        <p style={{ fontSize: 12, color: 'var(--text-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 4 }}>
                                            {inc.description.length > 52 ? inc.description.slice(0, 52) + '…' : inc.description}
                                        </p>
                                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)' }}>
                                            {new Date(inc.occurred_at).toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' })} · {inc.user?.name}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div style={{ padding: '12px 18px', borderTop: '1px solid var(--border)' }}>
                        <Link href={route('incidents.index')}
                            style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 4, transition: 'color 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}>
                            Ver todos los reportes
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                        </Link>
                    </div>
                </motion.div>
            </div>

        </AppLayout>
    )
}
