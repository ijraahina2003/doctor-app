import React from 'react'
import { DollarSign, TrendingUp, Calendar, ArrowRight } from 'lucide-react'

const SalaryPage = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Earnings & Payouts</h1>
                <p className="text-slate-400 mt-1">Track your consultation fees and monthly salary status.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-sm">
                    <p className="text-slate-400 text-sm font-medium mb-1">Unpaid Earnings</p>
                    <p className="text-3xl font-bold text-white">$4,250</p>
                    <div className="mt-4 flex items-center text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded w-fit">
                        <TrendingUp size={14} className="mr-1" /> Ready for Payout
                    </div>
                </div>
                <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-sm">
                    <p className="text-slate-400 text-sm font-medium mb-1">Total Earned (Feb)</p>
                    <p className="text-3xl font-bold text-white">$12,800</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-sm">
                    <p className="text-slate-400 text-sm font-medium mb-1">Next Payout Date</p>
                    <p className="text-3xl font-bold text-white">Mar 01</p>
                </div>
            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6">
                <h2 className="text-xl font-bold text-white mb-6">Recent Payments</h2>
                <div className="space-y-4">
                    {[
                        { id: 1, date: 'Jan 31, 2026', amount: '$11,200', status: 'Completed', type: 'Monthly Salary' },
                        { id: 2, date: 'Dec 31, 2025', amount: '$10,500', status: 'Completed', type: 'Monthly Salary' },
                        { id: 3, date: 'Nov 30, 2025', amount: '$10,800', status: 'Completed', type: 'Monthly Salary' },
                    ].map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl border border-slate-700">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-slate-800 rounded-xl text-primary-400">
                                    <DollarSign size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">{payment.type}</p>
                                    <p className="text-xs text-slate-400">{payment.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-white">{payment.amount}</p>
                                <p className="text-[10px] text-emerald-400 font-bold uppercase">{payment.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SalaryPage
