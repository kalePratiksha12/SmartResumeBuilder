import React, { useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
const schema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email().required(),
  phone: yup.string().required()
});

export default function ResumeForm({ onSaved }){
  const { register, handleSubmit } = useForm({ resolver: yupResolver(schema) });
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(null);
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  async function onSubmit(data){
    try{
      setLoading(true);
      const token = localStorage.getItem('token');
      const payload = {...data, template: data.template || 'template1'};
      // Save resume
      await axios.post(apiBase + '/api/resumes', payload, { headers:{ Authorization: 'Bearer '+token }});
      alert('Saved!');
      if(onSaved) onSaved();
    }catch(e){ alert(e.response?.data?.error || e.message); }
    finally{ setLoading(false); }
  }

  async function getAIsuggestions(values){
    try{
      setLoading(true); setSuggestions(null);
      const token = localStorage.getItem('token');
      const res = await axios.post(apiBase + '/api/resumes/suggest', values, { headers:{ Authorization: 'Bearer '+token }});
      setSuggestions(res.data);
    }catch(e){ alert(e.response?.data?.error || e.message); }
    finally{ setLoading(false); }
  }

  return (
    <div className='bg-white p-4 rounded shadow'>
      <h3 className='font-semibold mb-2'>Create Resume</h3>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-2'>
        <input {...register('name')} placeholder='Full name' className='p-2 border rounded w-full' />
        <input {...register('email')} placeholder='Email' className='p-2 border rounded w-full' />
        <input {...register('phone')} placeholder='Phone' className='p-2 border rounded w-full' />
        <textarea {...register('education')} placeholder='Education' className='p-2 border rounded w-full' />
        <textarea {...register('experience')} placeholder='Experience' className='p-2 border rounded w-full' />
        <input {...register('skills')} placeholder='Skills (comma separated)' className='p-2 border rounded w-full' />
        <div className='flex gap-2'>
          <select {...register('template')} className='p-2 border rounded'>
            <option value='template1'>Template 1</option>
            <option value='template2'>Template 2</option>
          </select>
          <button type='button' onClick={()=>{
            const vals = { name: document.querySelector('[name=name]').value,
                           education: document.querySelector('[name=education]').value,
                           experience: document.querySelector('[name=experience]').value,
                           skills: document.querySelector('[name=skills]').value
                         };
            getAIsuggestions(vals);
          }} className='px-3 py-1 bg-blue-600 text-white rounded'>Get AI Suggestions</button>
          <button type='submit' className='px-3 py-1 bg-green-600 text-white rounded'>{loading? 'Saving...':'Save'}</button>
        </div>
      </form>

      {suggestions && (
        <div className='mt-3 p-2 bg-gray-100 rounded'>
          <h4 className='font-semibold'>AI Summary</h4>
          <p>{suggestions.summary}</p>
          {Array.isArray(suggestions.bullets) && suggestions.bullets.length>0 && (
            <ul className='list-disc ml-5 mt-2'>
              {suggestions.bullets.map((b,i)=>(<li key={i}>{b}</li>))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
