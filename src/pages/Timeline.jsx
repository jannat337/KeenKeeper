import React, { useState } from 'react';
import { useTimeline } from '../context/TimelineContext';
import { ChevronDown } from 'lucide-react';
import callIcon from '../assets/call.png';
import textIcon from '../assets/text.png';
import videoIcon from '../assets/video.png';
import meetupIcon from '../assets/meetup.png';

const typeConfig = {
  Call: { icon: callIcon, bg: 'bg-blue-50' },
  Text: { icon: textIcon, bg: 'bg-purple-50' },
  Video: { icon: videoIcon, bg: 'bg-green-50' },
  Meetup: { icon: meetupIcon, bg: 'bg-orange-50' },
};

export default function Timeline() {
  const { timeline } = useTimeline();
  const [activeFilter, setActiveFilter] = useState('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filterOptions = ['All', 'Call', 'Text', 'Video', 'Meetup'];
  const filtered = activeFilter === 'All' ? timeline : timeline.filter(item => item.type === activeFilter);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-black text-[#1E1E1E]">Timeline</h1>

      <div className="relative w-52">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-600 shadow-sm hover:border-gray-300 transition"
        >
          <span>{activeFilter === 'All' ? 'Filter timeline' : activeFilter}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>
        {dropdownOpen && (
          <div className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
            {filterOptions.map(opt => (
              <button
                key={opt}
                onClick={() => { setActiveFilter(opt); setDropdownOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition ${activeFilter === opt ? 'text-[#244D3F] font-semibold' : 'text-gray-600'}`}
              >
                {opt === 'All' ? 'All interactions' : opt}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-16 text-sm">No entries found.</p>
        ) : (
          filtered.map(entry => {
            const config = typeConfig[entry.type] || typeConfig.Meetup;
            return (
              <div key={entry.id} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition">
                <div className={`w-10 h-10 rounded-full ${config.bg} flex items-center justify-center shrink-0`}>
                  <img src={config.icon} alt={entry.type} className="w-5 h-5 object-contain" />
                </div>
                <div>
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{entry.type}</span>{' '}
                    <span className="text-gray-400">with</span>{' '}
                    <span className="font-medium">{entry.friendName}</span>
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{entry.date}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}