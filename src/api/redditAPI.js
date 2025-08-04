const API_BASE_URL = 'https://www.reddit.com';

export const redditAPI = {
  // Get popular subreddits
  getSubreddits: async () => {
    const response = await fetch(`${API_BASE_URL}/subreddits/popular.json`);
    const data = await response.json();
    return data.data.children.map(child => child.data);
  },

  // Get posts from a subreddit
  getPosts: async (subreddit = 'popular') => {
    const response = await fetch(`${API_BASE_URL}/r/${subreddit}.json`);
    const data = await response.json();
    return data.data.children.map(child => child.data);
  },

  // Get post details and comments
  getPostDetails: async (subreddit, postId) => {
    const response = await fetch(`${API_BASE_URL}/r/${subreddit}/comments/${postId}.json`);
    const data = await response.json();
    return {
      post: data[0].data.children[0].data,
      comments: data[1].data.children.map(child => child.data)
    };
  },

  // Search posts
  searchPosts: async (query) => {
    const response = await fetch(`${API_BASE_URL}/search.json?q=${query}`);
    const data = await response.json();
    return data.data.children.map(child => child.data);
  }
};
