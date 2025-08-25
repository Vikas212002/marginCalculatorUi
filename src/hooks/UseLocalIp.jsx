import { useEffect, useState } from 'react';

export default function useLocalIP() {
  const [ip, setIp] = useState(null);

  useEffect(() => {
    try {
      const rtc = new RTCPeerConnection({ iceServers: [] });
      rtc.createDataChannel('');
      rtc.createOffer().then((offer) => rtc.setLocalDescription(offer));
      rtc.onicecandidate = (ice) => {
        if (!ice || !ice.candidate || !ice.candidate.candidate) return;
        const m = ice.candidate.candidate.match(/([0-9]{1,3}(?:\.[0-9]{1,3}){3})/);
        if (m) setIp(m[1]);
      };
    } catch (e) {
      setIp(null);
      console.log('Error fetching local IP:', e);
    }
  }, []);

  return ip;
}