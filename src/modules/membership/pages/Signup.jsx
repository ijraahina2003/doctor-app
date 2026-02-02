import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
            <div className="w-full max-w-md bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-2 text-center">ClinApp</h2>
                <p className="text-slate-400 mb-8 text-center">Create your clinical account</p>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                placeholder="John"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                placeholder="Smith"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="name@clinical.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transform active:scale-95 transition-all"
                    >
                        Create Account
                    </button>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-slate-400 text-sm">
                        Already have an account? <button onClick={() => navigate('/login')} className="text-primary-400 hover:underline">Sign In</button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Signup
