import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { fetchProducts } from '../lib/api';
import { ProductCard } from '../components/ProductCard';

const Products: NextPage = () => {
  const { data, error, isLoading } = useQuery('products', fetchProducts);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Products</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.map(product => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <a className="block">
              <ProductCard product={product} />
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
