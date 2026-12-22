import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useItemDetail(id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (ignore) return;
      if (error) setError(error);
      else setItem(data);
      setLoading(false);
    };

    load();
    return () => {
      ignore = true;
    };
  }, [id, reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  return { item, loading, error, reload };
}