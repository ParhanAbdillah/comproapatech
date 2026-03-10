// 1. Tambahkan import tipe data dari React
import { ButtonHTMLAttributes } from 'react'

// 2. Tambahkan tipe data pada parameter ({ ... }: ButtonHTMLAttributes<HTMLButtonElement>)
export default function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={`${className} inline-flex items-center ...`}
        />
    )
}