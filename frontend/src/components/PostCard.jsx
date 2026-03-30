import React, { useState } from 'react';
import api from '../api';
import { formatDistanceToNow } from 'date-fns';

const PostCard = ({ post, onUpdate }) => {
  const [comment, setComment] = useState('');

  const isLiked = post.likes.includes(localStorage.getItem('userId')) || post.likes.find(id => id === localStorage.getItem('userId'));

  const likeOrUnlike = async () => {
    try {
      await api.put(`/posts/${isLiked ? 'unlike' : 'like'}/${post._id}`);
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      await api.post(`/posts/comment/${post._id}`, { text: comment.trim() });
      setComment('');
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const deletePost = async () => {
    try {
      await api.delete(`/posts/${post._id}`);
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const moodOptions = {
    Ecstatic: '🤩',
    Happy: '😊',
    Neutral: '😐',
    Sad: '😢',
    Angry: '😠',
  };

  const moodLabel = post.mood || 'Neutral';

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mb-4 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{post.user?.name || 'Unknown'}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-100">
          {moodOptions[moodLabel]} {moodLabel}
        </div>
      </div>
      <p className="mt-2">{post.text}</p>
      {post.image && <img src={post.image} alt="post" className="mt-3 rounded" />}

      <div className="flex gap-2 items-center mt-3">
        <button onClick={likeOrUnlike} className="px-3 py-1 rounded bg-sky-500 text-white">{isLiked ? 'Unlike' : 'Like'}</button>
        <span>{post.likes.length} likes</span>
      </div>

      <div className="mt-3 flex gap-2">
        <input value={comment} onChange={e => setComment(e.target.value)} className="flex-1 border rounded px-2 py-1" placeholder="Write a comment..." />
        <button onClick={handleComment} className="bg-sky-500 text-white px-3 rounded">Post</button>
      </div>

      <div className="mt-3">
        {post.comments?.map(c => (
          <div key={c._id || c.createdAt} className="border-t pt-2 text-sm">
            <strong>{c.user?.name || 'User'}:</strong> {c.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostCard;
