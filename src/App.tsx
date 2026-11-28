import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import useScrollToTop from './hooks/useScrollToTop'

function App() {
    return (
        <HashRouter>
            <ScrollToTop />
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="projects/:id" element={<ProjectDetail />} />
                    <Route path="404" element={<NotFound />} />
                    <Route path="*" element={<Navigate to="/404" replace />} />
                </Route>
            </Routes>
        </HashRouter>
    )
}

function ScrollToTop() {
    useScrollToTop()
    return null
}

export default App
