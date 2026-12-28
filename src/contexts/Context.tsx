import { createContext, ReactNode, useState } from 'react';
import { darkTheme, lightTheme, ThemeType } from '../styles/themes/default';

type ThemeColor = 'dark' | 'light';

interface ContextType {
    theme: ThemeType;
    themeColor: ThemeColor;
    handleChangeColorTheme: () => void;
}

const STORAGE_KEY = 'portfolio:theme';

export const Context = createContext({} as ContextType);

interface ContextProviderProps {
    children: ReactNode;
}

function getInitialThemeColor(): ThemeColor {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === 'dark' || saved === 'light') return saved;
    } catch {
        // localStorage indisponível: segue a preferência do sistema
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function ContextProvider({ children }: ContextProviderProps) {
    const [themeColor, setThemeColor] = useState<ThemeColor>(getInitialThemeColor);

    function handleChangeColorTheme() {
        const next = themeColor === 'dark' ? 'light' : 'dark';

        setThemeColor(next);

        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // sem persistência, o tema vale só para esta visita
        }
    }

    return (
        <Context.Provider value={{
            theme: themeColor === 'dark' ? darkTheme : lightTheme,
            themeColor,
            handleChangeColorTheme
        }}>
            {children}
        </Context.Provider>
    )
}
