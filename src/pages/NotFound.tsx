import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
    return (
        <div className={`${styles.page} container`}>
            <p className={styles.code}>404</p>
            <h1>페이지를 찾을 수 없습니다.</h1>
            <Link to="/">메인 페이지로 이동</Link>
        </div>
    )
}

export default NotFound
