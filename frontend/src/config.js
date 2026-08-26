const isViteDev = window.location.port === '5173';
export const API_BASE = isViteDev ? 'http://localhost:8000' : window.location.origin;
export const WS_BASE = isViteDev 
  ? 'ws://localhost:8000' 
  : (window.location.protocol === 'https:' ? 'wss://' : 'ws://') + window.location.host;
