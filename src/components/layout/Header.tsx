import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Header.module.css'

const menuItems = [
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Journey', target: 'journey' },
]

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuToggleRef = useRef<HTMLButtonElement>(null)

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <header className={styles.header}>
            <div className={`${styles.inner} container`}>
                <Link className={styles.brand} to="/" onClick={closeMenu}>
                    HiFive<span>416</span>
                </Link>
                <button
                    ref={menuToggleRef}
                    className={styles.menuToggle}
                    type="button"
                    aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
                <nav
                    id="primary-navigation"
                    className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
                    aria-label="주요 메뉴"
                    onKeyDown={(event) => {
                        if (event.key !== 'Escape') return
                        closeMenu()
                        menuToggleRef.current?.focus()
                    }}
                >
                    {menuItems.map((item) => (
                        <Link
                            key={item.target}
                            to="/"
                            state={{ scrollTo: item.target }}
                            onClick={closeMenu}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        className={styles.contactLink}
                        to="/"
                        state={{ scrollTo: 'contact' }}
                        onClick={closeMenu}
                    >
                        Say Hi!
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Header
