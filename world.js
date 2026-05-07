export function createWorld(scene) {

  const groundGeo = new THREE.PlaneGeometry(3000, 3000, 256, 256);

  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x4c8c4a
  });

  const ground = new THREE.Mesh(groundGeo, groundMat);

  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;

  scene.add(ground);

  for (let i = 0; i < 500; i++) {

    const tree = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 1, 12),
      new THREE.MeshStandardMaterial({ color: 0x8b5a2b })
    );

    tree.position.set(
      (Math.random() - 0.5) * 2500,
      6,
      (Math.random() - 0.5) * 2500
    );

    scene.add(tree);
  }
}