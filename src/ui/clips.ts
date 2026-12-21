/** Plays the clip of a card while it is on screen. On a metered connection the still preview stays. */
export function setupClips(): void {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        // Autoplay can be refused, for example in a battery saving mode. The preview below the video stays visible then.
        if (isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll<HTMLVideoElement>('.shot video').forEach((video) => {
    video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
    observer.observe(video);
  });
}
