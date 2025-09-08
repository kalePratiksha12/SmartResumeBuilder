import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

export default function Dashboard(){
  const [resumes, setResumes] = useState([]);
  const [selected, setSelected] = useState(null);
  const ref = useRef();
  const nav = useNavigate();
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(()=>{ fetchList(); },[]);

  async function fetchList(){
    try{
      const token = localStorage.getItem('token');
      if(!token) return nav('/login');
      const res = await axios.get(apiBase + '/api/resumes', { headers:{ Authorization: 'Bearer '+token }});
      setResumes(res.data);
    }catch(e){ console.error(e); if(e.response?.status===401) nav('/login'); }
  }

  function handleSelect(r){ setSelected(r); }

  const handlePrint = useReactToPrint({
    content: ()=> ref.current
  });

  return (
    <div className='grid md:grid-cols-2 gap-4'>
      <div>
        <ResumeForm onSaved={fetchList} />
        <div className='mt-4'>
          <h3 className='font-semibold'>Your Resumes</h3>
          <ul className='space-y-2 mt-2'>
            {resumes.map(r=>(
              <li key={r._id} className='p-2 border rounded flex justify-between items-center'>
                <div>
                  <div className='font-medium'>{r.name}</div>
                  <div className='text-sm text-gray-500'>{new Date(r.createdAt).toLocaleString()}</div>
                </div>
                <div className='space-x-2'>
                  <button onClick={()=>handleSelect(r)} className='px-2 py-1 border rounded'>Preview</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <div className='bg-white p-4 rounded shadow'>
          <div ref={ref}>
            <ResumePreview resume={selected} />
          </div>
          <div className='mt-3 flex gap-2'>
            <button onClick={handlePrint} className='px-3 py-1 bg-indigo-600 text-white rounded'>Download PDF</button>
            <button onClick={()=>{ localStorage.removeItem('token'); nav('/'); }} className='px-3 py-1 border rounded'>Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
