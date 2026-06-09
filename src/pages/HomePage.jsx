import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../store/postsSlice';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (status === 'loading') {
    return <div className="loader">Loading posts...</div>;
  }

  if (status === 'failed') {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Latest Posts</h1>
      <div className="card-grid">
        {items.map((post) => (
          <div key={post.id} className="card">
            <img 
              src={`https://picsum.photos/200?random=${post.id}`} 
              alt={`Post ${post.id}`} 
              className="card-image"
            />
            <div className="card-content">
              <h2 className="card-title">{truncateText(post.title, 30)}</h2>
              <p className="card-body">
                {truncateText(post.body, 80)}
                {post.body.length > 80 && (
                  <span className="read-more"> Read More...</span>
                )}
              </p>
              <Link to={`/item/${post.id}`} className="card-button">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;