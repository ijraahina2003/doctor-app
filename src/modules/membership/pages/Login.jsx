import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../../../store/useStore'

const Login = () => {
    const navigate = useNavigate()
    const setUser = useStore((state) => state.setUser)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [role, setRole] = useState('Doctor')

    const handleLogin = (e) => {
        e.preventDefault()
        // Mock authentication
        if (email && password) {
            const mockNames = {
                'Doctor': { name: 'Dr. John Smith', gender: 'Male' },
                'Management': { name: 'Admin User', gender: 'Non-binary' }
            }
            setUser({
                id: Math.random().toString(36).substr(2, 9),
                name: mockNames[role].name,
                gender: mockNames[role].gender,
                email: email,
                role: role,
                avatar: `https://ui-avatars.com/api/?name=${mockNames[role].name.replace(' ', '+')}&background=0ea5e9&color=fff`
            })
            navigate('/')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
            <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-2 text-center">ClinApp</h2>
                <p className="text-slate-400 mb-8 text-center">Login to your clinical dashboard</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="flex gap-2 mb-6">
                        {['Doctor', 'Management'].map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRole(r)}
                                className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${role === r
                                    ? 'bg-primary-600 border-primary-600 text-white'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                                    }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="name@clinical.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input
                            required
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transform active:scale-95 transition-all"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-slate-400 text-sm">
                        Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary-400 hover:underline">Sign Up</button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
