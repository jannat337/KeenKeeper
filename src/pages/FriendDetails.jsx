import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageSquare, Video, ArrowLeft, Clock, Archive, Trash2, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTimeline } from '../context/TimelineContext';
import friendsData from '../data/friends.json';
import callIcon from '../assets/call.png';
import textIcon from '../assets/text.png';
import videoIcon from '../assets/video.png';

const getStatusStyle = (status) => {
  if (status === 'overdue') return 'bg-red-50 text-red-500';
  if (status === 'almost due') return 'bg-amber-50 text-amber-600';
  return 'bg-emerald-50 text-emerald-700';
};

const getStatusLabel = (status) => {
  if (status === 'overdue') return 'Overdue';
  if (status === 'almost due') return 'Almost Due';
  return 'On-Track';
};

export default function FriendDetails() {
  const { id } = useParams();
  const { addLog } = useTimeline();
  const friend = friendsData.find(f => f.id === parseInt(id));

  if (!friend) {
    return (
      <div className="text-center py-16 space-y-2">
        <h3 className="text-lg font-bold text-[#1E1E1E]">Friend Not Found</h3>
        <Link to="/" className="text-[#244D3F] font-semibold flex items-center justify-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const triggerLog = (type) => {
    addLog(friend.name, type);
    toast.success(`${type} with ${friend.name} logged!`, {
      position: 'bottom-center',
      style: { background: '#1E1E1E', color: '#FFF', fontSize: '13px', borderRadius: '10px' }
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Friends
      </Link>

      {/* Main Layout Container */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* Left Column (Fixed size like Figma) */}
        <div className="w-full md:w-[320px] shrink-0 space-y-4">
          
          {/* Profile Card Section */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-8 shadow-sm text-center space-y-5">
            <img 
              src={friend.picture} 
              alt={friend.name} 
              className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-emerald-50 shadow-sm" 
            />
            
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#1E1E1E] tracking-tight">{friend.name}</h2>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block ${getStatusStyle(friend.status)}`}>
                {getStatusLabel(friend.status)}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-1.5 justify-center">
              {friend.tags.map(tag => (
                <span key={tag} className="bg-emerald-50 text-emerald-700 text-[9px] font-extrabold px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Darker Bio Text */}
            <p className="text-gray-700 text-sm italic max-w-[240px] mx-auto leading-relaxed">
              "{friend.bio}"
            </p>
            
            {/* Darker Preferred Method Text */}
            <p className="text-xs text-gray-600 font-medium">
              Preferred: <span className="text-emerald-700 font-bold">email</span>
            </p>
          </div>

          {/* Action Buttons Group */}
          <div className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-sm divide-y divide-gray-100">
            <button className="w-full py-3.5 px-5 hover:bg-gray-50 transition text-sm text-gray-700 font-medium flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" /> Snooze 2 Weeks
            </button>
            <button className="w-full py-3.5 px-5 hover:bg-gray-50 transition text-sm text-gray-700 font-medium flex items-center justify-center gap-2">
              <Archive className="w-4 h-4 text-gray-400" /> Archive
            </button>
            <button className="w-full py-3.5 px-5 hover:bg-red-50 transition text-sm text-red-500 font-medium flex items-center justify-center gap-2">
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        </div>

        {/* Right Column (Takes remaining space) */}
        <div className="flex-grow w-full space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-black text-[#1E1E1E]">{friend.days_since_contact}</p>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Days Since Contact</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm">
              <p className="text-2xl font-black text-[#1E1E1E]">{friend.goal}</p>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Goal (Days)</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm">
              <p className="text-sm font-bold text-gray-700">{friend.next_due_date}</p>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Next Due</p>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <h4 className="text-sm font-bold text-[#1E1E1E]">Relationship Goal</h4>
              <p className="text-xs text-gray-400 mt-0.5">Connect every <span className="font-bold text-gray-700">{friend.goal} days</span></p>
            </div>
            <button className="text-xs font-semibold px-3 py-1.5 border border-gray-200 rounded-md hover:bg-gray-50 flex items-center gap-1">
              <Pencil className="w-3 h-3" /> Edit
            </button>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-[#1E1E1E]">Quick Check-In</h4>
            <div className="grid grid-cols-3 gap-4">
              {[
                { type: 'Call', icon: callIcon },
                { type: 'Text', icon: textIcon },
                { type: 'Video', icon: videoIcon },
              ].map(({ type, icon }) => (
                <button
                  key={type}
                  onClick={() => triggerLog(type)}
                  className="flex flex-col items-center justify-center gap-2 border border-gray-100 py-5 rounded-xl hover:bg-[#244D3F] hover:border-[#244D3F] text-gray-600 transition-all duration-200 group"
                >
                  <img src={icon} alt={type} className="w-5 h-5 object-contain group-hover:brightness-0 group-hover:invert" />
                  <span className="text-xs font-medium group-hover:text-white">{type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}