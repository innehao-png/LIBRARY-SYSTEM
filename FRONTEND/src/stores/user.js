import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
    state: () => ({
        id: null,
        name: null,
        email: null,
        role: null,
        profile_image: null,
        profile_thumbnail: null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.id,
    },
    actions: {
        // User state management
        setState(user) {
            this.id = user.id
            this.name = user.name
            this.email = user.email
            this.role = user.role
            this.profile_image = user.profile_image ?? null
            this.profile_thumbnail = user.profile_thumbnail ?? null
        },
        resetState() {
            this.id = null
            this.name = null
            this.email = null
            this.role = null
            this.profile_image = null
            this.profile_thumbnail = null
        },

        // User Sanctum Token management
        setSanctumToken(token) {
            localStorage.setItem('SANCTUM-TOKEN', token)
        },
        getSanctumToken() {
            return localStorage.getItem('SANCTUM-TOKEN')
        },
        removeSanctumToken() {
            localStorage.removeItem('SANCTUM-TOKEN')
        },

        // Reset user state and remove Sanctum token (e.g., on sign out)
        reset() {
            this.resetState()
            this.removeSanctumToken()
        },
    },
    persist: true,
})
