import useSWR from 'swr'
import axios from '@/lib/axios'
import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'

// 1. Definisikan tipe data User agar tidak 'any'
interface User {
    id: number
    name: string
    email: string
    email_verified_at?: string
}

interface UseAuthProps {
    middleware?: 'auth' | 'guest'
    redirectIfAuthenticated?: string
}

export const useAuth = ({ middleware, redirectIfAuthenticated }: UseAuthProps = {}) => {
    const router = useRouter()
    const params = useParams()

    // 2. Beri tahu useSWR bahwa data yang dikembalikan adalah tipe 'User'
    const { data: user, error, mutate } = useSWR<User>('/api/user', () =>
        axios
            .get('/api/user')
            .then(res => res.data)
            .catch(error => {
                if (error.response?.status !== 409) throw error
                router.push('/verify-email')
            }),
    )

    const csrf = () => axios.get('/sanctum/csrf-cookie')

    const register = async ({ ...props }: any) => {
        await csrf()
        try {
            await axios.post('/register', props)
            mutate()
        } catch (error: any) {
            if (error.response?.status !== 422) throw error
            throw error
        }
    }

    const login = async ({ ...props }: any) => {
        await csrf()
        try {
            await axios.post('/login', props)
            mutate()
        } catch (error: any) {
            if (error.response?.status !== 422) throw error
            throw error
        }
    }

    const forgotPassword = async ({ ...props }: any) => {
        await csrf()
        try {
            await axios.post('/forgot-password', props)
        } catch (error: any) {
            if (error.response?.status !== 422) throw error
            throw error
        }
    }

    const resetPassword = async ({ ...props }: any) => {
        await csrf()
        try {
            await axios.post('/reset-password', { token: params.token, ...props })
            router.push('/login?reset=' + btoa('password-reset'))
        } catch (error: any) {
            if (error.response?.status !== 422) throw error
            throw error
        }
    }

    const resendEmailVerification = ({ ...props }: any) => {
        axios
            .post('/email/verification-notification', props)
            .then(res => res.data.status)
    }

    const logout = async () => {
        if (!error) {
            await axios.post('/logout').then(() => mutate())
        }
        window.location.pathname = '/login'
    }

    useEffect(() => {
        if (middleware === 'guest' && redirectIfAuthenticated && user)
            router.push(redirectIfAuthenticated)
        if (
            window.location.pathname === '/verify-email' &&
            user?.email_verified_at &&
            redirectIfAuthenticated
        )
            router.push(redirectIfAuthenticated)
        if (middleware === 'auth' && error) logout()
    }, [user, error])

    return {
        user,
        register,
        login,
        forgotPassword,
        resetPassword,
        resendEmailVerification,
        logout,
    }
}