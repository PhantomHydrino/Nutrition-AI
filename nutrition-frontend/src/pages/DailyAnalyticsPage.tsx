import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import AnalyticsChart from '../components/AnalyticsChart';
import GtaLoading from '../components/GtaLoading';
import { getDaily } from '../api/analytics';
import type { ChartDataPoint } from '../types/types';

const DailyAnalyticsPage: React.FC = () => {
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const daily = await getDaily();

        setData([
          { label: 'Today', value: daily.calories },
          { label: 'Target', value: 2000 },
        ]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      <GtaLoading show={loading} text="COUNTING CALORIES" />
      <Card title="Daily Calories">
        <AnalyticsChart data={data} />
      </Card>
    </div>
  );
};

export default DailyAnalyticsPage;