import { Link, usePage, router } from '@inertiajs/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const NAV = [
    { key: 'dashboard',        label: 'Dashboard' },
    { key: 'incidents.map',    label: 'Mapa' },
    { key: 'incidents.panel',  label: 'Panel de Riesgo' },
    { key: 'incidents.index',  label: 'Reportes' },
]

function NavLink({ href, active, children }) {
    const [hovered, setHovered] = useState(false)
    return (
        <Link href={href}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: '5px 12px', borderRadius: 6, fontSize: 13, fontWeight: 500,
                color: active || hovered ? 'var(--text)' : 'var(--text-2)',
                background: active ? 'var(--elevated)' : hovered ? 'var(--hover)' : 'transparent',
                transition: 'all 0.15s', whiteSpace: 'nowrap',
            }}>
            {children}
        </Link>
    )
}

function DropItem({ href, onClick, amber, children }) {
    const [hovered, setHovered] = useState(false)
    return (
        <Link href={href} onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: 'block', padding: '8px 12px', fontSize: 13, borderRadius: 7,
                color: amber ? 'var(--amber)' : hovered ? 'var(--text)' : 'var(--text-2)',
                background: hovered ? (amber ? 'var(--amber-dim)' : 'var(--elevated)') : 'transparent',
                transition: 'all 0.12s',
            }}>
            {children}
        </Link>
    )
}

export default function AppLayout({ children, title, subtitle }) {
    const { auth, flash } = usePage().props
    const [menuOpen, setMenuOpen] = useState(false)
    const [flashMsg, setFlashMsg] = useState(null)
    const currentPath = window.location.pathname

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setFlashMsg(flash)
            const t = setTimeout(() => setFlashMsg(null), 4000)
            return () => clearTimeout(t)
        }
    }, [flash])

    const isActive = (key) => {
        try { return currentPath === route(key) } catch { return false }
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

            {/* Navbar */}
            <nav style={{
                position: 'sticky', top: 0, zIndex: 100,
                background: 'rgba(5,7,9,0.88)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border)',
            }}>
                <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', height: 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>

                    {/* Logo + links */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexShrink: 0 }}>
                        <Link href={route('dashboard')} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                            <div style={{ width: 27, height: 27, background: 'var(--red)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                                    <path d="M2 17l10 5 10-5"/>
                                    <path d="M2 12l10 5 10-5"/>
                                </svg>
                            </div>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.3px' }}>
                                MRA <span style={{ color: 'var(--red)' }}>Atlántico</span>
                            </span>
                        </Link>

                        <div style={{ display: 'flex', gap: 2 }}>
                            {NAV.map(n => (
                                <NavLink key={n.key} href={route(n.key)} active={isActive(n.key)}>
                                    {n.label}
                                </NavLink>
                            ))}
                            {auth.user?.isAdmin && (
                                <NavLink href={route('admin.index')} active={isActive('admin.index')}>
                                    <span style={{ color: 'var(--amber)' }}>Administración</span>
                                </NavLink>
                            )}
                        </div>
                    </div>

                    {/* Right */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                        <Link href={route('incidents.create')}
                            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--red)', color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 600, transition: 'opacity 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.opacity = '0.82'}
                            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                            </svg>
                            Reportar
                        </Link>

                        {/* User dropdown */}
                        <div style={{ position: 'relative' }}>
                            <button onClick={() => setMenuOpen(v => !v)}
                                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px 4px 4px', background: 'var(--elevated)', border: '1px solid var(--border)', borderRadius: 9, cursor: 'pointer', transition: 'border-color 0.15s' }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-md)'}
                                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                                <div style={{ width: 27, height: 27, borderRadius: '50%', background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'white' }}>
                                    {auth.user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{auth.user?.name}</span>
                                {auth.user?.isAdmin && (
                                    <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.5px', color: 'var(--amber)', background: 'var(--amber-dim)', padding: '2px 6px', borderRadius: 4 }}>ADMIN</span>
                                )}
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2.5" strokeLinecap="round">
                                    <polyline points="6 9 12 15 18 9"/>
                                </svg>
                            </button>

                            <AnimatePresence>
                                {menuOpen && (
                                    <>
                                        <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={() => setMenuOpen(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                            transition={{ duration: 0.14, ease: 'easeOut' }}
                                            style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', background: 'var(--surface)', border: '1px solid var(--border-md)', borderRadius: 12, padding: 5, minWidth: 190, zIndex: 50, boxShadow: '0 20px 60px rgba(0,0,0,0.7)' }}>
                                            <DropItem href={route('profile.edit')} onClick={() => setMenuOpen(false)}>Mi perfil</DropItem>
                                            {auth.user?.isAdmin && (
                                                <DropItem href={route('admin.index')} onClick={() => setMenuOpen(false)} amber>Administración</DropItem>
                                            )}
                                            <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
                                            <button onClick={() => router.post(route('logout'))}
                                                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 13, color: 'var(--red)', background: 'transparent', border: 'none', borderRadius: 7, cursor: 'pointer', transition: 'background 0.12s', fontFamily: 'var(--font-body)' }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'var(--red-dim)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                Cerrar sesión
                                            </button>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Page header */}
            {(title || subtitle) && (
                <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px' }}>
                    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 0' }}>
                        {subtitle && <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>{subtitle}</p>}
                        {title && <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>{title}</h1>}
                    </div>
                </div>
            )}

            {/* Flash messages */}
            <AnimatePresence>
                {flashMsg?.success && (
                    <motion.div key="ok"
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                        style={{ position: 'fixed', top: 66, right: 20, zIndex: 200, background: 'rgba(48,164,108,0.12)', border: '1px solid rgba(48,164,108,0.25)', color: '#4ade80', padding: '10px 16px', borderRadius: 9, fontSize: 13, fontWeight: 500, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                        {flashMsg.success}
                    </motion.div>
                )}
                {flashMsg?.error && (
                    <motion.div key="err"
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                        style={{ position: 'fixed', top: 66, right: 20, zIndex: 200, background: 'var(--red-dim)', border: '1px solid var(--red-glow)', color: 'var(--red)', padding: '10px 16px', borderRadius: 9, fontSize: 13, fontWeight: 500, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                        {flashMsg.error}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main content */}
            <main style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 24px' }}>
                {children}
            </main>
        </div>
    )
}
