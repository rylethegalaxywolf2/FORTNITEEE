export function initializeSettings(renderer) {

  document.addEventListener('keydown', e => {

    if (e.code === 'Escape') {
      document.getElementById('settingsMenu').classList.toggle('hidden');
    }
  });

  document.getElementById('renderDistance').addEventListener('input', e => {
    renderer.setPixelRatio(e.target.value / 2);
  });

  document.getElementById('closeSettings').addEventListener('click', () => {
    document.getElementById('settingsMenu').classList.add('hidden');
  });
}