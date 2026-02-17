import useAuthStore from '../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Mail, Clock } from 'lucide-react';

export default function ProfilePage() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="max-w-md mx-auto p-4 md:p-8">
            <h1 className="text-2xl font-bold text-surface-900 mb-6">Profile</h1>

            <div className="card p-6 text-center mb-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-4">
                    <User size={36} className="text-white" />
                </div>
                <p className="text-xl font-bold text-surface-900">{user?.name || 'User'}</p>
                <p className="text-sm text-surface-500 flex items-center justify-center gap-1 mt-1">
                    <Mail size={14} /> {user?.email}
                </p>
                <p className="text-xs text-surface-400 flex items-center justify-center gap-1 mt-2">
                    <Clock size={12} /> Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                </p>
            </div>

            <button onClick={handleLogout} className="btn btn-danger w-full py-3">
                <LogOut size={18} /> Sign Out
            </button>
        </div>
    );
}
