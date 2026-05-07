import { createPlayer } from './player.js';
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  5000
);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.body.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 2);
scene.add(hemiLight);

const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(100, 200, 100);
sun.castShadow = true;
scene.add(sun);

createWorld(scene);
const player = createPlayer(scene, camera);

setupWeapons(scene, player);
initializeUI();
initializeSettings(renderer);
initializeMultiplayer(player);

const clock = new THREE.Clock();

let frames = 0;
let lastTime = performance.now();

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();

  player.update(delta);

  renderer.render(scene, camera);

  frames++;

  if (performance.now() - lastTime >= 1000) {
    document.getElementById('fpsCounter').innerText = `FPS: ${frames}`;
    frames = 0;
    lastTime = performance.now();
  }
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});