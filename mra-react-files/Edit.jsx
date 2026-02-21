import AppLayout from '@/Layouts/AppLayout'
import { useForm } from '@inertiajs/react'
import { motion } from 'framer-motion'

const inputStyle = {
    width: '100%', background: 'var(--elevated)', border: '1px solid var(--border)',
    borderRadius: 9, padding: '10px 14px', fontSize: 13, color: 'var(--text)',
    outline: 'none', transition: 'border-color 0.2s', fontFamily: 'var(--font-body)',
}

export default function Edit({ user }) {
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name,
        email: user.email,
    })

    function submit(e) {
        e.preventDefault()
        patch(route('profile.update'))
    }

    return (
        <AppLayout subtitle="Cuenta" title="Mi Perfil">
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 28 }}>

                    {/* Avatar header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, paddingBottom: 24, borderBottom: '1px solid var(--border)' }}>
                        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: 'white', flexShrink: 0 }}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{user.name}</p>
                            <p style={{ fontSize: 12, color: 'var(--text-3)' }}>{user.email}</p>
                            {user.role === 'admin' && (
                                <span style={{ display: 'inline-block', marginTop: 6, fontSize: 10, fontWeight: 700, letterSpacing: '0.8px', color: 'var(--amber)', background: 'var(--amber-dim)', padding: '2px 8px', borderRadius: 4, border: '1px solid rgba(247,107,21,0.2)' }}>
                                    ADMINISTRADOR
                                </span>
                            )}
                        </div>
                    </div>

                    <form onSubmit={submit}>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>Nombre completo</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                                style={inputStyle}
                                onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                            {errors.name && <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 5 }}>{errors.name}</p>}
                        </div>

                        <div style={{ marginBottom: 28 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>Correo electrónico</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)}
                                style={inputStyle}
                                onFocus={e => e.target.style.borderColor = 'var(--border-md)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                            {errors.email && <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 5 }}>{errors.email}</p>}
                        </div>

                        <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                            <a href={route('dashboard')}
                                style={{ padding: '8px 18px', background: 'transparent', border: '1px solid var(--border)', borderRadius: 9, fontSize: 13, fontWeight: 500, color: 'var(--text-2)', cursor: 'pointer', transition: 'all 0.15s' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'var(--elevated)'; e.currentTarget.style.color = 'var(--text)' }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-2)' }}>
                                Cancelar
                            </a>
                            <button type="submit" disabled={processing}
                                style={{ padding: '8px 20px', background: processing ? 'rgba(229,72,77,0.5)' : 'var(--red)', color: 'white', border: 'none', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer', transition: 'opacity 0.15s', fontFamily: 'var(--font-body)' }}>
                                {processing ? 'Guardando...' : 'Guardar cambios'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AppLayout>
    )
}
