import { useEffect, useRef, useCallback } from 'react';

/**
 * Hook that reveals elements on scroll using IntersectionObserver.
 * Attach the returned ref to a container, and children with `.reveal-item`
 * will get `.revealed` when they enter the viewport.
 *
 * Pass a `deps` array (e.g. the filtered list) so the observer re-runs
 * whenever the rendered content changes.
 */
export default function useScrollReveal(options = {}, deps = []) {
    const ref = useRef(null);

    const observe = useCallback(() => {
        const el = ref.current;
        if (!el) return;

        const items = el.querySelectorAll('.reveal-item:not(.revealed)');
        if (items.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: options.threshold ?? 0.15, rootMargin: options.rootMargin ?? '0px 0px -40px 0px' }
        );

        items.forEach((item) => observer.observe(item));
        return observer;
    }, [options.threshold, options.rootMargin]);

    // Re-run whenever deps change (e.g. filter/search updates)
    useEffect(() => {
        const observer = observe();
        return () => observer?.disconnect();
    }, [observe, ...deps]);

    return ref;
}
