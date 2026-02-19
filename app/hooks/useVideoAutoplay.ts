import { useEffect, useRef } from 'react';

/**
 * Custom hook for viewport-based video autoplay
 * Plays video when 50%+ visible in viewport, pauses when out of view
 */
export function useVideoAutoplay() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Play video when entering viewport
            videoElement.play().catch((error) => {
              // Handle autoplay errors (e.g., browser policies)
              console.warn('Video autoplay failed:', error);
            });
          } else {
            // Pause video when leaving viewport (performance optimization)
            videoElement.pause();
          }
        });
      },
      {
        threshold: 0.05, // Video must be 5% visible
        rootMargin: '0px',
      }
    );

    observer.observe(videoElement);

    // Cleanup observer on unmount
    return () => {
      observer.disconnect();
    };
  }, []);

  return videoRef;
}
