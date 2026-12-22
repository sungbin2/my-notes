import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useItems() {
  const [items, setItems] = useState([]);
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
        .order('created_at', { ascending: false });

      if (ignore) return; // 이미 다른 화면으로 떠났으면 무시
      if (error) setError(error);
      else setItems(data);
      setLoading(false);
    };

    load();
    return () => {
      ignore = true;
    };
  }, [reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  return { items, loading, error, reload };
}