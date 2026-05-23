import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import friendsData from '../data/friends.json';

export default function Home() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setFriends(friendsData);
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const getStatusStyle = (status) => {
    if (status === 'overdue') return 'bg-red-500 text-white';
    if (status === 'almost due') return 'bg-amber-500 text-white';
    return 'bg-emerald-600 text-white';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#244D3F]"></div>
        <p className="text-sm text-gray-400">Loading your friends...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-10 bg-gray-50/50 min-h-screen">
      <section className="text-center max-w-2xl mx-auto space-y-4 px-4">
        <h1 className="text-4xl font-black text-[#1E1E1E] tracking-tight sm:text-5xl">
          Friends to keep close in your life
        </h1>
        <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button className="inline-flex items-center gap-2 bg-[#244D3F] text-white px-4 py-2 rounded-md text-sm font-semibold shadow-sm hover:opacity-90 transition">
          <UserPlus className="w-4 h-4" /> Add a Friend
        </button>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 max-w-5xl mx-auto">
        {[
          { label: 'Total Friends', val: friends.length },
          { label: 'On Track', val: friends.filter(f => f.status === 'on-track').length },
          { label: 'Need Attention', val: friends.filter(f => f.status === 'overdue' || f.status === 'almost due').length },
          { label: 'Interactions This Month', val: 12 }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 border border-gray-100 rounded-xl text-center shadow-sm">
            <p className="text-2xl font-extrabold text-[#1E1E1E]">{item.val}</p>
            <p className="text-xs font-medium text-gray-400 mt-1">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-xl font-bold text-[#1E1E1E] mb-6">Your Friends</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {friends.map(friend => (
            <div
              key={friend.id}
              onClick={() => navigate(`/friend/${friend.id}`)}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 flex flex-col items-center text-center space-y-3"
            >
              <img src={friend.picture} alt={friend.name} className="w-20 h-20 rounded-full object-cover border border-gray-100" />
              <div>
                <h3 className="font-bold text-[#1E1E1E] text-base">{friend.name}</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">{friend.days_since_contact}d ago</p>
              </div>
              <div className="flex flex-wrap gap-1 justify-center">
                {friend.tags.map(tag => (
                  <span key={tag} className="bg-emerald-50 text-emerald-700 text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
              <span className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-bold ${getStatusStyle(friend.status)}`}>
                {friend.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}