import AppLayout from '@/Layouts/AppLayout'
import { Link, usePage } from '@inertiajs/react'
import { motion } from 'framer-motion'

const CARDS = [
    {
        key: 'incidents.map',
        label: 'Mapa de incidentes',
        desc: 'Visualización geográfica en tiempo real',
        color: '#3B82F6',
        dim: 'rgba(59,130,246,0.08)',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
            </svg>
        ),
    },
    {
        key: 'incidents.create',
        label: 'Reportar incidente',
        desc: 'Registrar nueva actividad',
        color: '#E5484D',
        dim: 'rgba(229,72,77,0.12)',
        highlight: true,
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
        ),
    },
    {
        key: 'incidents.panel',
        label: 'Panel de riesgo',
        desc: 'Índice y análisis estadístico',
        color: '#F76B15',
        dim: 'rgba(247,107,21,0.08)',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
        ),
    },
    {
        key: 'incidents.index',
        label: 'Lista de reportes',
        desc: 'Historial completo de incidentes',
        color: '#30A46C',
        dim: 'rgba(48,164,108,0.08)',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
        ),
    },
]

export default function Dashboard() {
    const { auth } = usePage().props

    return (
        <AppLayout subtitle="Sistema de Monitoreo" title="Mapa de Riesgo Atlántico">

            {/* Welcome */}
            <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
                <div>
                    <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text)' }}>
                        Bienvenido, <span style={{ color: 'var(--text)' }}>{auth.user?.name}</span>
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>Barranquilla, Atlántico — Colombia</p>
                </div>
                {auth.user?.isAdmin && (
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.8px', color: 'var(--amber)', background: 'var(--amber-dim)', padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(247,107,21,0.2)' }}>
                        ADMINISTRADOR
                    </span>
                )}
            </motion.div>

            {/* Nav cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12, marginBottom: 28 }}>
                {CARDS.map((card, i) => (
                    <motion.div key={card.key}
                        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.07 }}>
                        <Link href={route(card.key)}
                            style={{
                                display: 'block', textDecoration: 'none',
                                background: card.highlight ? card.color : 'var(--surface)',
                                border: `1px solid ${card.highlight ? 'transparent' : 'var(--border)'}`,
                                borderRadius: 14, padding: '22px 24px', transition: 'all 0.2s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 32px ${card.dim}`; if (!card.highlight) e.currentTarget.style.borderColor = 'var(--border-md)' }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; if (!card.highlight) e.currentTarget.style.borderColor = 'var(--border)' }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: card.highlight ? 'rgba(255,255,255,0.15)' : card.dim, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: card.highlight ? 'white' : card.color }}>
                                {card.icon}
                            </div>
                            <p style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: card.highlight ? 'white' : 'var(--text)', marginBottom: 5 }}>
                                {card.label}
                            </p>
                            <p style={{ fontSize: 12, color: card.highlight ? 'rgba(255,255,255,0.6)' : 'var(--text-3)' }}>
                                {card.desc}
                            </p>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Admin card */}
            {auth.user?.isAdmin && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.32 }}>
                    <Link href={route('admin.index')}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', border: '1px solid rgba(247,107,21,0.15)', borderRadius: 14, padding: '18px 24px', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(247,107,21,0.4)'; e.currentTarget.style.background = 'var(--elevated)' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(247,107,21,0.15)'; e.currentTarget.style.background = 'var(--surface)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--amber-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--amber)' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                    <circle cx="9" cy="7" r="4"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                </svg>
                            </div>
                            <div>
                                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--amber)', marginBottom: 2 }}>Panel de administración</p>
                                <p style={{ fontSize: 12, color: 'var(--text-3)' }}>Gestión de usuarios, roles y reportes del sistema</p>
                            </div>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2" strokeLinecap="round">
                            <polyline points="9 18 15 12 9 6"/>
                        </svg>
                    </Link>
                </motion.div>
            )}

        </AppLayout>
    )
}
