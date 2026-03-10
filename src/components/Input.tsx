import { InputHTMLAttributes } from 'react'

export default function Input({ disabled = false, className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            disabled={disabled}
            className={`${className} border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm`}
        />
    )
}