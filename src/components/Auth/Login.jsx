import React, { useEffect, useMemo, useState } from 'react'

const Login = ({handleLogin, handleRegister}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fullName, setFullName] = useState('')
    const [authMode, setAuthMode] = useState('login')
    const [loginRole, setLoginRole] = useState('employee')

    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const presetEmail = params.get('email')
        const presetPassword = params.get('password')

        if (presetEmail) {
            setEmail(presetEmail)
        }

        if (presetPassword) {
            setPassword(presetPassword)
        }
    }, [])

    const headingCopy = useMemo(() => {
        if (authMode === 'register') {
            return {
                title: 'Create your employee account',
                subtitle: 'Sign up once, then log in and start using the dashboard.'
            }
        }

        return {
            title: loginRole === 'admin' ? 'Admin portal' : 'Employee portal',
            subtitle: loginRole === 'admin'
                ? 'Owner access for assigning and reviewing tasks.'
                : 'Employee access for managing assigned tasks.'
        }
    }, [authMode, loginRole])


    const submitHandler = (e)=>{
        e.preventDefault()

        if (authMode === 'register') {
            handleRegister({
                fullName,
                email,
                password
            })

            setAuthMode('login')
            setLoginRole('employee')
            setFullName('')
            return
        }

        handleLogin(loginRole, email, password)

        if (loginRole === 'admin') {
            setPassword('')
            return
        }

        setEmail("")
        setPassword("")
    }


  return (
    <div className='relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#060816] text-white'>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_24%),linear-gradient(135deg,_#050816_0%,_#0b1222_55%,_#060816_100%)]' />
        <div className='absolute -left-28 top-10 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl' />
        <div className='absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl' />

        <div className='relative z-10 grid w-[min(1120px,92vw)] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]'>
            <div className='hidden flex-col justify-between p-10 lg:flex'>
                <div>
                    <p className='mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200'>Employee Management</p>
                    <h1 className='max-w-md text-5xl font-semibold leading-tight'>Role-based task management that feels simple and polished.</h1>
                    <p className='mt-5 max-w-lg text-base leading-7 text-slate-300'>Admin and employee access stay in one place. New users can create their own employee account, while the owner keeps full control of task assignment and tracking.</p>
                </div>

                <div className='grid max-w-lg grid-cols-3 gap-4 text-sm text-slate-300'>
                    <div className='rounded-2xl border border-white/10 bg-black/20 p-4'>
                        <p className='text-emerald-300'>Fast</p>
                        <p className='mt-2 text-sm'>Instant role-based access</p>
                    </div>
                    <div className='rounded-2xl border border-white/10 bg-black/20 p-4'>
                        <p className='text-cyan-300'>Clean</p>
                        <p className='mt-2 text-sm'>Minimal, focused interface</p>
                    </div>
                    <div className='rounded-2xl border border-white/10 bg-black/20 p-4'>
                        <p className='text-violet-300'>Preview</p>
                        <p className='mt-2 text-sm'>Easy to share for testing</p>
                    </div>
                </div>
            </div>

            <div className='flex items-center justify-center bg-black/20 p-8 sm:p-10'>
                <div className='w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#0b1120]/90 p-8 shadow-2xl shadow-black/30'>
                    <div className='mb-6 text-center'>
                        <h2 className='text-3xl font-semibold'>{headingCopy.title}</h2>
                        <p className='mt-2 text-sm text-slate-300'>{headingCopy.subtitle}</p>
                    </div>

                    <div className='mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 p-1'>
                        <button
                            type='button'
                            onClick={() => setAuthMode('login')}
                            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${authMode === 'login' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-300 hover:text-white'}`}
                        >
                            Login
                        </button>
                        <button
                            type='button'
                            onClick={() => setAuthMode('register')}
                            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${authMode === 'register' ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' : 'text-slate-300 hover:text-white'}`}
                        >
                            New User
                        </button>
                    </div>

                    <form
                        onSubmit={(e) => {
                            submitHandler(e)
                        }}
                        className='flex flex-col'
                    >
                        {authMode === 'login' && (
                            <div className='mb-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 p-1'>
                                <button
                                    type='button'
                                    onClick={() => setLoginRole('employee')}
                                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${loginRole === 'employee' ? 'bg-white text-slate-900 shadow-lg shadow-black/20' : 'text-slate-300 hover:text-white'}`}
                                >
                                    Employee
                                </button>
                                <button
                                    type='button'
                                    onClick={() => setLoginRole('admin')}
                                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${loginRole === 'admin' ? 'bg-white text-slate-900 shadow-lg shadow-black/20' : 'text-slate-300 hover:text-white'}`}
                                >
                                    Admin
                                </button>
                            </div>
                        )}

                        {authMode === 'register' && (
                            <>
                                <label className='mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400'>Full name</label>
                                <input
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                    className='w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-base outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white/8'
                                    type='text'
                                    placeholder='Enter your full name'
                                />
                            </>
                        )}

                        <label className='mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400'>Email</label>
                        <input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                            required
                            className='w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-base outline-none transition placeholder:text-slate-500 focus:border-emerald-400/60 focus:bg-white/8'
                            type='email'
                            placeholder='Enter your email'
                        />

                        <label className='mb-2 mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400'>Password</label>
                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            required
                            className='w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-base outline-none transition placeholder:text-slate-500 focus:border-emerald-400/60 focus:bg-white/8'
                            type='password'
                            placeholder='Enter password'
                        />

                        <button className='mt-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:scale-[1.01] hover:from-emerald-400 hover:to-cyan-400'>
                            {authMode === 'register' ? 'Create account' : 'Log in'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login