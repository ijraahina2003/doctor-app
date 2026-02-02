import React, { useState } from 'react'
import { Search, Phone, Mail, Clock, DollarSign, Star, X, Activity, Users, ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { doctors } from '../../../utils/mockData'

const DoctorsPage = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedSpecialty, setSelectedSpecialty] = useState('All')
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const [view, setView] = useState('categories') // 'categories' or 'list'

    const [showCategories, setShowCategories] = useState(false)

    // Get unique specialties and counts
    const specialtyStats = doctors.reduce((acc, doc) => {
        acc[doc.specialty] = (acc[doc.specialty] || 0) + 1
        return acc
    }, {})

    // Filter doctors
    const filteredDoctors = doctors.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty
        return matchesSearch && matchesSpecialty
    })

    const handleSpecialtyClick = (specialty) => {
        setSelectedSpecialty(specialty)
        setView('list')
        window.scrollTo(0, 0)
    }

    const renderCategories = () => (
        <div className="space-y-8 animate-in fade-in zoom-in duration-300">
            <div>
                <h1 className="text-3xl font-bold text-white">Doctor Directory</h1>
                <p className="text-slate-400 mt-1">Find the right specialist for your needs.</p>
            </div>

            {/* Stats - Click to Toggle Categories */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                <div
                    onClick={() => setShowCategories(!showCategories)}
                    className="bg-slate-800 p-6 rounded-3xl border border-slate-700 relative overflow-hidden group hover:border-primary-500/30 transition-all cursor-pointer active:scale-95"
                >
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <Users size={64} />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-slate-400 text-sm mb-2 font-bold uppercase">Total Doctors</h3>
                            <p className="text-3xl font-bold text-white">{doctors.length}</p>
                        </div>
                        <div className={`p-2 rounded-full bg-slate-900/50 text-primary-400 transition-transform duration-300 ${showCategories ? 'rotate-90' : 'rotate-0'}`}>
                            <ChevronRight size={20} />
                        </div>
                    </div>
                    <p className="text-xs text-primary-400 mt-4 font-bold flex items-center">
                        {showCategories ? 'Hide Categories' : 'Click to View'}
                    </p>
                </div>
                <div
                    onClick={() => setShowCategories(!showCategories)}
                    className="bg-slate-800 p-6 rounded-3xl border border-slate-700 relative overflow-hidden group hover:border-primary-500/30 transition-all cursor-pointer active:scale-95"
                >
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <Activity size={64} />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-slate-400 text-sm mb-2 font-bold uppercase">Specialties</h3>
                            <p className="text-3xl font-bold text-white">{Object.keys(specialtyStats).length}</p>
                        </div>
                        <div className={`p-2 rounded-full bg-slate-900/50 text-primary-400 transition-transform duration-300 ${showCategories ? 'rotate-90' : 'rotate-0'}`}>
                            <ChevronRight size={20} />
                        </div>
                    </div>
                    <p className="text-xs text-primary-400 mt-4 font-bold flex items-center">
                        {showCategories ? 'Hide Categories' : 'Click to View'}
                    </p>
                </div>
            </div>

            {/* Categories - Conditionally Rendered */}
            {showCategories && (
                <div className="animate-in slide-in-from-top-4 fade-in duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white">Browse by Specialty</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {/* All Doctors Card */}
                        <button
                            onClick={() => handleSpecialtyClick('All')}
                            className="p-6 bg-gradient-to-br from-primary-900/50 to-slate-900 rounded-3xl border border-primary-500/30 hover:border-primary-400 transition-all text-left group relative overflow-hidden"
                        >
                            <div className="absolute right-0 top-0 p-3 opacity-20 text-primary-400 group-hover:scale-110 transition-transform">
                                <Users size={48} />
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-primary-500/20 text-primary-400 flex items-center justify-center mb-4 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Search size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1">All Doctors</h3>
                            <p className="text-sm text-primary-200">{doctors.length} Specialist{doctors.length !== 1 && 's'}</p>
                        </button>

                        {Object.entries(specialtyStats).map(([specialty, count]) => (
                            <button
                                key={specialty}
                                onClick={() => handleSpecialtyClick(specialty)}
                                className="p-6 bg-slate-800 rounded-3xl border border-slate-700 hover:border-slate-500 transition-all text-left group relative overflow-hidden"
                            >
                                <div className="absolute right-0 top-0 p-3 opacity-5 text-white group-hover:scale-110 transition-transform">
                                    <Activity size={48} />
                                </div>
                                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-slate-400 flex items-center justify-center mb-4 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                                    <Activity size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1">{specialty}</h3>
                                <p className="text-sm text-slate-500">{count} Specialist{count !== 1 && 's'}</p>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )

    const renderList = () => (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center justify-between">
                <div>
                    <button
                        onClick={() => setView('categories')}
                        className="flex items-center space-x-2 text-slate-400 hover:text-white mb-2 transition-colors"
                    >
                        <ChevronLeft size={20} />
                        <span className="text-sm font-bold">Back to Categories</span>
                    </button>
                    <h1 className="text-3xl font-bold text-white">{selectedSpecialty === 'All' ? 'All Doctors' : selectedSpecialty}</h1>
                    <p className="text-slate-400 mt-1">{filteredDoctors.length} doctors found</p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                    type="text"
                    placeholder={`Search ${selectedSpecialty === 'All' ? 'doctors' : selectedSpecialty}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-800 border border-slate-700 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
                />
            </div>

            {/* Doctors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                    <div
                        key={doctor.id}
                        className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden hover:border-primary-500/50 transition-all group shadow-lg"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-slate-700 bg-slate-800 relative">
                            <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-700 flex items-center space-x-1">
                                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-xs font-bold text-white">4.9</span>
                            </div>

                            <div className="flex items-center space-x-4">
                                <img
                                    src={doctor.avatar}
                                    alt={doctor.name}
                                    className="w-20 h-20 rounded-2xl border-2 border-slate-700 group-hover:border-primary-500/50 transition-colors shadow-md object-cover"
                                />
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors leading-tight">
                                        {doctor.name}
                                    </h3>
                                    <p className="text-sm text-primary-400 font-medium mt-1">{doctor.specialty}</p>
                                    <div className="flex items-center space-x-2 mt-2">
                                        <div className="flex items-center space-x-1 px-2 py-0.5 bg-emerald-500/10 rounded-md border border-emerald-500/20">
                                            <DollarSign size={12} className="text-emerald-400" />
                                            <span className="text-xs font-bold text-emerald-400">{doctor.fee}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-slate-900/50">
                            <button
                                onClick={() => setSelectedDoctor(doctor)}
                                className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl border border-slate-700 hover:bg-primary-600 hover:border-primary-600 hover:text-white transition-all shadow-sm flex items-center justify-center space-x-2 group-hover:shadow-primary-500/20"
                            >
                                <span>View Profile</span>
                                <ChevronRight size={16} className="text-slate-500 group-hover:text-white" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredDoctors.length === 0 && (
                <div className="text-center py-12 bg-slate-800 rounded-3xl border border-slate-700 border-dashed">
                    <p className="text-slate-400">No doctors found matching your search.</p>
                    <button onClick={() => setSearchTerm('')} className="mt-4 text-primary-400 font-bold hover:underline">Clear Search</button>
                </div>
            )}
        </div>
    )

    return (
        <div className="p-4 lg:p-0 pb-20 lg:pb-0">
            {view === 'categories' ? renderCategories() : renderList()}

            {/* Doctor Detail Modal */}
            {selectedDoctor && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="relative h-32 bg-gradient-to-r from-primary-600 to-indigo-600">
                            <button
                                onClick={() => setSelectedDoctor(null)}
                                className="absolute top-4 right-4 p-2 bg-black/20 text-white rounded-full hover:bg-black/40 transition-colors backdrop-blur-sm"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="px-6 md:px-8 pb-8">
                            <div className="relative -mt-12 mb-6 flex items-end justify-between">
                                <img
                                    src={selectedDoctor.avatar}
                                    alt={selectedDoctor.name}
                                    className="w-24 h-24 rounded-3xl border-4 border-slate-800 shadow-xl bg-slate-800 object-cover"
                                />
                            </div>

                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-white mb-1">{selectedDoctor.name}</h2>
                                <p className="text-primary-400 font-medium text-lg">{selectedDoctor.specialty}</p>
                                <div className="flex items-center space-x-2 mt-2 text-slate-400 text-sm">
                                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-white font-bold">4.9</span>
                                    <span>(120+ Reviews)</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-700/50">
                                    <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">About Doctor</h3>
                                    <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                                        {selectedDoctor.bio || `Dr. ${selectedDoctor.name.split(' ').pop()} is a highly skilled ${selectedDoctor.specialty} with over 10 years of experience. Dedicated to providing patient-centered care and ensuring the best outcomes.`}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                                                <DollarSign size={20} />
                                            </div>
                                            <span className="text-slate-500 text-xs font-bold uppercase">Fee</span>
                                        </div>
                                        <p className="text-xl font-bold text-white">{selectedDoctor.fee}</p>
                                    </div>
                                    <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <div className="p-2 bg-primary-500/10 rounded-lg text-primary-400">
                                                <Activity size={20} />
                                            </div>
                                            <span className="text-slate-500 text-xs font-bold uppercase">Exp</span>
                                        </div>
                                        <p className="text-xl font-bold text-white">{selectedDoctor.experience || '10+ Yrs'}</p>
                                    </div>
                                </div>
                                <button
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all active:scale-[0.98]"
                                    onClick={() => alert(`Booking initiated with ${selectedDoctor.name}`)}
                                >
                                    Book Appointment
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default DoctorsPage
