import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { Spinner, Error } from '../components/UI';

const CategoryDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Category Detail - {category.name}</title>
      </Head>
      <h1 className="text-2xl font-bold mb-4">Category: {category.name}</h1>
      <div>
        {/* Category details go here */}
      </div>
    </div>
  );
};

export default CategoryDetail;