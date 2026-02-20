import axios from 'axios';
import { getConfig } from './config.js';

const BASE_URL = getConfig('baseUrl') || 'https://api.example.com';

function getClient() {
  const apiKey = getConfig('apiKey');
  if (!apiKey) throw new Error('Not configured. Run: zoom config set --api-key YOUR_KEY');
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }
  });
}

// Example API call
export async function listResources() {
  const client = getClient();
  const res = await client.get('/resources');
  return res.data;
}

export async function getResource(id) {
  const client = getClient();
  const res = await client.get(`/resources/${id}`);
  return res.data;
}
