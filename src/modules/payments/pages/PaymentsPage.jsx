import React, { useState } from 'react'
import { Download, CreditCard, Search, ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { patients } from '../../../utils/mockData'
import useStore from '../../../store/useStore'

// Generate realistic transactions from patients
const generateTransactions = () => {
    const statuses = ['paid', 'paid', 'paid', 'pending']
    const amounts = [85, 120, 150, 180, 200, 250, 300, 450]

    return patients.slice(0, 50).map((patient, index) => ({
        id: `#TRX-${String(1000 + index).padStart(4, '0')}`,
        patient: patient.name,
        amount: amounts[index % amounts.length],
        date: patient.lastVisit,
        status: statuses[index % statuses.length]
    }))
}

const transactions = generateTransactions()

const TransactionRow = ({ id, patient, amount, date, status }) => (
    <tr className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
        <td className="py-4 pl-6 text-sm font-medium text-slate-400">{id}</td>
        <td className="py-4">
            <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary-500/10 text-primary-400 flex items-center justify-center font-bold text-xs">
                    {patient.charAt(0)}
                </div>
                <span className="font-bold text-slate-200">{patient}</span>
            </div>
        </td>
        <td className="py-4">
            <span className="font-bold text-white">${amount.toFixed(2)}</span>
        </td>
        <td className="py-4 text-sm text-slate-400">{date}</td>
        <td className="py-4">
            <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${status === 'paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                {status}
            </div>
        </td>
        <td className="py-4 text-right pr-6">
            <button className="p-2 text-slate-500 hover:text-primary-400 transition-colors">
                <Download size={18} />
            </button>
        </td>
    </tr>
)

const PaymentsPage = () => {
    const { user } = useStore()
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    // Filter transactions
    const filteredTransactions = transactions.filter(t =>
        t.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.id.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Paginate
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const displayedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage)

    // Calculate totals
    const totalRevenue = transactions.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.amount, 0)
    const pendingAmount = transactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0)

    const [showPaymentModal, setShowPaymentModal] = useState(false)
    const [paymentAmount, setPaymentAmount] = useState('')

    const handlePayment = (e) => {
        e.preventDefault()
        alert(`Payment of $${paymentAmount} processed successfully!`)
        setShowPaymentModal(false)
        setPaymentAmount('')
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Financial Dashboard</h1>
                    <p className="text-slate-400 mt-1">Track payments and manage invoices.</p>
                </div>
                {user?.role === 'Patient' && (
                    <button
                        onClick={() => setShowPaymentModal(true)}
                        className="flex items-center space-x-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
                    >
                        <CreditCard size={20} />
                        <span>Make Payment</span>
                    </button>
                )}
            </div>

            {/* Payment Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 max-w-md w-full">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white">Make a Payment</h2>
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                className="p-2 text-slate-400 hover:text-white transition-colors"
                            >
                                <ChevronRight className="rotate-45" size={24} />
                            </button>
                        </div>
                        <form onSubmit={handlePayment} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2">Amount ($)</label>
                                <input
                                    type="number"
                                    required
                                    value={paymentAmount}
                                    onChange={(e) => setPaymentAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-400 mb-2">Card Number</label>
                                <input
                                    type="text"
                                    placeholder="**** **** **** ****"
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Expiry</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-2">CVC</label>
                                    <input
                                        type="text"
                                        placeholder="123"
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
                            >
                                Pay Now
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
                    <h3 className="text-slate-400 text-sm mb-2">Total Revenue</h3>
                    <p className="text-2xl font-bold text-white">${totalRevenue.toLocaleString()}.00</p>
                    <div className="mt-4 h-1 w-full bg-slate-900 rounded-full">
                        <div className="h-full w-3/4 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
                    </div>
                </div>
                {user?.role !== 'Patient' && (
                    <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
                        <h3 className="text-slate-400 text-sm mb-2">Pending Invoices</h3>
                        <p className="text-2xl font-bold text-white">${pendingAmount.toLocaleString()}.00</p>
                        <div className="mt-4 flex items-center text-xs text-yellow-400 font-bold px-2 py-1 rounded-lg bg-yellow-500/10 w-fit">
                            {transactions.filter(t => t.status === 'pending').length} Invoices pending
                        </div>
                    </div>
                )}
                <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
                    <h3 className="text-slate-400 text-sm mb-2">Growth Rate</h3>
                    <p className="text-2xl font-bold text-white">+18.5%</p>
                    <div className="mt-4 flex items-center text-xs text-emerald-400 font-bold px-2 py-1 rounded-lg bg-emerald-500/10 w-fit">
                        <ArrowUpRight size={14} className="mr-0.5" /> vs last month
                    </div>
                </div>
            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-slate-700 flex items-center justify-between bg-slate-800/50">
                    <div>
                        <h2 className="text-lg font-bold text-white">Transaction History</h2>
                        <p className="text-xs text-slate-500 mt-1">{filteredTransactions.length} total transactions</p>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setCurrentPage(1)
                            }}
                            className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <th className="py-4 pl-6">Transaction ID</th>
                                <th className="py-4">Patient</th>
                                <th className="py-4">Amount</th>
                                <th className="py-4">Date</th>
                                <th className="py-4">Status</th>
                                <th className="py-4 text-right pr-6">Receipt</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedTransactions.map((transaction) => (
                                <TransactionRow key={transaction.id} {...transaction} />
                            ))}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="p-6 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-sm text-slate-400">
                            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length}
                        </span>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-900 text-slate-300 text-sm font-bold rounded-lg border border-slate-700 hover:bg-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={14} />
                                <span>Prev</span>
                            </button>
                            <span className="text-slate-400 text-sm px-2">
                                {currentPage} / {totalPages}
                            </span>
                            <button
                                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-900 text-slate-300 text-sm font-bold rounded-lg border border-slate-700 hover:bg-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>Next</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PaymentsPage
