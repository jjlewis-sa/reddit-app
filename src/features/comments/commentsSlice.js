import { createSlice } from '@reduxjs/toolkit';

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    comments: [],
    status: 'idle',
    error: null
  },
  reducers: {
    addComment: (state, action) => {
      state.comments.unshift(action.payload);
    },
    upvoteComment: (state, action) => {
      const comment = state.comments.find(comment => comment.id === action.payload);
      if (comment) {
        comment.ups += 1;
      }
    },
    downvoteComment: (state, action) => {
      const comment = state.comments.find(comment => comment.id === action.payload);
      if (comment) {
        comment.ups -= 1;
      }
    }
  }
});

export const { addComment, upvoteComment, downvoteComment } = commentsSlice.actions;
export default commentsSlice.reducer;
