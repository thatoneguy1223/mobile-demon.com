import * as THREE from 'three';

const AUDIO_URL = 'https://ncsio.mobile-demon.com/the_return';
let scene, camera, renderer, analyzer, dataArray;
let core, lasers = [], haze, pointLight;

function init() {
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.02);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
    camera.position.set(0, 10, 80);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ReinhardToneMapping;
    document.body.appendChild(renderer.domElement);

    // 1. REFLECTIVE STAGE FLOOR
    const floorGeo = new THREE.PlaneGeometry(2000, 2000);
    const floorMat = new THREE.MeshStandardMaterial({ 
        color: 0x050505, 
        metalness: 0.9, 
        roughness: 0.1 
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -20;
    scene.add(floor);

    // 2. THE CORE (CRYSTALLINE)
    const coreGeo = new THREE.IcosahedronGeometry(12, 0);
    const coreMat = new THREE.MeshPhongMaterial({ 
        color: 0x00f2ff, 
        emissive: 0x00f2ff, 
        emissiveIntensity: 2,
        flatShading: true,
        shininess: 100
    });
    core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    // 3. INTERNAL GLOW
    pointLight = new THREE.PointLight(0x00f2ff, 50, 150);
    scene.add(pointLight);

    // 4. VOLUMETRIC HAZE (SIMULATES SMOKE MACHINE)
    const hazeGeo = new THREE.BufferGeometry();
    const hazePos = [];
    for(let i=0; i<8000; i++) {
        hazePos.push((Math.random()-0.5)*300, (Math.random()-0.5)*150, (Math.random()-0.5)*300);
    }
    hazeGeo.setAttribute('position', new THREE.Float32BufferAttribute(hazePos, 3));
    haze = new THREE.Points(hazeGeo, new THREE.PointsMaterial({ color: 0x333333, size: 0.3, transparent: true, opacity: 0.2 }));
    scene.add(haze);

    // 5. PRO-GRADE BEAM ARRAY
    const beamGeo = new THREE.CylinderGeometry(0.05, 0.2, 600);
    beamGeo.translate(0, 300, 0);
    for(let i = 0; i < 16; i++) {
        const bMat = new THREE.MeshBasicMaterial({ 
            color: 0xff0055, 
            transparent: true, 
            opacity: 0.4,
            blending: THREE.AdditiveBlending 
        });
        const beam = new THREE.Mesh(beamGeo, bMat);
        beam.position.set(Math.cos(i) * 50, -20, Math.sin(i) * 50);
        lasers.push(beam);
        scene.add(beam);
    }

    const ambient = new THREE.AmbientLight(0x111111);
    scene.add(ambient);

    animate();
}

function setupAudio() {
    const audio = new Audio(AUDIO_URL);
    audio.crossOrigin = "anonymous";
    const ctx = new AudioContext();
    const source = ctx.createMediaElementSource(audio);
    analyzer = ctx.createAnalyser();
    source.connect(analyzer);
    analyzer.connect(ctx.destination);
    dataArray = new Uint8Array(analyzer.frequencyBinCount);
    audio.play();
}

function animate() {
    requestAnimationFrame(animate);
    const time = performance.now() * 0.001;

    if(analyzer) {
        analyzer.getByteFrequencyData(dataArray);
        const bass = dataArray[2];
        const treble = dataArray[80];

        // Heartbeat pulse
        const s = 1 + (bass / 200);
        core.scale.set(s,s,s);
        core.rotation.y += 0.01;
        pointLight.intensity = (bass / 10);

        // Laser Movement
        lasers.forEach((b, i) => {
            b.rotation.z = Math.sin(time + i) * 0.5;
            b.rotation.x = Math.cos(time * 0.5) * 0.2;
            b.material.opacity = (treble / 255) + 0.1;

            // Color flip on drop
            if(bass > 215) b.material.color.setHex(0x00f2ff);
            else b.material.color.setHex(0xff0055);
        });

        haze.rotation.y += 0.001;
    }

    renderer.render(scene, camera);
}

document.getElementById('startBtn').onclick = () => {
    document.getElementById('ui').remove();
    init();
    setupAudio();
};
