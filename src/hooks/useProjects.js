import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Automatically fetch projects when the hook is loaded
  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      setProjects(data || []);
    }
    setLoading(false);
  }

  async function addProject(project) {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select();

    if (!error && data) {
      setProjects(prev => [data[0], ...prev]);
    }
  }

  async function updateProject(id, updates) {
    const { error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id);

    if (!error) {
      setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    }
  }

  async function deleteProject(id) {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (!error) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  }

  return { projects, loading, addProject, updateProject, deleteProject };
}