import React, { createContext, useState, useContext } from 'react';

const TimelineContext = createContext();

export const TimelineProvider = ({ children }) => {
  const [timeline, setTimeline] = useState([
    { id: 1, friendName: "Tom Baker", type: "Meetup", date: "March 29, 2026", title: "Meetup with Tom Baker" },
    { id: 2, friendName: "Sarah Chen", type: "Text", date: "March 28, 2026", title: "Text with Sarah Chen" },
    { id: 3, friendName: "Olivia Martinez", type: "Meetup", date: "March 26, 2026", title: "Meetup with Olivia Martinez" },
    { id: 4, friendName: "Aisha Patel", type: "Video", date: "March 23, 2026", title: "Video with Aisha Patel" },
    { id: 5, friendName: "Sarah Chen", type: "Meetup", date: "March 21, 2026", title: "Meetup with Sarah Chen" },
    { id: 6, friendName: "Marcus Johnson", type: "Call", date: "March 19, 2026", title: "Call with Marcus Johnson" },
    { id: 7, friendName: "Aisha Patel", type: "Meetup", date: "March 17, 2026", title: "Meetup with Aisha Patel" },
    { id: 8, friendName: "Olivia Martinez", type: "Text", date: "March 13, 2026", title: "Text with Olivia Martinez" },
    { id: 9, friendName: "Lisa Nakamura", type: "Call", date: "March 11, 2026", title: "Call with Lisa Nakamura" },
    { id: 10, friendName: "Sarah Chen", type: "Call", date: "March 11, 2026", title: "Call with Sarah Chen" },
    { id: 11, friendName: "Marcus Johnson", type: "Video", date: "March 6, 2026", title: "Video with Marcus Johnson" },
    { id: 12, friendName: "Ryan O'Brien", type: "Video", date: "February 24, 2026", title: "Video with Ryan O'Brien" }
  ]);

  const addLog = (friendName, type) => {
    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric'
    });
    const newEntry = {
      id: Date.now(),
      friendName,
      type,
      date: formattedDate,
      title: `${type} with ${friendName}`
    };
    setTimeline(prev => [newEntry, ...prev]);
  };

  return (
    <TimelineContext.Provider value={{ timeline, addLog }}>
      {children}
    </TimelineContext.Provider>
  );
};

export const useTimeline = () => useContext(TimelineContext);