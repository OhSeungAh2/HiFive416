import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/sections/About/About'
import Contact from '../components/sections/Contact/Contact'
import DevLog from '../components/sections/DevLog/DevLog'
import Hero from '../components/sections/Hero/Hero'
import Journey from '../components/sections/Journey/Journey'
import MoreWorks from '../components/sections/MoreWorks/MoreWorks'
import Projects from '../components/sections/Projects/Projects'
import Skills from '../components/sections/Skills/Skills'
import styles from './Home.module.css'

function Home() {
    const location = useLocation()

    useEffect(() => {
        const state = location.state as { scrollTo?: unknown } | null
        if (typeof state?.scrollTo !== 'string') return

        const frame = window.requestAnimationFrame(() => {
            const target = document.getElementById(state.scrollTo as string)
            if (!target) return

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
        })

        return () => window.cancelAnimationFrame(frame)
    }, [location.key, location.state])

    return (
        <div className={styles.sections}>
            <section id="hero" aria-label="소개"><Hero /></section>
            <section id="about" aria-label="About"><About /></section>
            <section id="skills" aria-label="Skills"><Skills /></section>
            <section id="projects" aria-label="Projects"><Projects /></section>
            <section id="more-works" aria-label="More Works"><MoreWorks /></section>
            <section id="journey" aria-label="Journey"><Journey /></section>
            <section id="dev-log" aria-label="Dev Log"><DevLog /></section>
            <section id="contact" aria-label="Contact"><Contact /></section>
        </div>
    )
}

export default Home
