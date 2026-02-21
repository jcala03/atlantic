import { useForm, Link } from '@inertiajs/react'
import { motion } from 'framer-motion'

const inputStyle = {
    width: '100%', background: '#0c0f14', border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 9, padding: '10px 14px', fontSize: 13, color: '#f0f2f5',
    outline: 'none', transition: 'border-color 0.2s', fontFamily: "'DM Sans',sans-serif",
}

const FIELDS = [
    { key: 'name',                  label: 'Nombre completo',       type: 'text',     ph: 'Tu nombre completo' },
    { key: 'email',                 label: 'Correo electrónico',    type: 'email',    ph: 'correo@ejemplo.com' },
    { key: 'password',              label: 'Contraseña',            type: 'password', ph: '••••••••' },
    { key: 'password_confirmation', label: 'Confirmar contraseña',  type: 'password', ph: '••••••••' },
]

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '', email: '', password: '', password_confirmation: '',
    })

    function submit(e) {
        e.preventDefault()
        post(route('register'))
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
                        Crear cuenta
                    </h1>
                    <p style={{ fontSize: 13, color: '#6b7a95' }}>Únete al sistema de monitoreo</p>
                </motion.div>

                {/* Card */}
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }}
                    style={{ background: '#0c0f14', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 28 }}>

                    <form onSubmit={submit}>
                        {FIELDS.map((field, i) => (
                            <div key={field.key} style={{ marginBottom: i === FIELDS.length - 1 ? 24 : 16 }}>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7a95', marginBottom: 6 }}>{field.label}</label>
                                <input
                                    type={field.type}
                                    value={data[field.key]}
                                    placeholder={field.ph}
                                    onChange={e => setData(field.key, e.target.value)}
                                    style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.14)'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.06)'}
                                />
                                {errors[field.key] && <p style={{ fontSize: 12, color: '#E5484D', marginTop: 5 }}>{errors[field.key]}</p>}
                            </div>
                        ))}

                        <button type="submit" disabled={processing}
                            style={{ width: '100%', padding: '10px', background: processing ? 'rgba(229,72,77,0.5)' : '#E5484D', color: 'white', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
                            {processing ? 'Creando cuenta...' : 'Crear cuenta'}
                        </button>
                    </form>

                    <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />

                    <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7a95' }}>
                        ¿Ya tienes cuenta?{' '}
                        <Link href={route('login')}
                            style={{ color: '#f0f2f5', fontWeight: 600, transition: 'color 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#E5484D'}
                            onMouseLeave={e => e.currentTarget.style.color = '#f0f2f5'}>
                            Inicia sesión
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    )
}
