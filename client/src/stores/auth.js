import { writable } from 'svelte/store';
import { navigate } from 'svelte-routing';
import { showToast } from './toast.js';
import { fetchPost } from '../util/fetchUtil.js';

function createAuthStore() {
    const { subscribe, set } = writable({
        user: null,
        isAuthenticated: false
    });

    return {
        subscribe,

        async signup(name, email, password, confirmPassword) {
            if (password !== confirmPassword) {
                showToast('Passwords do not match!', 'error');
                return;
            }

            if (password.length < 6) {
                showToast('Password must be at least 6 characters', 'error');
                return;
            }

            try {
                const response = await fetchPost('/api/auth/signup', { name, email, password });

                const data = await response.json();
                set({
                    user: data.user,
                    isAuthenticated: true
                });
                showToast('Account created successfully! Please login.', 'success');
                navigate('/login');
            } catch (error) {
                showToast(error.message, 'error');
            }
        },

        async login(email, password) {
            try {
                const response = await fetchPost('/api/auth/login', { email, password });
                const data = await response.json();

                set({
                    user: data.user,
                    isAuthenticated: true
                });
                showToast(`Welcome back, ${data.user.name}!`, 'success');
                navigate('/dashboard');
            }
            catch (error) {
                showToast(error.message, 'error');
            }
        },

        async logout() {
            const response = await fetchPost('/api/auth/logout', {});
            if (response.ok) {
                set({
                    user: null,
                    isAuthenticated: false
                });
                showToast('Logged out successfully', 'info');
                navigate('/');
            }
        },

        async forgotPassword(email) {
            const response = await fetchPost('/api/auth/forgot-password', { email });
            const data = await response.json();
            showToast(data.message, 'success');
            navigate('/login');
        },

        async checkSession() {
            const response = await fetchPost('/api/auth/verify-session', {});
            const data = await response.json();

            if (!data.user) {
                return false;
            }

            set({
                user: data.user,
                isAuthenticated: true
            });
            return true;
        }
    };
}

export const authStore = createAuthStore();
