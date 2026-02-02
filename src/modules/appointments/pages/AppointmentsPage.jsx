import React, { useState } from 'react'
import { Plus, Search, Filter, Calendar as CalendarIcon, Clock, MoreVertical, DollarSign, User as UserIcon, X, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import useStore from '../../../store/useStore'
import { doctors, patients } from '../../../utils/mockData'

// Generate realistic appointments from patients and doctors
const generateAppointments = () => {
    const services = ['Annual Physical', 'Dermatology Consultation', 'Cardiac Evaluation', 'Eye Examination', 'Pediatric Checkup', 'Neurological Assessment', 'Orthopedic Consultation', 'Psychiatric Session']
    const times = ['09:00 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '04:15 PM']
    const statuses = ['confirmed', 'confirmed', 'confirmed', 'pending', 'cancelled']
    const dates = ['Today', 'Today', 'Tomorrow', 'Tomorrow', '2026-02-05', '2026-02-06', '2026-02-07']

    return patients.slice(0, 40).map((patient, index) => {
        const doctor = doctors[index % doctors.length]
        return {
            id: `apt-${index + 1}`,
            patient: patient.name,
            patientId: patient.id,
            service: services[index % services.length],
            time: `${dates[index % dates.length]}, ${times[index % times.length]}`,
            status: statuses[index % statuses.length],
            doctorName: doctor.name,
            fee: doctor.fee
        }
    })
}

const appointments = generateAppointments()

const AppointmentRow = ({ patient, service, time, status, doctorName, fee, isManagement }) => (
    <tr className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
        <td className="py-4 pl-6">
            <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-primary-500/10 text-primary-400 flex items-center justify-center font-bold text-sm">
                    {patient.charAt(0)}
                </div>
                <span className="font-bold text-slate-200">{patient}</span>
            </div>
        </td>
        <td className="py-4">
            <span className="text-sm text-slate-400 font-medium">{service}</span>
        </td>
        {isManagement && (
            <>
                <td className="py-4">
                    <div className="flex items-center space-x-2 text-slate-300 text-sm">
                        <UserIcon size={14} className="text-primary-400" />
                        <span>{doctorName}</span>
                    </div>
                </td>
                <td className="py-4">
                    <div className="flex items-center space-x-1 text-emerald-400 text-sm font-bold">
                        <DollarSign size={14} />
                        <span>{fee}</span>
                    </div>
                </td>
            </>
        )}
        {!isManagement && (
            <td className="py-4">
                <div className="flex items-center space-x-2 text-slate-400 text-sm">
                    <Clock size={14} className="text-primary-400" />
                    <span>{time}</span>
                </div>
            </td>
        )}
        <td className="py-4">
            <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400' :
                status === 'cancelled' ? 'bg-rose-500/10 text-rose-400' : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                {status}
            </div>
        </td>
        {!isManagement && (
            <td className="py-4 text-right pr-6">
                <button className="text-slate-500 hover:text-white">
                    <MoreVertical size={18} />
                </button>
            </td>
        )}
    </tr>
)

const AppointmentsPage = () => {
    const { user } = useStore()
    const isManagement = user?.role === 'Management'
    const isPatient = user?.role === 'Patient'

    const [filterDate, setFilterDate] = useState('')
    const [filterTime, setFilterTime] = useState('')
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [activeTab, setActiveTab] = useState('upcoming')
    const [showBookingModal, setShowBookingModal] = useState(false)
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const [bookingDate, setBookingDate] = useState('')
    const [bookingTime, setBookingTime] = useState('')

    const itemsPerPage = 10

    // Filter appointments
    let filteredAppointments = appointments.filter(apt => {
        const matchesSearch = apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.service.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesTab = activeTab === 'upcoming' ? apt.status !== 'cancelled' : apt.status === 'cancelled'

        return matchesSearch && matchesTab
    })

    // Paginate
    const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const displayedAppointments = filteredAppointments.slice(startIndex, startIndex + itemsPerPage)

    const handleBookAppointment = () => {
        if (selectedDoctor && bookingDate && bookingTime) {
            alert(`Appointment booked with ${selectedDoctor.name} on ${bookingDate} at ${bookingTime}`)
            setShowBookingModal(false)
            setSelectedDoctor(null)
            setBookingDate('')
            setBookingTime('')
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Appointments</h1>
                    <p className="text-slate-400 mt-1">Manage and schedule patient visits.</p>
                </div>
            </div>

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white">Book New Appointment</h2>
                            <button
                                onClick={() => setShowBookingModal(false)}
                                className="p-2 text-slate-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Select Date</label>
                                    <input
                                        type="date"
                                        value={bookingDate}
                                        onChange={(e) => setBookingDate(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Select Time</label>
                                    <select
                                        value={bookingTime}
                                        onChange={(e) => setBookingTime(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option value="">Choose time slot</option>
                                        <option>09:00 AM</option>
                                        <option>10:00 AM</option>
                                        <option>10:30 AM</option>
                                        <option>11:00 AM</option>
                                        <option>12:00 PM</option>
                                        <option>02:00 PM</option>
                                        <option>03:30 PM</option>
                                        <option>04:00 PM</option>
                                        <option>05:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Select Doctor</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                                    {doctors.map((doc) => (
                                        <div
                                            key={doc.id}
                                            onClick={() => setSelectedDoctor(doc)}
                                            className={`p-4 rounded-2xl border cursor-pointer transition-all ${selectedDoctor?.id === doc.id
                                                ? 'bg-primary-500/10 border-primary-500'
                                                : 'bg-slate-900 border-slate-700 hover:border-slate-600'
                                                }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <img src={doc.avatar} alt={doc.name} className="w-10 h-10 rounded-xl" />
                                                <div className="flex-1">
                                                    <p className="text-sm font-bold text-white">{doc.name}</p>
                                                    <p className="text-xs text-slate-500">{doc.specialty}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-bold text-emerald-400">{doc.fee}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleBookAppointment}
                                disabled={!selectedDoctor || !bookingDate || !bookingTime}
                                className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                <Check size={20} />
                                <span>Confirm Booking</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-slate-700 space-y-4 bg-slate-800/50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search appointments..."
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
                                />
                            </div>
                            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700">
                                <button
                                    onClick={() => {
                                        setActiveTab('upcoming')
                                        setCurrentPage(1)
                                    }}
                                    className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${activeTab === 'upcoming' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                                >
                                    {isManagement ? 'All Bookings' : 'Upcoming'}
                                </button>
                                <button
                                    onClick={() => {
                                        setActiveTab('past')
                                        setCurrentPage(1)
                                    }}
                                    className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${activeTab === 'past' ? 'bg-primary-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                                >
                                    Cancelled
                                </button>
                            </div>
                        </div>
                        <span className="text-sm text-slate-400">
                            {filteredAppointments.length} appointments
                        </span>
                    </div>

                    {isManagement && (
                        <div className="flex items-center space-x-4 pt-2 border-t border-slate-700/50">
                            <div className="flex items-center space-x-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Date Filter</label>
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary-500"
                                />
                            </div>
                            <div className="flex items-center space-x-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Time Filter</label>
                                <input
                                    type="time"
                                    value={filterTime}
                                    onChange={(e) => setFilterTime(e.target.value)}
                                    className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary-500"
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <th className="py-4 pl-6">Patient</th>
                                <th className="py-4">Service</th>
                                {isManagement && (
                                    <>
                                        <th className="py-4">Doctor</th>
                                        <th className="py-4">Fee</th>
                                    </>
                                )}
                                {!isManagement && <th className="py-4">Scheduled Time</th>}
                                <th className="py-4">Status</th>
                                {!isManagement && <th className="py-4 text-right pr-6">Action</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {displayedAppointments.map((apt) => (
                                <AppointmentRow
                                    key={apt.id}
                                    isManagement={isManagement}
                                    {...apt}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="p-6 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-sm text-slate-400">
                            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredAppointments.length)} of {filteredAppointments.length}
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

export default AppointmentsPage
