import AppLayout from '@/Layouts/AppLayout'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const COLORES = {
    homicidio:         { fill: '#f87171', label: 'Homicidio' },
    rina:              { fill: '#fb923c', label: 'Riña' },
    robo_vehiculo:     { fill: '#fbbf24', label: 'Robo Vehículo' },
    hurto_persona:     { fill: '#c084fc', label: 'Hurto Persona' },
    emergencia_medica: { fill: '#60a5fa', label: 'Emergencia Médica' },
}

export default function Map({ incidents }) {
    const mapRef = useRef(null)
    const mapInstance = useRef(null)

    useEffect(() => {
        let map
        import('leaflet').then(({ default: L }) => {
            if (mapInstance.current) return
            map = L.map(mapRef.current, { zoomControl: false }).setView([10.9639, -74.7964], 13)
            L.control.zoom({ position: 'bottomright' }).addTo(map)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map)
            mapInstance.current = map

            const markers = []
            incidents.forEach(inc => {
                const cfg = COLORES[inc.type] || { fill: '#7a8fa8', label: inc.type }
                const fecha = new Date(inc.occurred_at).toLocaleDateString('es-CO', {
                    day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })
                const m = L.circleMarker([inc.latitude, inc.longitude], {
                    radius: 9, fillColor: cfg.fill, color: 'rgba(0,0,0,0.5)', weight: 1.5, fillOpacity: 0.92
                })
                m.bindPopup(`
                    <div style="font-family:'DM Sans',sans-serif;min-width:210px;padding:4px 2px;">
                        <p style="font-size:10px;font-weight:600;color:#6b7a95;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">${cfg.label}</p>
                        <p style="font-size:13px;color:#f0f2f5;margin-bottom:8px;line-height:1.5;">${inc.description}</p>
                        <p style="font-size:11px;color:#323d52;font-family:'DM Mono',monospace;">${fecha}</p>
                    </div>`, { maxWidth: 280 })
                m.addTo(map)
                markers.push(m)
            })

            if (markers.length > 0) {
                map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2))
            }
        })
        return () => { if (map) { map.remove(); mapInstance.current = null } }
    }, [])

    return (
        <AppLayout subtitle="Visualización" title="Mapa de Incidentes">

            {/* Legend bar */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginBottom: 14, padding: '11px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Leyenda</span>
                {Object.entries(COLORES).map(([key, val]) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 9, height: 9, borderRadius: '50%', background: val.fill, flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{val.label}</span>
                    </div>
                ))}
                <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                    {incidents.length} punto(s)
                </span>
            </motion.div>

            {/* Map */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.1 }}
                style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
                <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
                <div ref={mapRef} style={{ height: 620, width: '100%' }} />
            </motion.div>

        </AppLayout>
    )
}
