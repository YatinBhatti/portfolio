// soft daylight to match the light palette
const HeroLights = () => {
  return (
    <>
      <hemisphereLight args={["#fbfbfb", "#ffddae", 1.3]} />
      <directionalLight position={[3, 6, 6]} intensity={1.4} color="#fff3e2" />
      <directionalLight position={[-6, 4, 2]} intensity={0.9} color="#c6e7ff" />
      <pointLight position={[1, 2, -2]} intensity={6} color="#ffddae" />
    </>
  )
}

export default HeroLights
