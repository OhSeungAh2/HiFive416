import { Link, useParams } from 'react-router-dom'
import styles from './ProjectDetail.module.css'

function ProjectDetail() {
    const { id } = useParams()

    return (
        <div className={`${styles.page} container`}>
            <h1>프로젝트 상세</h1>
            <p>{id} 프로젝트 페이지를 준비하고 있습니다.</p>
            <Link to="/">메인 페이지로 돌아가기</Link>
        </div>
    )
}

export default ProjectDetail
