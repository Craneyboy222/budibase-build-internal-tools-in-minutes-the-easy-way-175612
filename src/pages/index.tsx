import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from '../components/ui/Button';

const Home: NextPage = () => {
  const router = useRouter();
  
  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Enterprise Application Home</title>
        <meta name="description" content="Welcome to the enterprise application home page." />
      </Head>
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Welcome to Our Enterprise Application</h1>
      </header>
      <main>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/dashboard">
            <a className="block p-6 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-600">Dashboard</a>
          </Link>
          <Button onClick={() => handleNavigate('/login')}>Login</Button>
          <Button onClick={() => handleNavigate('/register')}>Register</Button>
        </div>
      </main>
    </div>
  );
};

export default Home;
