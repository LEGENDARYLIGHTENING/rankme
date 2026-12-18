'use client';

import { useEffect, useMemo } from 'react';
import ThreeGlobe from 'three-globe';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Color } from 'three';
import { feature } from 'topojson-client';
import countriesAtlas from 'world-atlas/countries-110m.json';

const ARC_DATA = [
  { order: 1, startLat: 28.49, startLng: 77.09, endLat: 40.71, endLng: -74.0, arcAlt: 0.28, color: '#38BDF8' },
  { order: 2, startLat: 28.49, startLng: 77.09, endLat: 51.51, endLng: -0.13, arcAlt: 0.22, color: '#F59E0B' },
  { order: 3, startLat: 51.51, startLng: -0.13, endLat: 40.71, endLng: -74.0, arcAlt: 0.18, color: '#60A5FA' },
  { order: 4, startLat: 40.71, startLng: -74.0, endLat: 43.65, endLng: -79.38, arcAlt: 0.08, color: '#38BDF8' },
  { order: 5, startLat: 28.49, startLng: 77.09, endLat: 25.2, endLng: 55.27, arcAlt: 0.12, color: '#F59E0B' },
  { order: 6, startLat: 25.2, startLng: 55.27, endLat: -33.87, endLng: 151.21, arcAlt: 0.32, color: '#38BDF8' },
  { order: 7, startLat: 43.65, startLng: -79.38, endLat: 37.77, endLng: -122.41, arcAlt: 0.16, color: '#60A5FA' },
  { order: 8, startLat: 51.51, startLng: -0.13, endLat: 25.2, endLng: 55.27, arcAlt: 0.19, color: '#38BDF8' },
];

const HUB_POINTS = [
  { lat: 28.49, lng: 77.09, color: '#F59E0B' },  // India Hub
  { lat: 40.71, lng: -74.0, color: '#38BDF8' },  // New York
  { lat: 37.77, lng: -122.41, color: '#60A5FA' }, // San Francisco
  { lat: 51.51, lng: -0.13, color: '#38BDF8' },  // London
  { lat: 43.65, lng: -79.38, color: '#60A5FA' }, // Toronto
  { lat: 25.2, lng: 55.27, color: '#F59E0B' },   // Dubai
  { lat: -33.87, lng: 151.21, color: '#38BDF8' }, // Sydney
];

function GlobeMesh({ activeHub }) {
  const countriesGeo = useMemo(
    () => feature(countriesAtlas, countriesAtlas.objects.countries),
    []
  );

  const globe = useMemo(() => {
    const g = new ThreeGlobe({
      waitForGlobeReady: true,
      animateIn: true,
    })
      .showAtmosphere(true)
      .atmosphereColor('#38BDF8')
      .atmosphereAltitude(0.14)
      .hexPolygonsData(countriesGeo.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.68)
      .hexPolygonColor(() => 'rgba(226, 232, 240, 0.88)')
      .arcsData(ARC_DATA)
      .arcStartLat((d) => d.startLat)
      .arcStartLng((d) => d.startLng)
      .arcEndLat((d) => d.endLat)
      .arcEndLng((d) => d.endLng)
      .arcColor((d) => d.color)
      .arcAltitude((d) => d.arcAlt)
      .arcStroke(() => 0.45)
      .arcDashLength(0.85)
      .arcDashGap(1.6)
      .arcDashInitialGap((d) => d.order * 0.4)
      .arcDashAnimateTime(1400)
      .pointsData(HUB_POINTS)
      .pointColor((d) => d.color)
      .pointAltitude(0.01)
      .pointRadius(0.65)
      .pointsMerge(true)
      .ringsData(HUB_POINTS)
      .ringColor(() => (t) => `rgba(56, 189, 248, ${1 - t})`)
      .ringMaxRadius(4.2)
      .ringPropagationSpeed(2.4)
      .ringRepeatPeriod(1500);

    const mat = g.globeMaterial();
    mat.color = new Color('#0F172A');
    mat.emissive = new Color('#0F172A');
    mat.emissiveIntensity = 0.25;
    mat.shininess = 0.9;

    return g;
  }, [countriesGeo]);

  useEffect(() => {
    if (!activeHub) return;
    globe.ringsData([{ lat: activeHub.lat, lng: activeHub.lng }]);
  }, [activeHub, globe]);

  return <primitive object={globe} />;
}

export default function WorldGlobe3DCanvas({ activeHub }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 290], fov: 48, near: 1, far: 1200 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight color="#93C5FD" intensity={0.85} />
      <directionalLight color="#FFFFFF" position={[-400, 100, 400]} intensity={1.1} />
      <directionalLight color="#7DD3FC" position={[-200, 500, 200]} intensity={0.9} />
      <pointLight color="#38BDF8" position={[-200, 500, 200]} intensity={0.8} />
      <GlobeMesh activeHub={activeHub} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={290}
        maxDistance={290}
        autoRotate
        autoRotateSpeed={0.9}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </Canvas>
  );
}
