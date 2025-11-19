import { writable } from 'svelte/store';

export const toastStore = writable(null);

export function showToast(message, type = 'info') {
    toastStore.set({ message, type });
    setTimeout(() => {
        toastStore.set(null);
    }, 4000);
}