import { useEffect, useState } from 'react';

export default function usePublicIP() {
  const [ip, setIp] = useState(null);
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then((r) => r.json())
      .then((d) => setIp(d.ip))
      .catch(() => setIp(null));
  }, []);
  return ip;
}