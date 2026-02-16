import { Trash2, TrendingUp } from "lucide-react";

const WasteCard = ({ icon, name, level, weight, color }) => {
  const isDanger = level > 90;
  const progressBarColor = isDanger ? "bg-waste-danger" : color;

  return (
    <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-xl shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-full ${color}`}>
            {icon}
          </div>
          <h3 className="text-xl font-bold text-gray-700 dark:text-dark-text">{name}</h3>
        </div>
        {isDanger && <span className="text-xs font-bold text-white bg-waste-danger px-2 py-1 rounded-full">FULL</span>}
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-sm font-medium text-gray-500 dark:text-dark-text-secondary">Level Ketinggian</span>
            <span className={`text-2xl font-bold ${isDanger ? 'text-waste-danger' : 'text-gray-800 dark:text-dark-text'}`}>
              {level}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className={`h-4 rounded-full transition-all duration-500 ${progressBarColor}`}
              style={{ width: `${level}%` }}
            ></div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 pt-2">
            <TrendingUp size={24} className="text-gray-400"/>
            <p className="text-lg">
                <span className="font-bold text-gray-800 dark:text-dark-text">{weight}</span>
                <span className="text-sm text-gray-500 dark:text-dark-text-secondary"> kg</span>
            </p>
        </div>
      </div>
    </div>
  );
};

export default WasteCard;