/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

export const THEMES = [
  'dither',
  'fluid',
  'blueprint',
  'ascii',
  'minimal',
  'highway',
  'lidar',
  'kinetic',
] as const;
export type Theme = (typeof THEMES)[number];

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const THEME_FONTS: Partial<Record<Theme, string[]>> = {
  ascii: [
    'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&display=swap',
    'https://fonts.googleapis.com/css2?family=VT323&display=swap',
  ],
  blueprint: [
    // URL reprise à l'identique de l'ancien @import de Blueprint.module.css
    'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400..700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap',
  ],
  dither: [
    'https://fonts.googleapis.com/css2?family=Handjet:wght,ELSH@100..900,2&display=swap',
  ],
  highway: [
    // URL reprise à l'identique de l'ancien @import de Highway.module.css
    'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Rajdhani:wght@500;600;700;800&display=swap',
  ],
  lidar: [
    // URL reprise à l'identique de l'ancien @import de Lidar.module.css
    'https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap',
  ],
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    if (saved && THEMES.includes(saved as Theme)) {
      return saved as Theme;
    }
    return THEMES[0];
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const links: HTMLLinkElement[] = [];
    const fonts = THEME_FONTS[theme];

    if (fonts) {
      fonts.forEach((href) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
        links.push(link);
      });
    }

    return () => {
      links.forEach((link) => link.remove());
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length]);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      <div className={`theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
