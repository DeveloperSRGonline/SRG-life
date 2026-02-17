import { create } from 'zustand';
import * as authApi from '../api/auth';

const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem('token'),
    loading: true,

    login: async (data) => {
        const res = await authApi.login(data);
        localStorage.setItem('token', res.token);
        set({ user: res.user, token: res.token });
        return res;
    },

    register: async (data) => {
        const res = await authApi.register(data);
        localStorage.setItem('token', res.token);
        set({ user: res.user, token: res.token });
        return res;
    },

    loadUser: async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) { set({ loading: false }); return; }
            const res = await authApi.getMe();
            set({ user: res.user, loading: false });
        } catch {
            localStorage.removeItem('token');
            set({ user: null, token: null, loading: false });
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
    },
}));

export default useAuthStore;
