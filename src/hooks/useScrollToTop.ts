import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function useScrollToTop() {
    const { key, state } = useLocation()

    useEffect(() => {
        const navigationState = state as { scrollTo?: unknown } | null
        if (typeof navigationState?.scrollTo === 'string') return
        window.scrollTo({ top: 0, behavior: 'auto' })
    }, [key, state])
}

export default useScrollToTop
