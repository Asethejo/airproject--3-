import { useState, useEffect } from 'react';
import { getCurrentAQI } from '../services/aqiService';

// TODO: In the future, this can be replaced with React Query or SWR:
// export const useAQI = () => useQuery('currentAQI', getCurrentAQI);

export const useAQI = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate network delay for realistic loading states
        await new Promise(resolve => setTimeout(resolve, 800));
        const result = await getCurrentAQI();
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
};
