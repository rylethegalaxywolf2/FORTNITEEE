export function createPlayer(scene, camera) {

  const geometry = new THREE.CapsuleGeometry(1, 2, 8, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0xdddddd
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;

  scene.add(mesh);

  const velocity = new THREE.Vector3();

  const keys = {};

  document.addEventListener('keydown', e => {
    keys[e.code] = true;
  });

  document.addEventListener('keyup', e => {
    keys[e.code] = false;
  });

  function update(delta) {

    const speed = keys['ShiftLeft'] ? 24 : 12;

    if (keys['KeyW']) velocity.z = -speed * delta;
    if (keys['KeyS']) velocity.z = speed * delta;
    if (keys['KeyA']) velocity.x = -speed * delta;
    if (keys['KeyD']) velocity.x = speed * delta;

    mesh.position.add(velocity);

    velocity.multiplyScalar(0.85);

    camera.position.lerp(
      new THREE.Vector3(
        mesh.position.x,
        mesh.position.y + 6,
        mesh.position.z + 12
      ),
      0.1
    );

    camera.lookAt(mesh.position);
  }

  return {
    mesh,
    update
  };
}