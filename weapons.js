export function setupWeapons(scene, player) {

  document.addEventListener('mousedown', () => {
    shoot();
  });

  function shoot() {

    const bullet = new THREE.Mesh(
      new THREE.SphereGeometry(0.1),
      new THREE.MeshBasicMaterial({ color: 0xffff00 })
    );

    bullet.position.copy(player.mesh.position);

    scene.add(bullet);

    gsap.to(bullet.position, {
      z: bullet.position.z - 100,
      duration: 0.2,
      onComplete: () => {
        scene.remove(bullet);
      }
    });
  }
}