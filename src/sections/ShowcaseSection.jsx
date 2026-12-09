import React, { useRef , useEffect } from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
gsap.registerPlugin(ScrollTrigger)
const ShowcaseSection = () => {
    const sectionRef=useRef(null);
    const project1Ref=useRef(null);
    const project2Ref=useRef(null);
    const project3Ref=useRef(null);

    

useGSAP(()=>{
    const projects=[project1Ref.current, project2Ref.current, project3Ref.current];

    projects.forEach((card,index)=>{
       gsap.fromTo(
        card,{
            y:50,opacity:0
        },
        {
            y:0,opacity:1,duration:1,delay:0.3*(index+1),
            scrollTrigger:{
                trigger:card,
                start:'top bottom-=100',
            }
        }
       )
    })
    gsap.fromTo(sectionRef.current, 
        {
        opacity: 0}, 
        {
        opacity: 1,
        duration: 1.5,
    })
},[])

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
        <div className='w-full' >
            <div className="showcaselayout">
                {/**LEFT SIDE */}
                <div ref={project1Ref} className='first-project-wrapper' >
                    <div className='image-wrapper' >
                    <img src="/images/project1.webp" alt="ryde"/>
                    </div>
                    <div className="text-content">
                        <h2>Eloomin — A social networking app focused on authentic connections</h2>
                        <p className="text-white-50 md:text-xl">A cross-platform social media application built with React Native CLI,
        featuring real-time messaging with WebSockets, push notifications,
        geolocation and Apple in-app subscriptions.</p>
                    </div>
                </div>
                {/**RIGHT SIDE */}
                <div ref={project2Ref} className="project-list-wrapper overflow-hidden">
                    <div className="project">
                        <div className='image-wrapper bg-[#ffefdb]'>
                        <img src="/images/project2.webp" alt="library management platform"/>
                        </div>
                        <div>
                            <h2>HireRocks — Employee Productivity Tracking App</h2>
                        </div>
                    </div>
                    <div ref={project3Ref} className="project">
                        <div className='image-wrapper bg-[#ffe7eb]'>
                        <img src="/images/project3.webp" alt="YC Directory"/>
                        </div>
                        <div>
                            <h2>Peace Accord — Real-Time Polling Platform</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ShowcaseSection