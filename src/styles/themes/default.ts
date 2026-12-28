export const darkTheme = {
    'color-scheme': 'dark',

    'background': '#0b0b0a',
    'surface': '#141413',
    'surface-alt': '#121211',

    'border': '#252523',
    'border-strong': '#393935',

    'text': '#f3f2ed',
    'text-muted': '#a3a29b',
    'text-subtle': '#807f78',

    'accent': '#ff6b3d',
    'accent-soft': 'rgba(255, 107, 61, 0.12)',

    'success': '#4ade80',
    'success-soft': 'rgba(74, 222, 128, 0.14)',

    'window-shadow': '0 -12px 40px -16px rgba(0, 0, 0, 0.7)',
}

export type ThemeType = typeof darkTheme;

export const lightTheme: ThemeType = {
    'color-scheme': 'light',

    'background': '#f6f5f1',
    'surface': '#ffffff',
    'surface-alt': '#efede7',

    'border': '#e3e1d9',
    'border-strong': '#cdcac0',

    'text': '#171715',
    'text-muted': '#57564f',
    'text-subtle': '#6e6c65',

    'accent': '#c2410c',
    'accent-soft': 'rgba(194, 65, 12, 0.08)',

    'success': '#16a34a',
    'success-soft': 'rgba(22, 163, 74, 0.14)',

    'window-shadow': '0 -12px 40px -20px rgba(0, 0, 0, 0.25)',
}
