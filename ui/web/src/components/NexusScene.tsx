import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Stars, Text, Line } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, useMemo } from "react";
import { palette } from "../styles/tokens";
import { useNexusStore } from "../state/useNexusStore";
import * as THREE from "three";

interface TargetNode {
  id: string;
  position: [number, number, number];
  color: string;
  label: string;
  status: "discovered" | "exploited" | "active" | "compromised";
  orbit: "recon" | "exploit" | "post";
}

const generateTargets = (): TargetNode[] => {
  const count = 8;
  const radius = 4;
  const targets: TargetNode[] = [];
  
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const height = (Math.random() - 0.5) * 3;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    
    const statuses: TargetNode["status"][] = ["discovered", "exploited", "active", "compromised"];
    const orbits: TargetNode["orbit"][] = ["recon", "exploit", "post"];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const orbit = orbits[Math.floor(Math.random() * orbits.length)];
    
    const colors: Record<TargetNode["status"], string> = {
      discovered: palette.neonCyan,
      exploited: palette.neonViolet,
      active: "#ffa500",
      compromised: "#ff5f6d",
    };
    
    targets.push({
      id: `target-${i}`,
      position: [x, height, z],
      color: colors[status],
      label: `10.10.10.${100 + i}`,
      status,
      orbit,
    });
  }
  
  return targets;
};

function TargetNode({ node, isActive }: { node: TargetNode; isActive: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (isActive || hovered) {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
        meshRef.current.scale.setScalar(scale);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });
  
  const size = isActive ? 0.4 : hovered ? 0.35 : 0.3;
  
  return (
    <group position={node.position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={isActive ? 1.5 : hovered ? 1.2 : 0.8}
        />
      </mesh>
      {(hovered || isActive) && (
        <Text
          position={[0, size + 0.5, 0]}
          fontSize={0.3}
          color={node.color}
          anchorX="center"
          anchorY="middle"
        >
          {node.label}
        </Text>
      )}
      {isActive && (
        <mesh>
          <ringGeometry args={[size + 0.3, size + 0.5, 32]} />
          <meshBasicMaterial
            color={node.color}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

function ConnectionLine({ from, to, color }: { from: [number, number, number]; to: [number, number, number]; color: string }) {
  const points = useMemo(() => [new THREE.Vector3(...from), new THREE.Vector3(...to)], [from, to]);
  
  return (
    <Line
      points={points}
      color={color}
      lineWidth={2}
      opacity={0.4}
      transparent
    />
  );
}

function TargetGraph() {
  const targets = useMemo(() => generateTargets(), []);
  const lastEvent = useNexusStore((state) => state.lastEvent);
  const [activeTarget, setActiveTarget] = useState<string | null>(null);
  
  useEffect(() => {
    if (lastEvent) {
      // Find target matching event orbit
      const matchingTarget = targets.find((t) => t.orbit === lastEvent.orbit);
      if (matchingTarget) {
        setActiveTarget(matchingTarget.id);
        setTimeout(() => setActiveTarget(null), 2000);
      }
    }
  }, [lastEvent, targets]);
  
  // Generate connections (connect each target to center and some to neighbors)
  const connections = useMemo(() => {
    const conns: Array<{ from: [number, number, number]; to: [number, number, number]; color: string }> = [];
    const center: [number, number, number] = [0, 0, 0];
    
    targets.forEach((target) => {
      // Connect to center
      conns.push({
        from: center,
        to: target.position,
        color: target.color,
      });
      
      // Connect to some neighbors
      if (Math.random() > 0.6) {
        const neighbor = targets[Math.floor(Math.random() * targets.length)];
        if (neighbor.id !== target.id) {
          conns.push({
            from: target.position,
            to: neighbor.position,
            color: palette.neonCyan,
          });
        }
      }
    });
    
    return conns;
  }, [targets]);
  
  return (
    <>
      {/* Center core */}
      <Sphere args={[0.6, 64, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color={palette.stealthGray}
          emissive={palette.neonViolet}
          emissiveIntensity={0.8}
          wireframe
        />
      </Sphere>
      
      {/* Connections */}
      {connections.map((conn, idx) => (
        <ConnectionLine key={idx} {...conn} />
      ))}
      
      {/* Target nodes */}
      {targets.map((target) => (
        <TargetNode
          key={target.id}
          node={target}
          isActive={activeTarget === target.id}
        />
      ))}
    </>
  );
}

function EventPulse() {
  const lastEvent = useNexusStore((state) => state.lastEvent);
  const pulseRef = useRef<THREE.Mesh>(null);
  
  useEffect(() => {
    if (lastEvent && pulseRef.current) {
      pulseRef.current.scale.setScalar(0.5);
      const animate = () => {
        if (pulseRef.current) {
          const scale = pulseRef.current.scale.x + 0.05;
          if (scale < 2) {
            pulseRef.current.scale.setScalar(scale);
            requestAnimationFrame(animate);
          } else {
            pulseRef.current.scale.setScalar(0.5);
          }
        }
      };
      animate();
    }
  }, [lastEvent]);
  
  if (!lastEvent) return null;
  
  const colors: Record<string, string> = {
    recon: palette.neonCyan,
    exploit: palette.neonViolet,
    post: "#ffa500",
  };
  
  return (
    <mesh ref={pulseRef} position={[0, 0, 0]}>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshBasicMaterial
        color={colors[lastEvent.orbit] || palette.neonCyan}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

export default function NexusScene() {
  return (
    <Canvas camera={{ position: [0, 3, 10], fov: 55 }}>
      <color attach="background" args={[palette.background]} />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color={palette.neonViolet} />
      <Suspense fallback={null}>
        <Stars radius={100} depth={50} count={5000} factor={4} />
        <TargetGraph />
        <EventPulse />
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minDistance={5}
          maxDistance={20}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}




