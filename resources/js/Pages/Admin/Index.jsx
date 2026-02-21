import AppLayout from '@/Layouts/AppLayout'
import { router, usePage } from '@inertiajs/react'
import { motion } from 'framer-motion'

export default function AdminIndex({ users, totalUsers, totalIncidents, admins }) {
    const { auth } = usePage().props

    function deleteUser(id, name) {
        if (confirm(`¿Eliminar al usuario "${name}" y todos sus reportes?`)) {
            router.delete(route('admin.users.destroy', id))
        }
    }

    function toggleRole(id) {
        if (confirm('¿Cambiar el rol de este usuario?')) {
            router.patch(route('admin.users.toggle', id))
        }
    }

    return (
        <AppLayout subtitle="Administración" title="Gestión de Usuarios">

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
                {[
                    { label: 'Total usuarios',   val: totalUsers,     color: '#60a5fa', top: '#3B82F6' },
                    { label: 'Total incidentes', val: totalIncidents, color: '#f87171', top: '#E5484D' },
                    { label: 'Administradores',  val: admins,         color: '#fbbf24', top: '#F76B15' },
                ].map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.07 }}
                        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: `3px solid ${s.top}`, borderRadius: 14, padding: '20px 24px' }}>
                        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>{s.label}</p>
                        <p style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</p>
                    </motion.div>
                ))}
            </div>

            {/* Table */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.22 }}
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Usuarios registrados</p>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', background: 'var(--elevated)', padding: '3px 10px', borderRadius: 6, border: '1px solid var(--border)' }}>
                        {totalUsers} usuarios
                    </span>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                            {['Usuario', 'Email', 'Rol', 'Reportes', 'Registro', 'Acciones'].map(h => (
                                <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 10, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, i) => (
                            <motion.tr key={user.id}
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 + i * 0.04 }}
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.12s' }}
                                onMouseEnter={e => e.currentTarget.style.background = 'var(--elevated)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>

                                <td style={{ padding: '14px 18px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: user.role === 'admin' ? 'rgba(247,107,21,0.12)' : 'var(--elevated)', border: `1px solid ${user.role === 'admin' ? 'rgba(247,107,21,0.3)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: user.role === 'admin' ? 'var(--amber)' : 'var(--text-2)', flexShrink: 0 }}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{user.name}</p>
                                            {user.id === auth.user?.id && <p style={{ fontSize: 10, color: 'var(--text-3)' }}>Tú</p>}
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '14px 18px', fontSize: 12, color: 'var(--text-2)' }}>{user.email}</td>
                                <td style={{ padding: '14px 18px' }}>
                                    <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, color: user.role === 'admin' ? 'var(--amber)' : 'var(--text-2)', background: user.role === 'admin' ? 'var(--amber-dim)' : 'var(--elevated)', border: `1px solid ${user.role === 'admin' ? 'rgba(247,107,21,0.25)' : 'var(--border)'}` }}>
                                        {user.role === 'admin' ? 'Admin' : 'Usuario'}
                                    </span>
                                </td>
                                <td style={{ padding: '14px 18px', fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>
                                    {user.incidents_count}
                                </td>
                                <td style={{ padding: '14px 18px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-3)' }}>
                                    {new Date(user.created_at).toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                </td>
                                <td style={{ padding: '14px 18px' }}>
                                    {user.id !== auth.user?.id ? (
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button onClick={() => toggleRole(user.id)}
                                                style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', border: '1px solid', transition: 'opacity 0.15s', background: user.role === 'admin' ? 'var(--amber-dim)' : 'var(--elevated)', color: user.role === 'admin' ? 'var(--amber)' : 'var(--text-2)', borderColor: user.role === 'admin' ? 'rgba(247,107,21,0.25)' : 'var(--border)', fontFamily: 'var(--font-body)' }}
                                                onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                                                {user.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}
                                            </button>
                                            <button onClick={() => deleteUser(user.id, user.name)}
                                                style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid var(--red-glow)', transition: 'background 0.15s', fontFamily: 'var(--font-body)' }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(229,72,77,0.18)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'var(--red-dim)'}>
                                                Eliminar
                                            </button>
                                        </div>
                                    ) : (
                                        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>—</span>
                                    )}
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </AppLayout>
    )
}
