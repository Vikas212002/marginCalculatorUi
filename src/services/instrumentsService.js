export async function fetchInstruments(query = "") {
  try {
    const res = await fetch("/data/mockInstruments.json");
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    const allInstruments = await res.json();

    // Filter results based on query
    if (!query) return allInstruments;

    const lowerQuery = query.toLowerCase();
    return allInstruments.filter(
      (inst) =>
        inst.name.toLowerCase().includes(lowerQuery) ||
        inst.symbol.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error("Failed to fetch instruments:", error);
    return [];
  }
}
