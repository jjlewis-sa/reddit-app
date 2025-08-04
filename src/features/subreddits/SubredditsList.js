import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchSubreddits } from './subredditsSlice';
import { fetchPosts } from '../posts/postsSlice';

const SubredditsList = () => {
  const dispatch = useDispatch();
  const { subreddits, status, error } = useSelector(state => state.subreddits);

  useEffect(() => {
    dispatch(fetchSubreddits());
  }, [dispatch]);

  const handleSubredditClick = (subredditName) => {
    dispatch(fetchPosts(subredditName));
  };

  if (status === 'loading') return <div>Loading subreddits...</div>;
  if (status === 'failed') return <div>Error: {error}</div>;

  return (
    <div style={{
      width: '250px',
      backgroundColor: '#f5f5f5',
      padding: '20px',
      height: 'calc(100vh - 60px)',
      overflowY: 'auto'
    }}>
      <h3>Popular Subreddits</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {subreddits.map(subreddit => (
          <li key={subreddit.id} style={{ marginBottom: '10px' }}>
            <button
              onClick={() => handleSubredditClick(subreddit.display_name)}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: 'white',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <img 
                src={subreddit.icon_img || `https://via.placeholder.com/32`} 
                alt={subreddit.display_name}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  marginRight: '10px'
                }}
              />
              <span>r/{subreddit.display_name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SubredditsList;
