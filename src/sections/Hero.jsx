import React, { lazy, Suspense } from 'react'
import { words } from '../constants'
import Button from '../components/Button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import AnimatedCounter from '../components/AnimatedCounter'

// loaded separately, so the text appears before the 3D code arrives
const HeroExperience = lazy(() => import('../components/HeroModals/HeroExperience'))

const Hero = () => {
    useGSAP(()=>{
        gsap.fromTo(".hero-text h1", {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease:'power2.inOut'
        })
    })
  return (
    <section id="hero" className="relative overflow-hidden" >
        <div className="hero-layout">
        {/**LEFT: HERO CONTENT   */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
        <div className="flex flex-col gap-7">
        <div className="hero-text">
        <h1>
            Shaping
            <span className="slide">
                <span className="wrapper">
                    {words.map((word,index) => (
                        <span key={index} className="flex items-center md:gap-3 gap-1 pb-2">
                            <img 
                            src={word.imgPath}
                            alt={word.text}
                            className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-sky"
                            />
                            <span>{word.text}</span>
                        </span>
                    ))}
                </span>
            </span>
        </h1>

        <h1>into Real Projects</h1>
        <h1>that deliver results</h1>
        </div>
        <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
            Hi, I'm Yatin, a developer based in India with a passion to code.
        </p>
        <Button className="
        md:w-80 md:h-16 w-60 h-12
        "
        id="button"
        text="See my work"
        />
        </div>
        </header>
        {/*RIGHT 3D MODEL */}
        <figure className="w-full xl:w-auto">  {/*standalone piece of content*/}
            <div className='hero-3d-layout model-touch'>
                <Suspense fallback={null}>
                    <HeroExperience/>
                </Suspense>
            </div>
        </figure>
        </div>
        <AnimatedCounter/>
    </section>
  )
}

export default Hero