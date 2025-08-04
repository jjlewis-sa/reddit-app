import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { redditAPI } from '../../api/redditAPI';

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (subreddit = 'popular') => {
    return await redditAPI.getPosts(subreddit);
  }
);

export const fetchPostDetails = createAsyncThunk(
  'posts/fetchPostDetails',
  async ({ subreddit, postId }) => {
    return await redditAPI.getPostDetails(subreddit, postId);
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    currentPost: null,
    comments: [],
    status: 'idle',
    error: null
  },
  reducers: {
    upvotePost: (state, action) => {
      const post = state.posts.find(post => post.id === action.payload);
      if (post) {
        post.ups += 1;
      }
    },
    downvotePost: (state, action) => {
      const post = state.posts.find(post => post.id === action.payload);
      if (post) {
        post.ups -= 1;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchPostDetails.fulfilled, (state, action) => {
        state.currentPost = action.payload.post;
        state.comments = action.payload.comments;
      });
  }
});

export const { upvotePost, downvotePost } = postsSlice.actions;
export default postsSlice.reducer;
