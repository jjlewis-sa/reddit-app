import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchPosts } from './features/posts/postsSlice';
import { fetchSubreddits } from './features/subreddits/subredditsSlice';
import Header from './components/Header';
import SubredditsList from './features/subreddits/SubredditsList';
import PostsList from './features/posts/PostsList';
import './App.css';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load initial data
    dispatch(fetchPosts('popular'));
    dispatch(fetchSubreddits());
  }, [dispatch]);

  return (
    <div className="App">
      <Header />
      <div style={{
        display: 'flex',
        minHeight: 'calc(100vh - 60px)',
        backgroundColor: '#dae0e6'
      }}>
        <SubredditsList />
        <PostsList />
      </div>
    </div>
  );
}

export default App;
