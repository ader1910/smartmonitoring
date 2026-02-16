import { Zap } from 'lucide-react';

const PowerMonitor = ({ data }) => {
  return (
    <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-xl shadow-lg">
      <div className="flex items-center space-x-3 mb-4">
        <Zap className="text-yellow-500" size={24}/>
        <h3 className="text-xl font-bold">Power Monitoring</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b dark:border-dark-border">
            <tr>
              <th className="p-2 text-sm font-semibold text-gray-500 dark:text-dark-text-secondary">Sensor ID</th>
              <th className="p-2 text-sm font-semibold text-gray-500 dark:text-dark-text-secondary">Voltage (V)</th>
              <th className="p-2 text-sm font-semibold text-gray-500 dark:text-dark-text-secondary">Current (A)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((sensor, index) => (
              <tr key={sensor.id} className={`border-b dark:border-dark-border ${index === data.length - 1 ? 'border-none' : ''}`}>
                <td className="p-3 font-medium">{sensor.id}</td>
                <td className="p-3 font-mono">{sensor.voltage.toFixed(1)}</td>
                <td className="p-3 font-mono">{sensor.current.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PowerMonitor;