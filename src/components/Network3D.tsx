import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from '../store';
import { NeuroNode, NeuroLink } from '../types';

const NODE_COLORS: Record<string, string> = {
  thought: '#FFFFFF',
  task: '#FFFFFF',
  goal: '#FFFFFF',
  reminder: '#FFFFFF'
};

function NetworkNode({ node }: { node: NeuroNode }) {
  const [hovered, setHovered] = useState(false);
  let size = 0.15;
  if (node.type === 'goal') size = 0.25;
  if (node.type === 'thought') size = 0.1;
  const isDim = node.type === 'thought';

  return (
    <Sphere 
      position={[node.x, node.y, node.z]} 
      args={[size, 16, 16]}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial 
        color="#FFFFFF"
        emissive="#FFFFFF"
        emissiveIntensity={hovered ? 1.0 : (isDim ? 0.2 : 0.8)} 
        roughness={0.2} 
        metalness={0.8}
        transparent={true}
        opacity={isDim ? 0.2 : 0.8}
      />
      {(hovered) && (
        <Html distanceFactor={8} zIndexRange={[100, 0]}>
          <div className="bg-[#1a1a1a] border border-[#333] text-[#f5f5f5] text-[10px] px-2 py-1 rounded-md shadow-2xl whitespace-nowrap pointer-events-none transform -translate-x-1/2 -translate-y-full mt-[-8px]">
            <div className="text-[#888] uppercase text-[8px] mb-0.5">{node.type}</div>
            {node.content}
          </div>
        </Html>
      )}
    </Sphere>
  );
}

function NetworkLines({ nodes, links }: { nodes: NeuroNode[], links: NeuroLink[] }) {
  const lines = useMemo(() => {
    return links.map(link => {
      const sourceNode = nodes.find(n => n.id === link.source);
      const targetNode = nodes.find(n => n.id === link.target);
      if (sourceNode && targetNode) {
        return [
          [sourceNode.x, sourceNode.y, sourceNode.z] as [number, number, number],
          [targetNode.x, targetNode.y, targetNode.z] as [number, number, number]
        ];
      }
      return null;
    }).filter(Boolean) as [ [number,number,number], [number,number,number] ][];
  }, [nodes, links]);

  return (
    <>
      {lines.map((pts, i) => (
        <Line 
          key={i} 
          points={pts} 
          color="#FFFFFF" 
          lineWidth={1} 
          transparent 
          opacity={0.1} 
        />
      ))}
    </>
  );
}

function CameraRig({ nodesCount }: { nodesCount: number }) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.02;
    }
    const targetZ = Math.max(5, nodesCount * 0.5 + 4);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
  });

  return <group ref={ref} />;
}

export function Network3D() {
  const { nodes, links } = useApp();

  return (
    <div className="w-full h-full bg-transparent relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} color="#ffffff" />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        <group>
          {nodes.map(n => <NetworkNode key={n.id} node={n} />)}
          <NetworkLines nodes={nodes} links={links} />
        </group>

        <CameraRig nodesCount={nodes.length} />
        <OrbitControls enablePan={false} enableZoom={true} maxDistance={20} minDistance={2} />
      </Canvas>

      <div className="absolute bottom-[30px] right-[40px] text-right pointer-events-none">
        <div className="text-[11px] text-white/30 uppercase tracking-[1px] flex items-center justify-end gap-2">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> 
          End-to-End Encrypted Insight
        </div>
        <div className="text-[12px] text-white/20 mt-2">
          {nodes.length} Nodes Connected
        </div>
      </div>
    </div>
  );
}
