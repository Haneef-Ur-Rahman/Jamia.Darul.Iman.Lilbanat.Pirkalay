import { useState, useEffect } from 'react'

export default function Modal({ isOpen, onClose, delay = 0, children }) {
    const [showDelayed, setShowDelayed] = useState(delay === 0)

    useEffect(() => {
        if (!isOpen) {
            setShowDelayed(delay === 0)
            return
        }

        if (delay > 0) {
            const timer = setTimeout(() => {
                setShowDelayed(true)
            }, delay)
            return () => clearTimeout(timer)
        }
    }, [isOpen, delay])

    const isVisible = isOpen && showDelayed

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose()
        }
        if (isVisible) {
            document.addEventListener('keydown', handleEsc)
            document.body.style.overflow = 'hidden'
        }
        return () => {
            document.removeEventListener('keydown', handleEsc)
            document.body.style.overflow = 'unset'
        }
    }, [isVisible, onClose])

    if (!isVisible) return null

    return (
        <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn p-4"
            onClick={onClose}
        >
            <div
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scaleIn"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 text-gray-400 hover:text-brand-maroon transition p-1 rounded-full hover:bg-gray-100"
                    aria-label="Close"
                >
                    <span className="material-symbols-outlined text-3xl">close</span>
                </button>
                <div className="p-6">{children}</div>
            </div>
        </div>
    )
}
