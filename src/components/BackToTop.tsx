import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 300);
        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });
        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    if (!visible) return null;

    return (
        <button
            type="button"
            aria-label="Lên đầu trang"
            title="Lên đầu trang"
            onClick={() => window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            })}
            className="back-to-top"
        >
            <ArrowUp size={22} aria-hidden="true" />
        </button>
    );
}
