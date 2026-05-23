import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function Files() {
  const [files, setFiles] = useState([]); // 
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchFiles();
  }, []);

  function fetchFiles() {
    supabase.from('files').select('*') // 
      .order('uploaded_at', { ascending: false }) // 
      .then(({ data }) => setFiles(data || [])); // 
  }

  async function handleUpload(e) {
    const file = e.target.files[0]; // 
    if (!file) return; // 
    
    setUploading(true);
    const path = `${Date.now()}-${file.name}`; // 
    
    // 1. Upload asset to the Supabase Storage Bucket
    const { error: storageError } = await supabase.storage
      .from('project-files') // [cite: 71]
      .upload(path, file); // 

    if (storageError) {
      console.error(storageError);
      setUploading(false);
      return;
    }

    // 2. Resolve the public downloadable URL
    const url = supabase.storage
      .from('project-files')
      .getPublicUrl(path).data.publicUrl; // 

    // 3. Write row mapping reference into Database Table
    const { data: row } = await supabase.from('files')
      .insert([{ name: file.name, url, file_type: file.type }]).select(); // 

    if (row) {
      setFiles(prev => [row[0], ...prev]); // 
    }
    setUploading(false);
  }

  return (
    <div className='p-8 max-w-5xl mx-auto'>
      <div className="mb-6">
        <h2 className='text-xl font-bold text-gray-900 tracking-tight'>File Vault</h2>
        <p className='text-xs text-gray-500 mt-0.5'>Secure asset locker and static storage</p>
      </div>

      {/* Upload Zone */}
      <label className='block border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center text-sm text-gray-400 cursor-pointer hover:border-gray-400 bg-white transition-all mb-6 shadow-2xs'>
        {uploading ? 'Uploading asset to storage...' : 'Drag & drop or click to upload static references'}
        <input type='file' className='hidden' onChange={handleUpload} disabled={uploading} />
      </label>

      {/* Asset Grid Layout */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
        {files.map(f => (
          <a key={f.id} href={f.url} target='_blank' rel='noreferrer' // [cite: 70]
            className='bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-gray-400 shadow-3xs transition-all flex flex-col items-center justify-center'
          >
            <div className='text-3xl mb-2'>📄</div> {/*  */}
            <p className='text-xs font-semibold text-gray-800 truncate w-full'>{f.name}</p> {/*  */}
          </a>
        ))}
      </div>
    </div>
  );
}