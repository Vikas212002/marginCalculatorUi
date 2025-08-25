export async function fetchMargins(instrument) {
    if (!instrument) {
      throw new Error('Instrument is required to fetch margins');
    }
  
    try {
      const response = await fetch(`/api/margins?symbol=${encodeURIComponent(instrument)}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch margins: ${response.statusText}`);
      }
      const data = await response.json();
  
      // Ensure returned object has expected keys
      return {
        span: data.span || 0,
        exposure: data.exposure || 0,
        total: data.total || 0,
        benefit: data.benefit || 0
      };
    } catch (error) {
      console.error(error);
      return {
        span: 0,
        exposure: 0,
        total: 0,
        benefit: 0
      };
    }
  }
  