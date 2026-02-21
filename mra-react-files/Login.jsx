import { useForm, Link } from '@inertiajs/react'
import { motion } from 'framer-motion'

const inputStyle = {
    width: '100%', background: '#0c0f14', border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 9, padding: '10px 14px', fontSize: 13, color: '#f0f2f5',
    outline: 'none', transition: 'border-color 0.2s', fontFamily: "'DM Sans',sans-serif",
}

export default function Login({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '', password: '', remember: false,
    })

    function submit(e) {
        e.preventDefault()
        post(route('login'))
    }

    return (
        <div style={{ minHeight: '100vh', background: '#050709', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: "'DM Sans',sans-serif" }}>
            <div style={{ width: '100%', maxWidth: 400 }}>

                {/* Logo */}
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                    style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{ width: 44, height: 44, background: '#E5484D', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M2 17l10 5 10-5"/>
                            <path d="M2 12l10 5 10-5"/>
                        </svg>
                    </div>
                    <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: '#f0f2f5', marginBottom: 6 }}>
                        Mapa de Riesgo <span style={{ color: '#E5484D' }}>Atlántico</span>
                    </h1>
                    <p style={{ fontSize: 13, color: '#6b7a95' }}>Inicia sesión en tu cuenta</p>
                </motion.div>

                {/* Card */}
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }}
                    style={{ background: '#0c0f14', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 28 }}>

                    {status && (
                        <div style={{ marginBottom: 16, padding: '10px 14px', background: 'rgba(48,164,108,0.1)', border: '1px solid rgba(48,164,108,0.2)', borderRadius: 8, fontSize: 13, color: '#4ade80' }}>
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit}>
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7a95', marginBottom: 6 }}>Correo electrónico</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)}
                                placeholder="correo@ejemplo.com" style={inputStyle} autoComplete="email"
                                onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.14)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.06)'} />
                            {errors.email && <p style={{ fontSize: 12, color: '#E5484D', marginTop: 5 }}>{errors.email}</p>}
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7a95', marginBottom: 6 }}>Contraseña</label>
                            <input type="password" value={data.password} onChange={e => setData('password', e.target.value)}
                                placeholder="••••••••" style={inputStyle} autoComplete="current-password"
                                onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.14)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.06)'} />
                            {errors.password && <p style={{ fontSize: 12, color: '#E5484D', marginTop: 5 }}>{errors.password}</p>}
                        </div>

                        <button type="submit" disabled={processing}
                            style={{ width: '100%', padding: '10px', background: processing ? 'rgba(229,72,77,0.5)' : '#E5484D', color: 'white', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer', transition: 'opacity 0.15s', fontFamily: "'DM Sans',sans-serif" }}>
                            {processing ? 'Entrando...' : 'Iniciar sesión'}
                        </button>
                    </form>

                    <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />

                    <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7a95' }}>
                        ¿No tienes cuenta?{' '}
                        <Link href={route('register')}
                            style={{ color: '#f0f2f5', fontWeight: 600, transition: 'color 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#E5484D'}
                            onMouseLeave={e => e.currentTarget.style.color = '#f0f2f5'}>
                            Regístrate
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    )
}
