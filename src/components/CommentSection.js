import { useState, useEffect } from 'react';
import './CommentSection.css';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/comment/${postId}`)
      .then(res => res.json())
      .then(data => setComments(data));
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${process.env.REACT_APP_API_URL}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId, author, text })
    });

    if (response.ok) {
      const newComment = await response.json();
      setComments([newComment, ...comments]);
      setAuthor('');
      setText('');
    }
  };

  return (
    <div className="comment-section">
      <h3 className="comment-title">💬 Comments</h3>
      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          placeholder="Your name"
          required
        />
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write your comment..."
          required
        />
        <button type="submit">Post Comment</button>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first!</p>
        ) : (
          comments.map(comment => (
            <div key={comment._id} className="comment">
              <p className="comment-author"><strong>{comment.author}</strong> <span className="timestamp">{new Date(comment.createdAt).toLocaleString()}</span></p>
              <p className="comment-text">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
