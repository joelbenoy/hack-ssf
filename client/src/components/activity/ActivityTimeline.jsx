import React from 'react';
import ActivityCard from './ActivityCard';

const ActivityTimeline = ({ activities, onActivityClick }) => {
  return (
    <div className="py-2">
      {activities.map((activity, index) => (
        <ActivityCard 
          key={activity.id || index} 
          activity={activity} 
          onClick={onActivityClick} 
        />
      ))}
      
      {activities.length > 0 && (
        <div className="text-center py-6">
          <button className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-colors text-sm">
            Load More Activity
          </button>
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;
