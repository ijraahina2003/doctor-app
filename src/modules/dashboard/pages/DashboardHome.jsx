import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Plus, Users, Calendar, Activity, ArrowUpRight, ArrowDownRight, Clock, DollarSign, Search, ChevronLeft, ChevronRight, Crown, Star, Check, X } from 'lucide-react'
import useStore from '../../../store/useStore'
import { doctors, appointments as mockAppointments, patients } from '../../../utils/mockData'

const StatCard = ({ label, value, trend, trendType, icon: Icon, onClick }) => (
    <div
        className={`bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-sm ${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''}`}
        onClick={onClick}
    >
        <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-slate-900 rounded-2xl border border-slate-700">
                <Icon size={20} className="text-primary-400" />
            </div>
            {trend && (
                <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-lg ${trendType === 'up' ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
                    }`}>
                    {trendType === 'up' ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                    {trend}
                </div>
            )}
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">{label}</h3>
        <p className="text-3xl font-bold text-white">{value}</p>
    </div>
)

const DashboardHome = () => {
    const user = useStore((state) => state.user)
    const navigate = useNavigate()
    const [selectedDate, setSelectedDate] = useState('2026-02-05')
    const [selectedSlot, setSelectedSlot] = useState('10:30 AM')
    const [doctorView, setDoctorView] = useState('overview')
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const patientsPerPage = 20

    if (!user) return null

    // Filter and paginate patients
    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.mobile.includes(searchTerm) ||
        p.reason.toLowerCase().includes(searchTerm.toLowerCase())
    )
    const totalPages = Math.ceil(filteredPatients.length / patientsPerPage)
    const startIndex = (currentPage - 1) * patientsPerPage
    const displayedPatients = filteredPatients.slice(startIndex, startIndex + patientsPerPage)

    // Filter doctors by available slot
    const availableInSlot = doctors.filter(d => d.availableSlots.includes(selectedSlot))

    const renderDoctorDashboard = () => {
        if (doctorView === 'appointmentsToday') {
            const todayAppointments = [
                { id: 1, patient: 'Sarah Johnson', time: '09:00 AM', type: 'General Checkup', status: 'Confirmed' },
                { id: 2, patient: 'Michael Brown', time: '10:00 AM', type: 'Follow-up', status: 'Confirmed' },
                { id: 3, patient: 'Emily Davis', time: '11:00 AM', type: 'Consultation', status: 'Pending' },
                { id: 4, patient: 'James Wilson', time: '02:00 PM', type: 'General Checkup', status: 'Confirmed' },
                { id: 5, patient: 'Robert Martinez', time: '03:30 PM', type: 'Emergency', status: 'In Progress' },
                { id: 6, patient: 'Linda Taylor', time: '04:15 PM', type: 'Vaccination', status: 'Confirmed' },
                { id: 7, patient: 'David Anderson', time: '04:45 PM', type: 'Follow-up', status: 'Confirmed' },
                { id: 8, patient: 'Susan Thomas', time: '05:30 PM', type: 'Consultation', status: 'Pending' }
            ]

            return (
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Appointments Today</h1>
                            <p className="text-slate-400 mt-1">You have {todayAppointments.length} appointments scheduled for today.</p>
                        </div>
                        <button
                            onClick={() => setDoctorView('overview')}
                            className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all"
                        >
                            Back to Overview
                        </button>
                    </div>

                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-900/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 pl-6">Time</th>
                                        <th className="py-4">Patient Name</th>
                                        <th className="py-4">Type</th>
                                        <th className="py-4">Status</th>
                                        <th className="py-4 text-right pr-6">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {todayAppointments.map((apt) => (
                                        <tr key={apt.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                                            <td className="py-4 pl-6 text-white font-bold">{apt.time}</td>
                                            <td className="py-4 text-slate-300">{apt.patient}</td>
                                            <td className="py-4 text-slate-400">{apt.type}</td>
                                            <td className="py-4">
                                                <span className={`px-2 py-1 rounded-lg text-xs font-bold uppercase ${apt.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    apt.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400' :
                                                        'bg-blue-500/10 text-blue-400'
                                                    }`}>
                                                    {apt.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right pr-6">
                                                <button className="text-primary-400 font-bold text-sm hover:underline">View Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )
        }

        if (doctorView === 'patientList') {
            return (
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Patient Directory</h1>
                            <p className="text-slate-400 mt-1">Detailed database of all {patients.length.toLocaleString()} patients under your care.</p>
                        </div>
                        <button
                            onClick={() => {
                                setDoctorView('overview')
                                setSearchTerm('')
                                setCurrentPage(1)
                            }}
                            className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all"
                        >
                            Back to Overview
                        </button>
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

        return (
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Doctor Overview</h1>
                        <p className="text-slate-400 mt-1">Welcome back, {user.name}. Here's your clinic summary.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    <StatCard
                        label="Total Patients"
                        value={patients.length.toLocaleString()}
                        trend="12%"
                        trendType="up"
                        icon={Users}
                        onClick={() => setDoctorView('patientList')}
                    />
                    <StatCard
                        label="Appointments Today"
                        value="8"
                        trend="On Track"
                        trendType="up"
                        icon={Calendar}
                        onClick={() => setDoctorView('appointmentsToday')}
                    />
                    <StatCard
                        label="Total Doctors"
                        value={doctors.length.toString()}
                        icon={Activity}
                        onClick={() => navigate('/doctors')}
                    />
                </div>

            </div>
        )
    }

    const renderPatientDashboard = () => {
        return (
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">My Health Dashboard</h1>
                        <p className="text-slate-400 mt-1">Welcome back, {user.name}.</p>
                    </div>
                    <button className="flex items-center space-x-2 px-5 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/20">
                        <Calendar size={20} />
                        <span>Book New Visit</span>
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    <StatCard label="Upcoming Visits" value={mockAppointments.length.toString()} icon={Calendar} />
                    <StatCard label="Total Doctors Available" value={doctors.length.toString()} icon={Users} />
                    <StatCard label="Doctors Free Now" value={availableInSlot.length.toString()} icon={Clock} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* My Appointments */}
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">My Appointments</h2>
                        </div>
                        <div className="space-y-4">
                            {mockAppointments.map((appt) => (
                                <div key={appt.id} className="p-5 bg-slate-900 rounded-2xl border border-slate-700 hover:border-primary-500/50 transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center">
                                                <Users size={24} className="text-primary-400" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-white">{appt.doctorName}</p>
                                                <p className="text-sm text-slate-400">General Consultation</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-bold rounded-lg uppercase tracking-wider border border-primary-500/20">
                                            {appt.status}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-4">
                                        <div className="flex items-center space-x-2">
                                            <Calendar size={16} className="text-slate-500" />
                                            <span className="text-sm text-slate-300">{appt.date}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Clock size={16} className="text-slate-500" />
                                            <span className="text-sm text-slate-300">{appt.time}</span>
                                        </div>
                                        <div className="flex items-center space-x-2 justify-end">
                                            <DollarSign size={16} className="text-emerald-400" />
                                            <span className="text-sm font-bold text-emerald-400">{appt.fee}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Total Doctors in Hospital */}
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">Total Doctors in Hospital</h2>
                            <span className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-bold rounded-lg uppercase tracking-wider border border-primary-500/20">
                                {doctors.length} Doctors
                            </span>
                        </div>
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                            {doctors.map((doc) => (
                                <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl border border-slate-700 group hover:border-primary-500/50 transition-all">
                                    <div className="flex items-center space-x-4">
                                        <img src={doc.avatar} alt={doc.name} className="w-12 h-12 rounded-2xl border border-slate-700" />
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors">{doc.name}</p>
                                            <p className="text-xs text-slate-500 font-medium">{doc.specialty}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-emerald-400">{doc.fee}</p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Fee</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Find Specialists by Time */}
                <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white">Find Specialists by Time</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Date</label>
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Time Slot</label>
                            <select
                                value={selectedSlot}
                                onChange={(e) => setSelectedSlot(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
                            >
                                <option>09:00 AM</option>
                                <option>10:00 AM</option>
                                <option>10:30 AM</option>
                                <option>11:00 AM</option>
                                <option>12:00 PM</option>
                                <option>01:30 PM</option>
                                <option>02:00 PM</option>
                                <option>02:30 PM</option>
                                <option>03:30 PM</option>
                                <option>04:00 PM</option>
                                <option>05:00 PM</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-sm font-bold text-slate-400 ml-1">
                            {availableInSlot.length} Doctors available for this slot
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {availableInSlot.map((doc) => (
                                <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl border border-slate-700 group hover:border-emerald-500/50 transition-all">
                                    <div className="flex items-center space-x-3">
                                        <img src={doc.avatar} alt={doc.name} className="w-10 h-10 rounded-xl border border-slate-700" />
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{doc.name}</p>
                                            <p className="text-xs text-slate-500">{doc.specialty}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Membership Plans */}
                <div className="bg-slate-800 rounded-3xl border border-slate-700 p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-500/30">
                                <Crown size={24} className="text-yellow-400" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Membership Plans</h2>
                                <p className="text-sm text-slate-400">Choose a plan that fits your needs</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Monthly Plan */}
                        <div className="relative p-6 bg-slate-900 rounded-2xl border border-slate-700 hover:border-primary-500/50 transition-all group">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-white">Monthly Plan</h3>
                                <span className="px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-lg border border-slate-700">
                                    BASIC
                                </span>
                            </div>
                            <div className="flex items-baseline space-x-1 mb-6">
                                <span className="text-4xl font-bold text-white">$29</span>
                                <span className="text-slate-500">/month</span>
                            </div>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Unlimited doctor consultations</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Priority appointment booking</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>24/7 Health support</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Digital health records</span>
                                </li>
                            </ul>
                            <button className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all">
                                Subscribe Monthly
                            </button>
                        </div>

                        {/* Yearly Plan */}
                        <div className="relative p-6 bg-gradient-to-br from-primary-900/50 to-slate-900 rounded-2xl border border-primary-500/50 hover:border-primary-400 transition-all group">
                            <div className="absolute -top-3 right-4">
                                <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-xs font-bold rounded-lg shadow-lg">
                                    SAVE 25%
                                </span>
                            </div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-white">Yearly Plan</h3>
                                <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-bold rounded-lg border border-primary-500/30 flex items-center space-x-1">
                                    <Star size={12} className="fill-primary-400" />
                                    <span>PREMIUM</span>
                                </span>
                            </div>
                            <div className="flex items-baseline space-x-1 mb-6">
                                <span className="text-4xl font-bold text-white">$259</span>
                                <span className="text-slate-500">/year</span>
                                <span className="ml-2 text-sm text-slate-500 line-through">$348</span>
                            </div>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Everything in Monthly</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Free specialist referrals</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Annual health checkup included</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Family discount (up to 4 members)</span>
                                </li>
                                <li className="flex items-center space-x-3 text-sm text-slate-300">
                                    <Check size={16} className="text-emerald-400" />
                                    <span>Exclusive health webinars</span>
                                </li>
                            </ul>
                            <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all flex items-center justify-center space-x-2">
                                <Crown size={18} />
                                <span>Subscribe Yearly</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const renderManagementDashboard = () => (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Clinic Management</h1>
                    <p className="text-slate-400 mt-1">Operational insights and performance tracking.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <StatCard
                    label="Total Patients"
                    value={patients.length.toLocaleString()}
                    trend="12%"
                    trendType="up"
                    icon={Users}
                    onClick={() => navigate('/patients')}
                />
                <StatCard
                    label="Total Doctors"
                    value={doctors.length.toString()}
                    icon={Activity}
                    onClick={() => navigate('/doctors')}
                />
                <StatCard label="Daily Revenue" value="$42,300" trend="15%" trendType="up" icon={DollarSign} />
                <StatCard label="Patient Satisfaction" value="4.9/5" trend="0.2%" trendType="up" icon={Activity} />
            </div>

            {/* Doctor Detail Modal (Shared) */}
            {selectedDoctor && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="relative h-32 bg-gradient-to-r from-primary-600 to-indigo-600">
                            <button
                                onClick={() => setSelectedDoctor(null)}
                                className="absolute top-4 right-4 p-2 bg-black/20 text-white rounded-full hover:bg-black/40 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="px-8 pb-8">
                            <div className="relative -mt-12 mb-6 flex items-end justify-between">
                                <img
                                    src={selectedDoctor.avatar}
                                    alt={selectedDoctor.name}
                                    className="w-24 h-24 rounded-3xl border-4 border-slate-800 shadow-xl"
                                />
                                <div className="mb-1 text-right">
                                    <h2 className="text-2xl font-bold text-white">{selectedDoctor.name}</h2>
                                    <p className="text-primary-400 font-medium">{selectedDoctor.specialty}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2">About</h3>
                                    <p className="text-slate-300 leading-relaxed">
                                        {selectedDoctor.bio || `Dr. ${selectedDoctor.name.split(' ').pop()} is a highly skilled ${selectedDoctor.specialty} dedicated to providing patient-centered care. With extensive experience in the field, they are committed to ensuring the best outcomes for every patient.`}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <div className="p-2 bg-slate-800 rounded-lg text-emerald-400">
                                                <DollarSign size={20} />
                                            </div>
                                            <span className="text-slate-400 text-sm font-bold uppercase">Consultation Fee</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedDoctor.fee}</p>
                                    </div>
                                    <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <div className="p-2 bg-slate-800 rounded-lg text-primary-400">
                                                <Activity size={20} />
                                            </div>
                                            <span className="text-slate-400 text-sm font-bold uppercase">Experience</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedDoctor.experience || '10+ Years'}</p>
                                    </div>
                                </div>

                                <button
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all"
                                    onClick={() => alert(`Contacting ${selectedDoctor.name}`)}
                                >
                                    Contact Doctor
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )

    return (
        <div className="p-4 lg:p-0">
            {user.role === 'Doctor' && renderDoctorDashboard()}
            {user.role === 'Patient' && renderPatientDashboard()}
            {user.role === 'Management' && renderManagementDashboard()}
        </div>
    )
}

export default DashboardHome
