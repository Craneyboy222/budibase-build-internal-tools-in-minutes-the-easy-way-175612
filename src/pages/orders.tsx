import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useQuery } from 'react-query';
import { fetchOrders } from '../lib/api';
import { OrderCard } from '../components/OrderCard';

const Orders: NextPage = () => {
  const { data, error, isLoading } = useQuery('orders', fetchOrders);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading orders</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Orders</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Orders</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;
