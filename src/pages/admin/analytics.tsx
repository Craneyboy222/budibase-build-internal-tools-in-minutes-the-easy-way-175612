import { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner, Error, Chart } from '../components/UI';

const AdminAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {analyticsData.map((data, index) => (
          <Chart key={index} data={data} />
        ))}
      </div>
    </div>
  );
};

export default AdminAnalytics;