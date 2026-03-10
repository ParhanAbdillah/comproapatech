'use client'

import { useAuth } from '@/hooks/auth'
import Navigation from '@/app/(app)/Navigation'
import Loading from '@/app/(app)/Loading'
import { ReactNode } from 'react' // <--- Tambahkan ini

// 1. Berikan tipe data ReactNode untuk children
const AppLayout = ({ children }: { children: ReactNode }) => {
    const { user } = useAuth({ middleware: 'auth' })

    // Jika user belum termuat, tampilkan loading
    if (!user) {
        return <Loading />
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Kirim data user ke komponen Navigation */}
            <Navigation user={user} />

            <main>{children}</main>
        </div>
    )
}

export default AppLayout