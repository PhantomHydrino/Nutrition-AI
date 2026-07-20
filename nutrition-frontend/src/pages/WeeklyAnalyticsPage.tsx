import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import AnalyticsChart from '../components/AnalyticsChart';
import { getWeekly } from '../api/analytics';
import type { ChartDataPoint } from '../types/types';

const WeeklyAnalyticsPage: React.FC = () => {
  const [data, setData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    (async () => {
      const weekly = await getWeekly();

      const chartData: ChartDataPoint[] = Object.entries(weekly).map(([day, calories]) => ({
        label: new Date(day).toLocaleDateString(undefined, {
          weekday: 'short',
        }),
        value: calories,
      }));

      setData(chartData);
    })();
  }, []);

  return (
    <div className="page">
      <Card title="Weekly Calories">
        <AnalyticsChart data={data} />
      </Card>
    </div>
  );
};

export default WeeklyAnalyticsPage;