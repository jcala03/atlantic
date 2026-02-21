import AppLayout from '@/Layouts/AppLayout'
import { useForm, Link } from '@inertiajs/react'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

const TIPOS = [
    { value: 'homicidio',         label: 'Homicidio' },
    { value: 'rina',              label: 'Riña' },
    { value: 'robo_vehiculo',     label: 'Robo de vehículo' },
    { value: 'hurto_persona',     label: 'Hurto a persona' },
    { value: 'emergencia_medica', label: 'Emergencia médica' },
]

const inputStyle = {
    width: '100%', background: 'var(--elevated)', border: '1px solid var(--border)',
    borderRadius: 9, padding: '10px 14px', fontSize: 13, color: 'var(--text)',
    outline: 'none', transition: 'border-color 0.2s', fontFamily: 'var(--font-body)',
}

function Field({ label, error, children }) {
    return (
        <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6, letterSpacing: '0.2px' }}>
                {label}
            </label>
            {children}
            {error && <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 5 }}>{error}</p>}
        </div>
    )
}

export default function Create() {
    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const mapInstance = useRef(null)

    const { data, setData, post, processing, errors } = useForm({
        type: '', description: '', latitude: '', longitude: '', occurred_at: '',
    })

    useEffect(() => {
        let map
        import('leaflet').then(({ default: L }) => {
            if (mapInstance.current) return
            map = L.map(mapRef.current).setView([10.9639, -74.7964], 13)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map)
            mapInstance.current = map

            map.on('click', function(e) {
                const lat = e.latlng.lat.toFixed(7)
                const lng = e.latlng.lng.toFixed(7)
                setData(d => ({ ...d, latitude: lat, longitude: lng }))
                if (markerRef.current) map.removeLayer(markerRef.current)
                markerRef.current = L.circleMarker([e.latlng.lat, e.latlng.lng], {
                    radius: 8, fillColor: '#E5484D', color: '#fff', weight: 2, fillOpacity: 1
                }).addTo(map).bindPopup('Ubicación seleccionada').openPopup()
            })
        })
        return () => { if (map) map.remove(); mapInstance.current = null }
    }, [])

    function submit(e) {
        e.preventDefault()
        post(route('incidents.store'))
    }

    return (
        <AppLayout subtitle="Reportes" title="Nuevo Reporte de Incidente">
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 28 }}>

                    <form onSubmit={submit}>

                        <Field label="Tipo de incidente" error={errors.type}>
                            <select value={data.type} onChange={e => setData('type', e.target.value)}
                                style={{ ...inputStyle, cursor: 'pointer' }}
                                onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'}>
                                <option value="">Seleccionar tipo...</option>
                                {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                            </select>
                        </Field>

                        <Field label="Descripción" error={errors.description}>
                            <textarea value={data.description} onChange={e => setData('description', e.target.value)}
                                placeholder="Describe detalladamente el incidente..."
                                rows={4} style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                                onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                        </Field>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            <Field label="Latitud" error={errors.latitude}>
                                <input type="number" step="0.0000001" placeholder="10.9639"
                                    value={data.latitude} onChange={e => setData('latitude', e.target.value)}
                                    style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                    onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                            </Field>
                            <Field label="Longitud" error={errors.longitude}>
                                <input type="number" step="0.0000001" placeholder="-74.7964"
                                    value={data.longitude} onChange={e => setData('longitude', e.target.value)}
                                    style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                    onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                            </Field>
                        </div>

                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>
                                Seleccionar ubicación en el mapa
                            </label>
                            <p style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8 }}>
                                Haz clic en el mapa para llenar las coordenadas automáticamente.
                            </p>
                            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
                            <div ref={mapRef} style={{ height: 280, borderRadius: 10, border: '1px solid var(--border)', overflow: 'hidden' }} />
                        </div>

                        <Field label="Fecha y hora del incidente" error={errors.occurred_at}>
                            <input type="datetime-local" value={data.occurred_at}
                                onChange={e => setData('occurred_at', e.target.value)}
                                style={{ ...inputStyle, colorScheme: 'dark' }}
                                onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                        </Field>

                        <div style={{ height: 1, background: 'var(--border)', margin: '24px 0 20px' }} />

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                            <Link href={route('incidents.index')}
                                style={{ padding: '8px 18px', background: 'transparent', border: '1px solid var(--border)', borderRadius: 9, fontSize: 13, fontWeight: 500, color: 'var(--text-2)', transition: 'all 0.15s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'var(--elevated)'; e.currentTarget.style.color = 'var(--text)' }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}>
                                Cancelar
                            </Link>
                            <button type="submit" disabled={processing}
                                style={{ padding: '8px 20px', background: processing ? 'rgba(229,72,77,0.5)' : 'var(--red)', color: 'white', border: 'none', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer', transition: 'opacity 0.15s' }}>
                                {processing ? 'Enviando...' : 'Enviar reporte'}
                            </button>
                        </div>

                    </form>
                </motion.div>
            </div>
        </AppLayout>
    )
}
