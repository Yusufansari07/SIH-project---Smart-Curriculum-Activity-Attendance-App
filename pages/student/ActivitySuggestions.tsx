
import React, { useState, useEffect } from 'react';
import type { Student, Activity } from '../../types';
import { generateActivities } from '../../services/geminiService';
import Card from '../../components/common/Card';
import { getActivityIcon } from '../../components/common/Icons';


interface ActivitySuggestionsProps {
  student: Student;
}

const ActivitySuggestions: React.FC<ActivitySuggestionsProps> = ({ student }) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      setIsLoading(true);
      const generated = await generateActivities(student);
      setActivities(generated);
      setIsLoading(false);
    };
    fetchActivities();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [student]);

  const categoryColors: { [key: string]: string } = {
    'Skill Building': 'bg-blue-100 text-blue-800',
    'Goal Setting': 'bg-purple-100 text-purple-800',
    'Career Prep': 'bg-green-100 text-green-800',
    'Assignments': 'bg-yellow-100 text-yellow-800',
    'Creative': 'bg-pink-100 text-pink-800',
  };

  const renderSkeleton = () => (
    Array.from({ length: 4 }).map((_, index) => (
      <div key={index} className="bg-white p-4 rounded-lg shadow animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="h-3 bg-slate-200 rounded w-full"></div>
          </div>
        </div>
      </div>
    ))
  );

  return (
    <Card>
      <h3 className="text-xl font-bold mb-4 text-slate-900">Free Period Activities</h3>
      <p className="text-slate-600 mb-6">Here are some personalized tasks to help you grow. Make the most of your free time!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading ? renderSkeleton() : activities.map((activity, index) => {
          const Icon = getActivityIcon(activity.icon);
          return (
            <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{activity.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                   <span className={`inline-block mt-3 px-2 py-1 text-xs font-semibold rounded-full ${categoryColors[activity.category] || 'bg-slate-100 text-slate-800'}`}>
                      {activity.category}
                    </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default ActivitySuggestions;