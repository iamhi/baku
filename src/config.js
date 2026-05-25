import dotenv from 'dotenv';
dotenv.config();

const required = (name) => {
  const val = process.env[name];
  if (!val) {
    console.error(`[config] Missing required env var: ${name}`);
    process.exit(1);
  }
  return val;
};

const optional = (name, defaultVal) => process.env[name] ?? defaultVal;

export default {
  nodeEnv: optional('NODE_ENV', 'development'),
  geminiApiKey: optional('GEMINI_API_KEY', ''),
  ollamaBaseUrl: optional('OLLAMA_BASE_URL', 'http://localhost:11434'),
  otakemaruApiUrl: optional('OTAKEMARU_API_URL', 'http://localhost:4000'),
  otakemaruS2SUser: required('OTAKEMARU_S2S_USER'),
  otakemaruS2SPassword: required('OTAKEMARU_S2S_PASSWORD'),
};
