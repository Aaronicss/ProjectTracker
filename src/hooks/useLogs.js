import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  async function fetchLogs() {
    setLoading(true);
    const { data, error } = await supabase
      .from('logs')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      setLogs(data || []);
    }
    setLoading(false);
  }

  async function addLog(log) {
    const { data, error } = await supabase
      .from('logs')
      .insert([log])
      .select();

    if (!error && data) {
      setLogs(prev => [data[0], ...prev]);
    }
  }

  return { logs, loading, addLog };
}