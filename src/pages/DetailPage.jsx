import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../store/postsSlice';

const DetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.posts);

  // Find the specific post by ID (converting id from string to number)
  const post = items.find((p) => p.id === parseInt(id));

  // Handle case where user directly visits the URL without hitting the home page first
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <div className="loader">Loading details...</div>;
  }

  if (!post) {
    return <div className="error">Post not found.</div>;
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>
      <div className="detail-view">
        <img 
          src={`https://picsum.photos/600/400?random=${post.id}`} 
          alt={`Post ${post.id}`} 
          className="detail-image"
        />
        <div className="detail-content">
          <h1>{post.title}</h1>
          <span className="user-badge">Posted by User ID: {post.userId}</span>
          <p className="detail-body">{post.body}</p>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;