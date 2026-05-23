import React from 'react';
import { useTimeline } from '../context/TimelineContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLOR_PALETTE = ['#8B5CF6', '#244D3F', '#10B981'];

export default function Stats() {
  const { timeline } = useTimeline();

  const metrics = timeline.reduce((acc, item) => {
    if (['Call', 'Text', 'Video'].includes(item.type)) {
      acc[item.type] = (acc[item.type] || 0) + 1;
    }
    return acc;
  }, { Text: 0, Call: 0, Video: 0 });

  const data = [
    { name: 'Text', value: metrics.Text },
    { name: 'Call', value: metrics.Call },
    { name: 'Video', value: metrics.Video },
  ].filter(d => d.value > 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-black text-[#1E1E1E]">Friendship Analytics</h1>
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">By Interaction Type</p>
        {data.length === 0 ? (
          <p className="text-center text-gray-400 py-16 text-sm">No interactions logged yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={4} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Legend verticalAlign="bottom" iconType="circle" iconSize={8} formatter={(value) => <span className="text-xs text-gray-600">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}