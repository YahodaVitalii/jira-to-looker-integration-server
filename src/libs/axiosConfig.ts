import axios from 'axios';

const AtlassianApiFetch = axios.create({
  baseURL: 'https://api.atlassian.com',
  headers: {
    Accept: 'application/json',
  },
});

export default AtlassianApiFetch;
