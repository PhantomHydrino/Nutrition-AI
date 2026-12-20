import React, { useEffect, useState } from 'react';
import HistoryList from '../components/HistoryList';
import GtaLoading from '../components/GtaLoading';
import { getHistory } from '../api/food';
import Card from '../components/Card';
import type { FoodLog } from '../types/types';

const HistoryPage: React.FC = () => {
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getHistory();
        setLogs(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      <GtaLoading show={loading} text="FETCHING RAP SHEET" />
      <Card title="Your Food History">
        <HistoryList logs={logs} />
      </Card>
    </div>
  );
};

export default HistoryPage;