import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Spinner, Error } from '../components/UI';

const AdminDashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/statistics')
      .then(response => {
        setStatistics(response.data);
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
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/admin/users" className="block p-4 bg-gray-100 rounded">User Management</Link>
        <Link href="/admin/products" className="block p-4 bg-gray-100 rounded">Product Management</Link>
        <Link href="/admin/orders" className="block p-4 bg-gray-100 rounded">Order Management</Link>
        <Link href="/admin/analytics" className="block p-4 bg-gray-100 rounded">Analytics</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;