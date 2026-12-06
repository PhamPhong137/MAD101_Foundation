import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './theme';
import type { Theme } from './theme';

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [theme, setThemeState] = useState<Theme>(() => {
        if (typeof window === 'undefined') return 'light';
        try {
            const saved = window.localStorage.getItem('theme');
            if (saved === 'light' || saved === 'dark') return saved;
        } catch {
            // Storage can be unavailable; the current session still supports themes.
        }
        try {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        } catch {
            return 'light';
        }
    });

    useEffect(() => {
        const root = window.document.documentElement;

        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        try {
            window.localStorage.setItem('theme', theme);
        } catch {
            // Applying the theme does not depend on persistence succeeding.
        }
    }, [theme]);

    const toggleTheme = () => {
        setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
