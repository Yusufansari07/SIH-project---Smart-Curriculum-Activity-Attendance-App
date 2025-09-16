
import React from 'react';
import type { ScheduleItem } from '../../types';
import Card from '../../components/common/Card';
import { BookOpenIcon, LightbulbIcon } from '../../components/common/Icons';

interface DailyRoutineProps {
  schedule: ScheduleItem[];
}

const ScheduleIcon: React.FC<{type: ScheduleItem['type']}> = ({type}) => {
    const baseClasses = "w-6 h-6 mr-4";
    if (type === 'class') {
        return <BookOpenIcon className={`${baseClasses} text-blue-500`} />;
    }
    if (type === 'free') {
        return <LightbulbIcon className={`${baseClasses} text-amber-500`} />;
    }
    return null;
}

const DailyRoutine: React.FC<DailyRoutineProps> = ({ schedule }) => {
  const getCardColor = (type: ScheduleItem['type']) => {
    switch(type) {
      case 'class': return 'bg-blue-50 border-l-4 border-blue-500';
      case 'free': return 'bg-amber-50 border-l-4 border-amber-500';
      case 'break': return 'bg-green-50 border-l-4 border-green-500';
      default: return 'bg-slate-50 border-l-4 border-slate-400';
    }
  }

  return (
    <Card>
      <h3 className="text-xl font-bold mb-4 text-slate-900">Today's Routine</h3>
      <div className="space-y-3">
        {schedule.map((item, index) => (
          <div key={index} className={`p-4 rounded-lg flex items-center ${getCardColor(item.type)}`}>
            {item.type !== 'break' && <ScheduleIcon type={item.type} />}
            <div className="flex-grow">
              <p className="font-semibold text-slate-800">{item.subject}</p>
              {item.type === 'class' && item.teacher && <p className="text-sm text-slate-500">{item.teacher}</p>}
              {item.type === 'free' && <p className="text-sm text-amber-600 font-medium">Engage in a suggested activity!</p>}
            </div>
            <p className="font-mono text-sm text-slate-600">{item.time}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default DailyRoutine;