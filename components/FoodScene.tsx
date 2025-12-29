'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import { Suspense } from 'react';

// Load the GLB file
function Model({ path, scale }: { path: string; scale: number }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} scale={scale} />;
}

interface FoodSceneProps {
  itemName?: string;
  scale?: number;
}

export default function FoodScene({ itemName = "Burger", scale = 1 }: FoodSceneProps) {
  
  // 1. Determine Model Path
  let modelPath = "/models/burger.glb";
  if (itemName.toLowerCase().includes("pizza")) modelPath = "/models/pizza.glb";
  else if (itemName.toLowerCase().includes("fries")) modelPath = "/models/french_fries.glb";

  // 2. Determine Camera Position (The "View")
  // [X, Y, Z] -> X=Left/Right, Y=Up/Down, Z=Zoom
  let cameraPosition: [number, number, number] = [-2, 2, 5]; // Default: Burger (Top-Left)

  if (itemName.toLowerCase().includes("pizza")) {
    // Top View: High Y value, Zero Z/X
    cameraPosition = [0, 6, 0]; 
  } else if (itemName.toLowerCase().includes("fries")) {
    // Front View: Eye level (Low Y), straight on (Zero X)
    cameraPosition = [0, 0.5, 6];
  } else {
    // Burger: Top-Left (Negative X moves camera left, looking right)
    cameraPosition = [-3, 2.5, 5];
  }

  return (
    <div className="w-full h-full min-h-[400px]">
      {/* key={itemName} is CRUCIAL here. 
         It forces the Canvas to completely re-render when the item changes, 
         instantaneously snapping the camera to the new position defined above.
      */}
      <Canvas 
        key={itemName} 
        shadows 
        dpr={[1, 2]} 
        camera={{ position: cameraPosition, fov: 45 }}
      >
        <Suspense fallback={null}>
          <Stage environment="city" intensity={1} adjustCamera={false}>
            <Model path={modelPath} scale={scale} />
          </Stage>
        </Suspense>
        
        {/* autoRotate is nice, but disable it if you want the view to stay fixed initially */}
        <OrbitControls autoRotate={true} autoRotateSpeed={1.5} enableZoom={false} />
      </Canvas>
    </div>
  );
}

// Preload for performance
useGLTF.preload("/models/burger.glb");
useGLTF.preload("/models/pizza.glb");
useGLTF.preload("/models/french_fries.glb");