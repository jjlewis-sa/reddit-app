import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* Reset and base styles */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #dae0e6;
    color: #1c1c1c;
    line-height: 1.6;
  }

  /* Responsive typography */
  html {
    font-size: 16px;
    
    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  /* Responsive container */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
    
    @media (max-width: 768px) {
      padding: 0 8px;
    }
  }

  /* Responsive grid */
  .grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 20px;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }

  /* Responsive flex */
  .flex {
    display: flex;
    gap: 20px;
    
    @media (max-width: 768px) {
      flex-direction: column;
      gap: 16px;
    }
  }

  /* Responsive images */
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Responsive buttons */
  button {
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      transform: translateY(-1px);
    }
    
    &:active {
      transform: translateY(0);
    }
  }

  /* Responsive navigation */
  nav {
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: stretch;
    }
  }

  /* Responsive forms */
  input, select, textarea {
    font-family: inherit;
    font-size: inherit;
    
    @media (max-width: 768px) {
      font-size: 16px; /* Prevents zoom on iOS */
    }
  }

  /* Responsive tables */
  table {
    width: 100%;
    overflow-x: auto;
    display: block;
    
    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  /* Responsive cards */
  .card {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease;
    
    &:hover {
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
  }

  /* Responsive loading states */
  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
  }

  /* Responsive error states */
  .error {
    color: #ff4500;
    text-align: center;
    padding: 20px;
  }

  /* Responsive modal */
  .modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    
    @media (max-width: 768px) {
      padding: 10px;
    }
  }

  /* Responsive sidebar */
  .sidebar {
    @media (max-width: 768px) {
      position: fixed;
      top: 0;
      left: -100%;
      width: 80%;
      height: 100%;
      background: white;
      transition: left 0.3s ease;
      z-index: 1000;
      
      &.open {
        left: 0;
      }
    }
  }

  /* Responsive footer */
  footer {
    @media (max-width: 768px) {
      text-align: center;
      padding: 20px;
    }
  }

  /* Responsive typography */
  h1, h2, h3, h4, h5, h6 {
    line-height: 1.2;
    margin-bottom: 0.5em;
    
    @media (max-width: 768px) {
      font-size: 0.9em;
    }
  }

  /* Responsive spacing */
  .spacing {
    margin: 20px 0;
    
    @media (max-width: 768px) {
      margin: 16px 0;
    }
  }

  /* Responsive animations */
  .fade-in {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive scroll */
  .scroll-container {
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    
    @media (max-width: 768px) {
      -webkit-overflow-scrolling: touch;
    }
  }

  /* Responsive focus */
  :focus {
    outline: 2px solid #ff4500;
    outline-offset: 2px;
  }

  /* Responsive selection */
  ::selection {
    background-color: #ff4500;
    color: white;
  }

  /* Responsive scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  ::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

export default GlobalStyles;
