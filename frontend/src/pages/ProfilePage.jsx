import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const ProfilePage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get(`/users/${id}`);
      setProfile(data);
      const postsData = await api.get(`/posts/user/${id}`);
      setPosts(postsData.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const isFollowed = () => {
    if (!profile?.followers) return false;
    return profile.followers.some(f => (f._id ? f._id === user._id : f === user._id));
  };

  const followHandler = async () => {
    try {
      if (!profile) return;
      const endpoint = isFollowed() ? 'unfollow' : 'follow';
      await api.put(`/users/${endpoint}/${id}`);
      fetchProfile();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-4">Loading profile...</div>;

  if (!profile) return <div className="p-4">User not found.</div>;

  const privateProfile = profile._id === user._id;

  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <div className="bg-white rounded-xl p-5 shadow-sm mb-5">
        <h2 className="text-2xl font-bold">{profile.name}</h2>
        <p className="text-slate-500">{profile.bio || 'Bio not set yet.'}</p>
        <p className="text-sm text-slate-600 mt-2">{profile.followers?.length ?? 0} followers • {profile.following?.length ?? 0} following</p>
        {!privateProfile && (
          <button onClick={followHandler} className="mt-2 px-3 py-2 bg-sky-500 text-white rounded">
            {isFollowed() ? 'Unfollow' : 'Follow'}
          </button>
        )}
      </div>

      <h3 className="text-xl font-semibold mb-3">Posts</h3>
      {posts.map(post => <PostCard key={post._id} post={post} onUpdate={fetchProfile} />)}
    </div>
  );
};

export default ProfilePage;
