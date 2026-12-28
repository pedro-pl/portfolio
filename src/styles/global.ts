import { createGlobalStyle } from 'styled-components'
import { media } from './media'

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    color-scheme: ${props => props.theme['color-scheme']};
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;

    ${media.tablet} {
      scroll-padding-top: 40px;
    }
  }

  body {
    background: ${props => props.theme['background']};
    color: ${props => props.theme['text']};
    font-family: "Geist", system-ui, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.2s, color 0.2s;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }

  ul, ol {
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${props => props.theme['accent']};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`
