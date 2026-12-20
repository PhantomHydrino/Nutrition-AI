import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import AnalyticsChart from '../components/AnalyticsChart';
import GtaLoading from '../components/GtaLoading';
import { getWeekly } from '../api/analytics';
import type { ChartDataPoint } from '../types/types';

const WeeklyAnalyticsPage: React.FC = () => {
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const weekly = await getWeekly();

        const chartData: ChartDataPoint[] = Object.entries(weekly).map(([day, calories]) => ({
          label: new Date(day).toLocaleDateString(undefined, {
            weekday: 'short',
          }),
          value: calories,
        }));

        setData(chartData);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      <GtaLoading show={loading} text="TRACKING WANTED LEVEL" />
      <Card title="Weekly Calories">
        <AnalyticsChart data={data} />
      </Card>
    </div>
  );
};

export default WeeklyAnalyticsPage;