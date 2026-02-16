import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart3 } from 'lucide-react';

const AnalyticsChart = ({ data }) => {
  return (
    <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-xl shadow-lg">
      <div className="flex items-center space-x-3 mb-4">
        <BarChart3 className="text-blue-500" size={24}/>
        <h3 className="text-xl font-bold">Tren Berat Sampah (24 Jam)</h3>
      </div>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
            <XAxis dataKey="time" tick={{ fill: 'rgb(160, 174, 192)' }} fontSize={12} />
            <YAxis unit="kg" tick={{ fill: 'rgb(160, 174, 192)' }} fontSize={12}/>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                borderColor: '#4a5568',
                color: '#e2e8f0'
              }}
              labelStyle={{ color: '#a0aec0' }}
            />
            <Legend />
            <Line type="monotone" dataKey="organic" stroke="hsl(140, 70%, 45%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="inorganic" stroke="hsl(210, 80%, 55%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="can" stroke="hsl(45, 90%, 55%)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;