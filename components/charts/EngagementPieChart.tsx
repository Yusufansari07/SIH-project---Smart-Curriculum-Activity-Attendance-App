import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// The 'recharts' Pie component requires a data object
// that can have arbitrary properties, as it adds calculated values to it.
interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

const COLORS = ['#3b82f6', '#818cf8', '#f472b6'];

interface EngagementPieChartProps {
    data: ChartData[];
}

const EngagementPieChart: React.FC<EngagementPieChartProps> = ({data}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          // FIX: The `percent` property from recharts can be undefined. Default to 0 to prevent type errors.
          label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
          stroke="white"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
            contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '0.5rem',
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default EngagementPieChart;