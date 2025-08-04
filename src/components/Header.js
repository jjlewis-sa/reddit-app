import React from 'react';
import { useDispatch } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';

const Header = () => {
  const dispatch = useDispatch();

  const handleLogoClick = () => {
    dispatch(fetchPosts('popular'));
  };

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      padding: '10px 20px',
      backgroundColor: '#ff4500',
      color: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h1 
        style={{ cursor: 'pointer', margin: 0 }}
        onClick={handleLogoClick}
      >
        Reddit Clone
      </h1>
      <nav style={{ marginLeft: 'auto' }}>
        <button style={{
          backgroundColor: 'transparent',
          border: '1px solid white',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Login
        </button>
      </nav>
    </header>
  );
};

export default Header;
