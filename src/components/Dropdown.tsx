import React, { useState, useContext, createContext, Fragment, ReactNode, Dispatch, SetStateAction } from 'react'
import { Menu, Transition } from '@headlessui/react'
import Link, { LinkProps } from 'next/link'

// 1. Definisi Tipe Data (Interface)
interface DropdownContextProps {
    open: boolean
    setOpen: Dispatch<SetStateAction<boolean>>
    toggleOpen: () => void
}

interface DropdownProps {
    align?: 'left' | 'top' | 'right'
    width?: '48' | string
    contentClasses?: string
    children: ReactNode
}

interface DropdownLinkProps {
    children: ReactNode
    className?: string
    href?: string
    onClick?: () => void
}

// 2. Context untuk mengelola State Dropdown
const DropDownContext = createContext<DropdownContextProps | undefined>(undefined)

const Dropdown = ({
    align = 'right',
    width = '48',
    contentClasses = 'py-1 bg-white',
    children,
}: DropdownProps) => {
    let alignmentClasses = 'origin-top'

    if (align === 'left') {
        alignmentClasses = 'origin-top-left left-0'
    } else if (align === 'top') {
        alignmentClasses = 'origin-top'
    } else if (align === 'right') {
        alignmentClasses = 'origin-top-right right-0'
    }

    let widthClass = ''
    if (width === '48') {
        widthClass = 'w-48'
    }

    return (
        <Menu as="div" className="relative">
            {({ open }) => (
                <>
                    <Menu.Button as={Fragment}>{children}</Menu.Button>

                    <Transition
                        as={Fragment}
                        show={open}
                        enter="transition ease-out duration-200"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95">
                        <div
                            className={`absolute z-50 mt-2 rounded-md shadow-lg ${alignmentClasses} ${widthClass}`}>
                            <Menu.Items
                                static
                                className={`rounded-md ring-1 ring-black ring-opacity-5 ${contentClasses}`}>
                                {children}
                            </Menu.Items>
                        </div>
                    </Transition>
                </>
            )}
        </Menu>
    )
}

// Sub-Komponen: Trigger
const Trigger = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <Menu.Button as={Fragment}>{children}</Menu.Button>
        </>
    )
}

// Sub-Komponen: Content
const Content = ({
    align = 'right',
    width = '48',
    contentClasses = 'py-1 bg-white',
    children,
}: DropdownProps) => {
    let alignmentClasses = 'origin-top'

    if (align === 'left') {
        alignmentClasses = 'origin-top-left left-0'
    } else if (align === 'top') {
        alignmentClasses = 'origin-top'
    } else if (align === 'right') {
        alignmentClasses = 'origin-top-right right-0'
    }

    let widthClass = 'w-48'
    if (width !== '48') {
        widthClass = width
    }

    return (
        <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95">
            <div
                className={`absolute z-50 mt-2 rounded-md shadow-lg ${alignmentClasses} ${widthClass}`}>
                <Menu.Items
                    static
                    className={`rounded-md ring-1 ring-black ring-opacity-5 ${contentClasses}`}>
                    {children}
                </Menu.Items>
            </div>
        </Transition>
    )
}

// Sub-Komponen: DropdownLink
const DropdownLink = ({ children, className = '', href, onClick }: DropdownLinkProps) => (
    <Menu.Item>
        {({ active }) => {
            const classes = `block w-full px-4 py-2 text-left text-sm leading-5 text-gray-700 ${
                active ? 'bg-gray-100' : ''
            } focus:outline-none transition duration-150 ease-in-out ${className}`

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

Dropdown.Trigger = Trigger
Dropdown.Content = Content
Dropdown.Link = DropdownLink

export default Dropdown