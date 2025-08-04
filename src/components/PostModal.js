import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostDetails } from '../features/posts/postsSlice';
import { useParams, useNavigate } from 'react-router-dom';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 8px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  color: #1c1c1c;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #787c7e;
  transition: color 0.2s ease;

  &:hover {
    color: #ff4500;
  }
`;

const PostContent = styled.div`
  padding: 20px;
`;

const PostHeader = styled.div`
  margin-bottom: 16px;
`;

const PostTitle = styled.h1`
  margin: 0 0 8px 0;
  font-size: 24px;
  color: #1c1c1c;
`;

const PostMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #787c7e;
`;

const PostBody = styled.div`
  line-height: 1.6;
  color: #1c1c1c;
  margin-bottom: 20px;

  img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
    margin: 10px 0;
  }
`;

const CommentsSection = styled.div`
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
`;

const Comment = styled.div`
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
`;

const CommentAuthor = styled.div`
  font-weight: 600;
  font-size: 14px;
  color: #1c1c1c;
  margin-bottom: 4px;
`;

const CommentBody = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: #1c1c1c;
`;

const PostModal = ({ postId, subreddit, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentPost, comments } = useSelector(state => state.posts);

  useEffect(() => {
    if (postId && subreddit) {
      dispatch(fetchPostDetails({ subreddit, postId }));
    }
  }, [dispatch, postId, subreddit]);

  if (!currentPost) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Post Details</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        
        <PostContent>
          <PostHeader>
            <PostTitle>{currentPost.title}</PostTitle>
            <PostMeta>
              <span>Posted by u/{currentPost.author}</span>
              <span>•</span>
              <span>{new Date(currentPost.created_utc * 1000).toLocaleDateString()}</span>
            </PostMeta>
          </PostHeader>
          
          <PostBody
            dangerouslySetInnerHTML={{
              __html: currentPost.selftext_html || currentPost.selftext || ''
            }}
          />
          
          {currentPost.url && !currentPost.is_self && (
            <a href={currentPost.url} target="_blank" rel="noopener noreferrer">
              {currentPost.url}
            </a>
          )}
          
          <CommentsSection>
            <h3>Comments ({comments.length})</h3>
            {comments.map(comment => (
              <Comment key={comment.id}>
                <CommentAuthor>{comment.author}</CommentAuthor>
                <CommentBody
                  dangerouslySetInnerHTML={{
                    __html: comment.body_html || comment.body || ''
                  }}
                />
              </Comment>
            ))}
          </CommentsSection>
        </PostContent>
      </ModalContent>
    </ModalOverlay>
  );
};

export default PostModal;
