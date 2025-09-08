const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const auth = require('../middleware/auth');
const axios = require('axios');
require('dotenv').config();

router.post('/', auth, async (req,res) => {
  try{
    const data = req.body;
    data.userId = req.user.id;
    const r = new Resume(data);
    await r.save();
    res.status(201).json(r);
  }catch(e){ res.status(500).json({error:e.message}); }
});

router.get('/', auth, async (req,res) => {
  try{
    const list = await Resume.find({userId:req.user.id}).sort({createdAt:-1});
    res.json(list);
  }catch(e){ res.status(500).json({error:e.message}); }
});

router.post('/suggest', auth, async (req,res) => {
  try{
    const { name, education, experience, skills } = req.body;
    const prompt = `You are an expert resume writer. Given these details, return JSON: { "summary": "...", "bullets": ["...","..."] }\nName: ${name}\nEducation:${education}\nExperience:${experience}\nSkills:${skills}`;
    const apiKey = process.env.OPENAI_API_KEY;
    if(!apiKey) return res.status(400).json({error:'OPENAI_API_KEY not set'});
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 400
    }, { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type':'application/json' }});
    const text = response.data.choices?.[0]?.message?.content || '';
    let parsed = { summary: text, bullets: [] };
    try{ parsed = JSON.parse(text); }catch(e){ parsed = { summary: text, bullets: [] }; }
    res.json(parsed);
  }catch(e){ console.error(e.response?.data || e.message); res.status(500).json({error:'AI failed', details:e.message}); }
});

module.exports = router;
