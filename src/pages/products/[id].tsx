import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { fetchProductById } from '../../lib/api';

const ProductDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data, error, isLoading } = useQuery(['product', id], () => fetchProductById(id as string), { enabled: !!id });

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Error loading product</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>{data.name}</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">{data.name}</h1>
      <p>{data.description}</p>
      <p className="mt-4 text-lg font-semibold">Price: ${data.price}</p>
    </div>
  );
};

export default ProductDetail;
