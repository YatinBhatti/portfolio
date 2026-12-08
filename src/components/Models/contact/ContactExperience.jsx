import { OrbitControls } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";

import LazyCanvas from "../../LazyCanvas";
import Computer from "./Computer";

const ContactExperience = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    // nothing here animates, so only redraw when the view changes
    <LazyCanvas frameloop="demand" shadows camera={{ position: [0, 3, 7], fov: 45 }}>
      <hemisphereLight args={["#fbfbfb", "#ffddae", 1.4]} />
      <directionalLight position={[5, 9, 1]} castShadow intensity={2} color="#fff3e2" />
      <directionalLight position={[-5, 4, 4]} intensity={0.8} color="#c6e7ff" />

      {!isTablet && (
        <OrbitControls
          enableZoom={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2}
        />
      )}

      <mesh receiveShadow position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#ffddae" />
      </mesh>

      <group scale={0.03} position={[0, -1.49, -2]}>
        <Computer />
      </group>
    </LazyCanvas>
  );
};

export default ContactExperience;
