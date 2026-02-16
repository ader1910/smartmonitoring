import { useState, useEffect } from "react";
import { INITIAL_WASTE_DATA, INITIAL_POWER_DATA, INITIAL_ANALYTICS_DATA } from "../data/mockData";

// JSON structure that ESP32 would send via MQTT/Websocket
const createMockEsp32Payload = (currentData) => {
  return currentData.map(bin => ({
    id: bin.id,
    level: Math.min(100, bin.level + Math.random() * 2), // Naikkan level secara acak
    weight: parseFloat((bin.weight + Math.random() * 0.1).toFixed(2)),
  }));
};

export const useMockWasteData = () => {
  const [connectionStatus, setConnectionStatus] = useState("Online");
  const [wasteData, setWasteData] = useState(INITIAL_WASTE_DATA);
  const [powerData, setPowerData] = useState(INITIAL_POWER_DATA);
  const [analyticsData, setAnalyticsData] = useState(INITIAL_ANALYTICS_DATA);

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Simulate receiving new data from ESP32
      const newEsp32Payload = createMockEsp32Payload(wasteData);

      // 2. Update waste data state based on payload
      setWasteData((prevData) =>
        prevData.map((bin) => {
          const update = newEsp32Payload.find(p => p.id === bin.id);
          return update ? { ...bin, level: Math.round(update.level), weight: update.weight } : bin;
        })
      );

      // 3. Simulate power data fluctuations
      setPowerData(prevPower =>
        prevPower.map(pzem => ({
          ...pzem,
          voltage: parseFloat((220 + Math.random() * 2 - 1).toFixed(1)),
          current: parseFloat((0.5 + Math.random() * 0.2 - 0.1).toFixed(2)),
        }))
      );
      
      // 4. Update analytics chart data (add new, remove old)
      setAnalyticsData(prevAnalytics => {
        const now = new Date();
        const latestWeight = newEsp32Payload.reduce((acc, bin) => ({...acc, [bin.id]: bin.weight}), {});
        
        const newEntry = {
          time: now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          organic: latestWeight.organic,
          inorganic: latestWeight.inorganic,
          can: latestWeight.can,
        };
        
        const updatedAnalytics = [...prevAnalytics.slice(1), newEntry];
        return updatedAnalytics;
      });

    }, 3000); // Update setiap 3 detik

    return () => clearInterval(interval);
  }, [wasteData]); // Dependency on wasteData to create new payload based on current state

  return { connectionStatus, wasteData, powerData, analyticsData };
};