export function initializeUI() {

  gsap.from('#inventory', {
    y: 100,
    opacity: 0,
    duration: 1
  });

  gsap.to('#loadingScreen', {
    opacity: 0,
    duration: 2,
    delay: 1,
    onComplete: () => {
      document.getElementById('loadingScreen').remove();
    }
  });
}