import React, { useState } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { patients } from '../../../utils/mockData'

const PatientsPage = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const patientsPerPage = 20

    // Filter and paginate patients
    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.mobile.includes(searchTerm) ||
        p.reason.toLowerCase().includes(searchTerm.toLowerCase())
    )
    const totalPages = Math.ceil(filteredPatients.length / patientsPerPage)
    const startIndex = (currentPage - 1) * patientsPerPage
    const displayedPatients = filteredPatients.slice(startIndex, startIndex + patientsPerPage)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Patient Directory</h1>
                    <p className="text-slate-400 mt-1">Detailed database of all {patients.length.toLocaleString()} patients.</p>
                </div>
            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, mobile, or reason..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setCurrentPage(1)
                            }}
                            className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <span className="text-sm text-slate-400 ml-4">
                        Showing {filteredPatients.length > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + patientsPerPage, filteredPatients.length)} of {filteredPatients.length.toLocaleString()}
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <th className="py-4 pl-6">Patient Name</th>
                                <th className="py-4">Mobile Number</th>
                                <th className="py-4">Address</th>
                                <th className="py-4">Reason for Consultation</th>
                                <th className="py-4">Last Visit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedPatients.map((p) => (
                                <tr key={p.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                                    <td className="py-4 pl-6">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 rounded-full bg-primary-500/10 text-primary-400 flex items-center justify-center font-bold text-sm">
                                                {p.name.charAt(0)}
                                            </div>
                                            <span className="font-bold text-slate-200">{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-slate-400 text-sm">{p.mobile}</td>
                                    <td className="py-4 text-slate-400 text-sm">{p.address}</td>
                                    <td className="py-4">
                                        <span className="px-2 py-1 bg-primary-500/10 text-primary-400 text-xs font-medium rounded-lg">
                                            {p.reason}
                                        </span>
                                    </td>
                                    <td className="py-4 text-slate-400 text-sm">{p.lastVisit}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-center space-x-4 mt-6 pt-6 border-t border-slate-700">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="flex items-center space-x-1 px-4 py-2 bg-slate-900 text-slate-300 font-bold rounded-lg border border-slate-700 hover:bg-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={16} />
                            <span>Previous</span>
                        </button>
                        <span className="text-slate-400 text-sm">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="flex items-center space-x-1 px-4 py-2 bg-slate-900 text-slate-300 font-bold rounded-lg border border-slate-700 hover:bg-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span>Next</span>
                            <ChevronRight size={16} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PatientsPage
