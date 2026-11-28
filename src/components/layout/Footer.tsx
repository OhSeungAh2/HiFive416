import { ArrowUp, CodeXml } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
    function scrollToTop() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }

    return (
        <footer className={styles.footer}>
            <div className={`${styles.inner} container`}>
                <Link className={styles.brand} to="/" aria-label="HiFive416 메인 페이지">
                    HiFive416
                </Link>
                <nav className={styles.links} aria-label="외부 링크">
                    <a href="https://github.com/OhSeungAh2" target="_blank" rel="noreferrer">
                        <CodeXml aria-hidden="true" />
                        GitHub
                    </a>
                    <a href="https://sdesign416.tistory.com/" target="_blank" rel="noreferrer">
                        기술 블로그
                    </a>
                </nav>
                <p className={styles.copyright}>© {new Date().getFullYear()} HiFive416</p>
                <button className={styles.topButton} type="button" onClick={scrollToTop}>
                    <ArrowUp aria-hidden="true" />
                    <span>페이지 상단으로</span>
                </button>
            </div>
        </footer>
    )
}

export default Footer
