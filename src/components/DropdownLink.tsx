import Link from 'next/link'
import { Menu } from '@headlessui/react'
import { ReactNode } from 'react'

interface DropdownLinkProps {
    href?: string
    onClick?: () => void
    children: ReactNode
}

const DropdownLink = ({ children, href, onClick }: DropdownLinkProps) => (
    <Menu.Item>
        {({ active }) => {
            const classes = `w-full text-left block px-4 py-2 text-sm leading-5 text-gray-700 ${
                active ? 'bg-gray-100' : ''
            } focus:outline-none transition duration-150 ease-in-out`

            if (href) {
                return (
                    <Link href={href} className={classes}>
                        {children}
                    </Link>
                )
            }

            return (
                <button type="button" onClick={onClick} className={classes}>
                    {children}
                </button>
            )
        }}
    </Menu.Item>
)

export const DropdownButton = ({ children, ...props }) => (
    <Menu.Item>
        {({ active }) => (
            <button
                className={`w-full text-left block px-4 py-2 text-sm leading-5 text-gray-700 ${
                    active ? 'bg-gray-100' : ''
                } focus:outline-none transition duration-150 ease-in-out`}
                {...props}>
                {children}
            </button>
        )}
    </Menu.Item>
)

export default DropdownLink
