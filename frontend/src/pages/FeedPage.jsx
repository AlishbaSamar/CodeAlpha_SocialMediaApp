import React, { useContext, useEffect, useState } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [mood, setMood] = useState('Neutral');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get('/posts');
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {
    if (!text.trim()) return;
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('text', text.trim());
      formData.append('mood', mood);
      if (image) formData.append('image', image);

      await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setText('');
      setImage(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const moodCounts = posts.reduce((acc, post) => {
    const key = post.mood || 'Neutral';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const moodSummary = [
    { name: 'Ecstatic', color: 'from-amber-400 to-amber-600' },
    { name: 'Happy', color: 'from-lime-400 to-lime-600' },
    { name: 'Neutral', color: 'from-slate-400 to-slate-600' },
    { name: 'Sad', color: 'from-cyan-400 to-cyan-600' },
    { name: 'Angry', color: 'from-rose-400 to-rose-600' },
  ].map(item => ({
    ...item,
    count: moodCounts[item.name] || 0,
    percent: posts.length ? Math.round(((moodCounts[item.name] || 0) / posts.length) * 100) : 0,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <div className="mb-4 bg-white rounded-xl p-4 shadow-sm border border-sky-100 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="font-bold text-lg">Create Post</h2>

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {[
            { name: 'Ecstatic', icon: '🤩', color: 'bg-amber-200 text-amber-800' },
            { name: 'Happy', icon: '😊', color: 'bg-lime-200 text-lime-800' },
            { name: 'Neutral', icon: '😐', color: 'bg-slate-200 text-slate-800' },
            { name: 'Sad', icon: '😢', color: 'bg-cyan-100 text-cyan-800' },
            { name: 'Angry', icon: '😠', color: 'bg-rose-200 text-rose-800' },
          ].map((option) => (
            <button
              key={option.name}
              onClick={() => setMood(option.name)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition ${option.color} ${mood === option.name ? 'ring-2 ring-sky-500' : 'opacity-70 hover:opacity-100'}`}
            >
              {option.icon} {option.name}
            </button>
          ))}
        </div>

        <textarea
          className="w-full border rounded mt-3 p-2 bg-white dark:bg-slate-900 dark:text-white"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
        />
        <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} className="mt-2" />
        <button onClick={createPost} className="mt-3 px-4 py-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded shadow-md hover:from-sky-600 hover:to-indigo-600" disabled={loading}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </div>

      {posts.length > 0 && (
        <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h3 className="font-semibold text-lg">Mood Bloom Tracker</h3>
          <p className="text-sm text-slate-500 dark:text-slate-300">Live mood snapshot of your feed.</p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5">
            {moodSummary.map(item => (
              <div key={item.name} className={`rounded-lg p-2 text-center text-xs font-semibold text-white bg-gradient-to-r ${item.color}`}>
                <div className="rounded-md bg-black/10 p-1 text-sm font-bold">{item.name}</div>
                <div className="mt-1">{item.count} posts</div>
                <div className="text-[11px] opacity-80">{item.percent}%</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        {posts.map(post => (
          <PostCard key={post._id} post={post} onUpdate={fetchPosts} />
        ))}
      </div>
    </div>
  );
};

export default FeedPage;
