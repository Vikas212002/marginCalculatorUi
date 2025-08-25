import { Card, CardContent, Typography } from '@mui/material';

export default function IpInfoCard({ publicIP, localIP }) {
  return (
    <Card>
      <CardContent>
        <Typography>Public IP: {publicIP || 'Loading...'}</Typography>
        <Typography>Local IP: {localIP || 'Loading...'}</Typography>
      </CardContent>
    </Card>
  );
}