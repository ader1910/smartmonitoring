import { Recycle, Package, Box } from 'lucide-react';
import Header from './Header';
import WasteCard from './WasteCard';
import PowerMonitor from './PowerMonitor';
import AnalyticsChart from './AnalyticsChart';
import { useMockWasteData } from '../hooks/useMockWasteData';

const ICONS = {
  organic: <Recycle color="white" />,
  inorganic: <Package color="white" />,
  can: <Box color="white" />,
};

const Dashboard = () => {
  const { connectionStatus, wasteData, powerData, analyticsData } = useMockWasteData();

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <Header status={connectionStatus} />
      
      <main>
        {/* Hero Section: Waste Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {wasteData.map((bin) => (
            <WasteCard
              key={bin.id}
              name={bin.name}
              level={bin.level}
              weight={bin.weight}
              color={bin.color}
              icon={ICONS[bin.id]}
            />
          ))}
        </section>

        {/* Monitoring Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PowerMonitor data={powerData} />
          <AnalyticsChart data={analyticsData} />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;