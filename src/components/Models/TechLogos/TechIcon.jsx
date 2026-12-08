import { useMediaQuery } from 'react-responsive'
import LazyCanvas from '../../LazyCanvas'
import { Environment, Float, Lightformer, OrbitControls, useGLTF } from '@react-three/drei'
import React, { useEffect } from 'react'
import * as THREE from "three"
const TechIcon = ({model}) => {
    const scene=useGLTF(model.modelPath);
    const isTablet=useMediaQuery({query:"(max-width: 1024px)"})
    useEffect(()=>{
        if(model.name==="Interactive Developer"){
            scene.scene.traverse((child)=>{
                if(child.isMesh&&child.name==="Object_5"){
                    child.material=new THREE.MeshStandardMaterial({
                        color:"white"
                    })
                }
            })
        }
    },[])
  return (
    <LazyCanvas>
        <ambientLight intensity={0.8} color="#fbfbfb"/>
        <directionalLight position={[5,5,5]} intensity={1.5} color="#fff3e2"/>
        <directionalLight position={[-5,2,3]} intensity={0.8} color="#c6e7ff"/>
        {/* small reflection map built in the browser, so no HDR download */}
        <Environment resolution={64}>
            <Lightformer position={[0,4,4]} scale={6} intensity={2} color="#fbfbfb"/>
            <Lightformer position={[-5,0,2]} scale={4} intensity={1} color="#c6e7ff"/>
            <Lightformer position={[5,-1,2]} scale={4} intensity={1} color="#ffddae"/>
        </Environment>
        {/* off on touch screens so swiping scrolls the page */}
        {!isTablet && <OrbitControls enableZoom={false}/>}
        <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
            <group scale={model.scale} rotation={model.rotation}>
                <primitive object={scene.scene}/>
            </group>
        </Float>
    </LazyCanvas>
  )
}

export default TechIcon