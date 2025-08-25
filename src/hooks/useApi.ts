import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface UseApi<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  fetchData: () => void;
}

export const useApi = <T>(url: string, config?: AxiosRequestConfig): UseApi<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get<T>(url, config);
      setData(response.data);
    } catch (err) {
      setError('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, loading, error, fetchData };
};