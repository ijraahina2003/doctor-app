import React from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Calendar, CreditCard, User, LogOut, Bell, Search, Users } from 'lucide-react'
import useStore from '../../../store/useStore'

const SidebarItem = ({ to, icon: Icon, label, active }) => (
    <Link
        to={to}
        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${active
            ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </Link>
)

const DashboardLayout = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { user, logout } = useStore()

    // Redirect if not logged in
    React.useEffect(() => {
        if (!user) {
            navigate('/login')
        }
    }, [user, navigate])

    if (!user) return null

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="flex min-h-screen bg-slate-900">
            {/* Sidebar (Desktop) */}
            <aside className="hidden lg:flex w-64 bg-slate-800/50 border-r border-slate-700 fixed h-full p-4 flex-col">
                <div className="flex items-center space-x-3 px-4 mb-10 mt-2">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                        <span className="text-white font-bold text-xl">C</span>
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">ClinApp</span>
                </div>

                <nav className="flex-1 space-y-1">
                    <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/'} />
                    <SidebarItem to="/appointments" icon={Calendar} label="Appointments" active={location.pathname === '/appointments'} />
                    <SidebarItem to="/doctors" icon={Users} label="Doctors" active={location.pathname === '/doctors'} />
                    {user.role === 'Management' && (
                        <SidebarItem to="/patients" icon={Users} label="Patients" active={location.pathname === '/patients'} />
                    )}
                    {(user.role === 'Patient' || user.role === 'Management') && (
                        <SidebarItem to="/payments" icon={CreditCard} label="Payments" active={location.pathname === '/payments'} />
                    )}
                    {user.role === 'Doctor' && (
                        <SidebarItem to="/salary" icon={CreditCard} label="Salary" active={location.pathname === '/salary'} />
                    )}
                    <SidebarItem to="/profile" icon={User} label="Profile" active={location.pathname === '/profile'} />
                </nav>

                <div className="pt-4 border-t border-slate-700">
                    <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all text-left">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-0 lg:ml-64 min-h-screen flex flex-col pb-20 lg:pb-0 transition-all duration-300">
                <header className="h-20 border-b border-slate-700 flex items-center justify-between px-4 lg:px-8 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
                    <div className="relative w-full max-w-xs md:max-w-md lg:w-96 mr-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        />
                    </div>

                    <div className="flex items-center space-x-3 lg:space-x-6 shrink-0">
                        {user.role !== 'Management' && (
                            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                                <Bell size={22} />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
                            </button>
                        )}
                        <div className="flex items-center space-x-3 pl-3 lg:pl-6 border-l border-slate-700">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-white leading-none">{user.name}</p>
                                <p className="text-xs text-slate-400 mt-1">{user.role}</p>
                            </div>
                            <img src={user.avatar} className="w-9 h-9 lg:w-10 lg:h-10 rounded-full border border-slate-600 shadow-sm" alt="Profile" />
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-4 lg:p-8">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </div>
            </main>

            {/* Bottom Navigation (Mobile) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 pb-safe z-50">
                <nav className="flex justify-around items-center h-16 px-1">
                    <Link to="/" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/' ? 'text-primary-400' : 'text-slate-500'}`}>
                        <LayoutDashboard size={20} />
                        <span className="text-[10px] font-medium mt-1">Home</span>
                    </Link>
                    <Link to="/appointments" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/appointments' ? 'text-primary-400' : 'text-slate-500'}`}>
                        <Calendar size={20} />
                        <span className="text-[10px] font-medium mt-1">Appts</span>
                    </Link>

                    <Link to="/doctors" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/doctors' ? 'text-primary-400' : 'text-slate-500'}`}>
                        <Users size={20} />
                        <span className="text-[10px] font-medium mt-1">Docs</span>
                    </Link>

                    {user.role === 'Management' && (
                        <Link to="/patients" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/patients' ? 'text-primary-400' : 'text-slate-500'}`}>
                            <Users size={20} />
                            <span className="text-[10px] font-medium mt-1">Pts</span>
                        </Link>
                    )}

                    {(user.role === 'Patient' || user.role === 'Management') && (
                        <Link to="/payments" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/payments' ? 'text-primary-400' : 'text-slate-500'}`}>
                            <CreditCard size={20} />
                            <span className="text-[10px] font-medium mt-1">Pay</span>
                        </Link>
                    )}
                    {user.role === 'Doctor' && (
                        <Link to="/salary" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/salary' ? 'text-primary-400' : 'text-slate-500'}`}>
                            <CreditCard size={20} />
                            <span className="text-[10px] font-medium mt-1">Salary</span>
                        </Link>
                    )}

                    <Link to="/profile" className={`flex flex-col items-center p-2 rounded-xl transition-colors ${location.pathname === '/profile' ? 'text-primary-400' : 'text-slate-500'}`}>
                        <User size={20} />
                        <span className="text-[10px] font-medium mt-1">Me</span>
                    </Link>
                </nav>
            </div>
        </div>
    )
}

export default DashboardLayout
