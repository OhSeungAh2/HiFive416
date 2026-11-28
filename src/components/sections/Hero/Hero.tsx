import { ArrowDown, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    type MotionValue,
} from 'motion/react'
import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

const keywords = [
    {
        label: 'PYTHON',
        position: 'python',
        drop: 350,
        rotation: -12,
        stiffness: 130,
        damping: 15,
        floatX: 12,
        floatY: 26,
        floatRotate: 6,
        duration: 4.2,
        delay: 0,
    },
    {
        label: 'AI DEVELOPER',
        position: 'aiDeveloper',
        drop: 410,
        rotation: 11,
        stiffness: 145,
        damping: 17,
        floatX: 18,
        floatY: 32,
        floatRotate: 7,
        duration: 4.8,
        delay: 0.14,
    },
    {
        label: 'DESIGN',
        position: 'design',
        drop: 320,
        rotation: -13,
        stiffness: 115,
        damping: 13,
        floatX: 9,
        floatY: 20,
        floatRotate: 5,
        duration: 3.6,
        delay: 0.28,
    },
    {
        label: 'COMPUTER VISION',
        position: 'computerVision',
        drop: 440,
        rotation: -10,
        stiffness: 150,
        damping: 18,
        floatX: 20,
        floatY: 35,
        floatRotate: 8,
        duration: 4.5,
        delay: 0.42,
    },
    {
        label: 'LANGGRAPH',
        position: 'langgraph',
        drop: 380,
        rotation: 10,
        stiffness: 125,
        damping: 14,
        floatX: 14,
        floatY: 24,
        floatRotate: 6,
        duration: 4,
        delay: 0.56,
    },
] as const

const keywordClasses = {
    python: styles.python,
    aiDeveloper: styles.aiDeveloper,
    design: styles.design,
    computerVision: styles.computerVision,
    langgraph: styles.langgraph,
}

const marqueeItems = ['DESIGN', 'CODE', 'EXPERIMENT', 'BUILD', 'AI']

type HeroKeywordProps = {
    keyword: (typeof keywords)[number]
    index: number
    scrollProgress: MotionValue<number>
    isHeroVisible: boolean
    shouldReduceMotion: boolean
    isMobile: boolean
}

function HeroKeyword({
    keyword,
    index,
    scrollProgress,
    isHeroVisible,
    shouldReduceMotion,
    isMobile,
}: HeroKeywordProps) {
    const motionScale = isMobile ? 0.65 : 1
    const scrollY = useTransform(
        scrollProgress,
        [0, 1],
        [0, shouldReduceMotion ? 0 : (-120 - index * 12) * motionScale],
    )
    const scrollRotate = useTransform(
        scrollProgress,
        [0, 1],
        [0, shouldReduceMotion ? 0 : index % 2 === 0 ? -3 : 3],
    )
    const scrollOpacity = useTransform(
        scrollProgress,
        [0, 0.8, 1],
        shouldReduceMotion ? [1, 1, 1] : [1, 0.95, 0.82],
    )
    const hoverX = useSpring(useMotionValue(0), { stiffness: 170, damping: 17 })
    const hoverY = useSpring(useMotionValue(0), { stiffness: 170, damping: 17 })
    const hoverRotate = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 })

    function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
        if (shouldReduceMotion || event.pointerType === 'touch') return
        const bounds = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2)
        const y = (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2)
        hoverX.set(-x * 14)
        hoverY.set(-y * 10)
        hoverRotate.set(x * 7)
    }

    function resetPointer() {
        hoverX.set(0)
        hoverY.set(0)
        hoverRotate.set(0)
    }

    const floatAnimation = {
        x: [0, keyword.floatX * motionScale, -keyword.floatX * 0.5 * motionScale, 0],
        y: [0, -keyword.floatY * motionScale, keyword.floatY * 0.55 * motionScale, 0],
        rotate: [0, keyword.floatRotate * motionScale, -keyword.floatRotate * 0.65 * motionScale, 0],
    }

    const floatTransition = {
        x: {
            duration: keyword.duration,
            repeat: Infinity,
            repeatType: 'mirror' as const,
            ease: 'easeInOut' as const,
            delay: keyword.delay + 1.1,
        },
        y: {
            duration: keyword.duration + 0.7,
            repeat: Infinity,
            repeatType: 'mirror' as const,
            ease: 'easeInOut' as const,
            delay: keyword.delay + 1.1,
        },
        rotate: {
            duration: keyword.duration + 1.2,
            repeat: Infinity,
            repeatType: 'mirror' as const,
            ease: 'easeInOut' as const,
            delay: keyword.delay + 1.1,
        },
    }

    return (
        <motion.span
            className={`${styles.keywordPosition} ${keywordClasses[keyword.position]}`}
            style={{ y: scrollY, rotate: scrollRotate, opacity: scrollOpacity }}
        >
            <motion.span
                className={styles.entryLayer}
                initial={shouldReduceMotion ? false : { y: -keyword.drop * motionScale, rotate: keyword.rotation - 12, opacity: 0 }}
                animate={{ y: 0, rotate: keyword.rotation, opacity: 1 }}
                transition={{
                    type: 'spring',
                    stiffness: keyword.stiffness,
                    damping: keyword.damping,
                    mass: 0.85,
                    delay: shouldReduceMotion ? 0 : keyword.delay,
                }}
            >
                <motion.span
                    className={styles.floatingLayer}
                    animate={isHeroVisible && !shouldReduceMotion ? floatAnimation : { x: 0, y: 0, rotate: 0 }}
                    transition={isHeroVisible && !shouldReduceMotion ? floatTransition : { duration: 0 }}
                >
                    <motion.span
                        className={styles.keyword}
                        style={{ x: hoverX, y: hoverY, rotate: hoverRotate }}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                        onPointerMove={handlePointerMove}
                        onPointerLeave={resetPointer}
                    >
                        {keyword.label}
                    </motion.span>
                </motion.span>
            </motion.span>
        </motion.span>
    )
}

type HeroStarProps = {
    className: string
    colorClassName: string
    path: string
    scrollProgress: MotionValue<number>
    pointerX: MotionValue<number>
    isHeroVisible: boolean
    shouldReduceMotion: boolean
    index: number
    isMobile: boolean
}

function HeroStar({
    className,
    colorClassName,
    path,
    scrollProgress,
    pointerX,
    isHeroVisible,
    shouldReduceMotion,
    index,
    isMobile,
}: HeroStarProps) {
    const motionScale = isMobile ? 0.65 : 1
    const scrollY = useTransform(
        scrollProgress,
        [0, 1],
        [0, shouldReduceMotion ? 0 : (index === 0 ? -85 : -55) * motionScale],
    )
    const scrollRotate = useTransform(scrollProgress, [0, 1], [0, shouldReduceMotion ? 0 : index === 0 ? 8 : -7])
    const pointerOffset = useTransform(
        pointerX,
        [-1, 1],
        shouldReduceMotion ? [0, 0] : [index === 0 ? -7 : 7, index === 0 ? 7 : -7],
    )

    return (
        <motion.span className={className} style={{ y: scrollY, rotate: scrollRotate, x: pointerOffset }}>
            <motion.svg
                className={colorClassName}
                viewBox="0 0 48 48"
                aria-hidden="true"
                animate={isHeroVisible && !shouldReduceMotion ? { y: [0, -8, 0], rotate: [0, 4, 0] } : { y: 0, rotate: 0 }}
                transition={
                    isHeroVisible && !shouldReduceMotion
                        ? { duration: index === 0 ? 4.4 : 5.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0 }
                }
            >
                <path d={path} />
            </motion.svg>
        </motion.span>
    )
}

function Hero() {
    const heroRef = useRef<HTMLDivElement>(null)
    const [isMarqueePaused, setIsMarqueePaused] = useState(false)
    const shouldReduceMotion = useReducedMotion() ?? false
    const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches)
    const isHeroVisible = useInView(heroRef, { amount: 0.1, initial: true })
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start 80px', 'end start'] })
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
        skipInitialAnimation: true,
    })
    const titleY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : isMobile ? -32 : -48])
    const titleScale = useTransform(smoothProgress, [0, 1], [1, shouldReduceMotion ? 1 : 0.96])
    const titleOpacity = useTransform(smoothProgress, [0, 1], [1, shouldReduceMotion ? 1 : 0.86])
    const introY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : isMobile ? -20 : -30])
    const pointerX = useSpring(useMotionValue(0), { stiffness: 70, damping: 24 })

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 768px)')
        const handleChange = (event: MediaQueryListEvent) => setIsMobile(event.matches)
        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
        if (shouldReduceMotion || event.pointerType === 'touch') return
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2)
    }

    function resetPointer() {
        pointerX.set(0)
    }

    return (
        <div
            className={styles.hero}
            ref={heroRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
        >
            <div className={styles.content}>
                <p className={styles.eyebrow}>2026 DEVELOPER PORTFOLIO</p>
                <div className={styles.stage}>
                    <motion.h1 className={styles.title} style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}>
                        <span className={styles.titleHello}>HELLO,</span>
                        <span className={styles.titleWorld}>WORLD!</span>
                    </motion.h1>
                    {keywords.map((keyword, index) => (
                        <HeroKeyword
                            key={keyword.label}
                            keyword={keyword}
                            index={index}
                            scrollProgress={smoothProgress}
                            isHeroVisible={isHeroVisible}
                            shouldReduceMotion={shouldReduceMotion}
                            isMobile={isMobile}
                        />
                    ))}
                    <HeroStar
                        className={styles.starYellowPosition}
                        colorClassName={styles.starYellow}
                        path="M24 0c3.5 15.5 8.5 20.5 24 24-15.5 3.5-20.5 8.5-24 24C20.5 32.5 15.5 27.5 0 24 15.5 20.5 20.5 15.5 24 0Z"
                        scrollProgress={smoothProgress}
                        pointerX={pointerX}
                        isHeroVisible={isHeroVisible}
                        shouldReduceMotion={shouldReduceMotion}
                        index={0}
                        isMobile={isMobile}
                    />
                    <HeroStar
                        className={styles.starPinkPosition}
                        colorClassName={styles.starPink}
                        path="M24 0c3.5 15.5 8.5 20.5 24 24-15.5 3.5-20.5 8.5-24 24C20.5 32.5 15.5 27.5 0 24 15.5 20.5 20.5 15.5 24 0Z"
                        scrollProgress={smoothProgress}
                        pointerX={pointerX}
                        isHeroVisible={isHeroVisible}
                        shouldReduceMotion={shouldReduceMotion}
                        index={1}
                        isMobile={isMobile}
                    />
                </div>
                <motion.div className={styles.intro} style={{ y: introY }}>
                    <h2>Design meets AI.</h2>
                    <p>웹디자인 경험을 바탕으로 AI를 서비스로 구현하는 개발자.</p>
                    <Link
                        className={styles.scrollLink}
                        to="/"
                        state={{ scrollTo: 'projects' }}
                        aria-label="프로젝트 섹션으로 이동"
                    >
                        <ArrowDown aria-hidden="true" />
                    </Link>
                </motion.div>
            </div>
            <div className={styles.marquee}>
                <div
                    className={`${styles.marqueeTrack} ${isMarqueePaused || !isHeroVisible || shouldReduceMotion ? styles.paused : ''}`}
                >
                    {[0, 1].map((copy) => (
                        <div className={styles.marqueeGroup} key={copy} aria-hidden={copy === 1}>
                            {marqueeItems.map((item) => (
                                <span className={styles.marqueeItem} key={item}>
                                    <span className={styles.marqueeSpark} aria-hidden="true">✳</span>
                                    {item}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
                <button
                    className={styles.marqueeToggle}
                    type="button"
                    aria-label={isMarqueePaused ? 'Marquee 재생' : 'Marquee 일시 정지'}
                    aria-pressed={isMarqueePaused}
                    onClick={() => setIsMarqueePaused((paused) => !paused)}
                >
                    {isMarqueePaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                </button>
            </div>
        </div>
    )
}

export default Hero
