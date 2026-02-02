import React from 'react'
import useStore from '../../../store/useStore'
import { User, Mail, Shield, Smartphone, MapPin, Camera } from 'lucide-react'

const ProfileField = ({ label, value, icon: Icon }) => (
    <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl border border-slate-700">
        <div className="flex items-center space-x-4">
            <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                <Icon size={18} />
            </div>
            <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{label}</p>
                <p className="text-sm font-medium text-slate-200">{value}</p>
            </div>
        </div>
        <button className="text-primary-400 text-xs font-bold hover:underline">Edit</button>
    </div>
)

const ProfilePage = () => {
    const { user } = useStore()

    if (!user) return null

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
                <p className="text-slate-400 mt-1">Manage your account information and preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 text-center shadow-sm h-fit">
                        <div className="relative w-32 h-32 mx-auto mb-6">
                            <img
                                src={user.avatar}
                                className="w-full h-full rounded-full border-4 border-slate-700 shadow-xl"
                                alt="Avatar"
                            />
                            <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full border-4 border-slate-800 hover:bg-primary-700 transition-colors">
                                <Camera size={16} />
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                        <p className="text-primary-400 font-medium text-sm mt-1">{user.role}</p>

                        <div className="mt-8 pt-8 border-t border-slate-700 space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Account Status</span>
                                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md font-bold text-xs uppercase">Active</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Member Since</span>
                                <span className="text-white font-medium">January 2024</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Info */}
                <div className="lg:col-span-2">
                    <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-sm h-full">
                        <h3 className="text-lg font-bold text-white mb-6">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <ProfileField label="Full Name" value={user.name} icon={User} />
                            <ProfileField label="Email Address" value={user.email} icon={Mail} />
                            <ProfileField label="Phone Number" value="+1 (555) 123-4567" icon={Smartphone} />
                            <ProfileField label="Gender" value={user.gender || 'Not specified'} icon={User} />
                            {user.role !== 'Patient' && (
                                <ProfileField
                                    label={user.role === 'Doctor' ? 'Specialist' : 'Receptionist'}
                                    value="General Practice"
                                    icon={Shield}
                                />
                            )}
                        </div>

                        <h3 className="text-lg font-bold text-white mb-6">Clinic Details</h3>
                        <div className="grid grid-cols-1 gap-4">
                            <ProfileField label="Clinic Location" value="123 Medical Plaza, New York, NY" icon={MapPin} />
                        </div>

                        <div className="mt-10 flex justify-end space-x-4">
                            <button className="px-6 py-3 bg-slate-900 text-slate-300 font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all">
                                Cancel
                            </button>
                            <button className="px-6 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage
