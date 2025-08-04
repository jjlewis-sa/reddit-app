import React from 'react';
import { useDispatch } from 'react-redux';
import { upvotePost, downvotePost } from './postsSlice';

const Post = ({ post }) => {
  const dispatch = useDispatch();

  const handleUpvote = () => {
    dispatch(upvotePost(post.id));
  };

  const handleDownvote = () => {
    dispatch(downvotePost(post.id));
  };

  const formatScore = (score) => {
    if (score >= 1000) {
      return (score / 1000).toFixed(1) + 'k';
    }
    return score.toString();
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp * 1000);
    const diffInHours = Math.floor((now - postTime) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - postTime) / (1000 * 60));
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        {/* Vote section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minWidth: '40px'
        }}>
          <button 
            onClick={handleUpvote}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              color: '#ff4500'
            }}
          >
            ▲
          </button>
          <span style={{ fontWeight: 'bold', margin: '4px 0' }}>
            {formatScore(post.ups)}
          </span>
          <button 
            onClick={handleDownvote}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              color: '#949494'
            }}
          >
            ▼
          </button>
        </div>

        {/* Post content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: '#787c7e' }}>
              Posted by u/{post.author}
            </span>
            <span style={{ fontSize: '12px', color: '#787c7e' }}>
              {formatTime(post.created_utc)}
            </span>
          </div>
          
          <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>
            {post.title}
          </h3>
          
          {post.selftext && (
            <p style={{ 
              margin: '0 0 8px 0', 
              color: '#1c1c1c',
              lineHeight: '1.5'
            }}>
              {post.selftext.length > 200 
                ? `${post.selftext.substring(0, 200)}...` 
                : post.selftext
              }
            </p>
          )}
          
          {post.url && !post.is_self && (
            <a 
              href={post.url} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                color: '#0079d3',
                textDecoration: 'none',
                fontSize: '14px'
              }}
            >
              {post.url}
            </a>
          )}
          
          <div style={{ marginTop: '12px', display: 'flex', gap: '16px', fontSize: '14px', color: '#787c7e' }}>
            <span>{post.num_comments} comments</span>
            <span>Share</span>
            <span>Save</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
