import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { fetchApplications } from '../lib/api';
import { ApplicationCard } from '../components/ApplicationCard';

const Dashboard: NextPage = () => {
  const { data, error, isLoading } = useQuery('applications', fetchApplications);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading applications</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Dashboard</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.map(application => (
          <ApplicationCard key={application.id} application={application} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
