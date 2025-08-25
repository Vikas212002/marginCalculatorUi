import { useState } from "react";
import "./App.css";

import InstrumentSearch from "./components/InstrumentSearch";
import QuantityInput from "./components/QuantityInput";
import SideSelector from "./components/SideSelector";
import MarginsSummary from "./components/MarginSummary";
import ContractsTable from "./components/ContractsTable";

export default function App() {
  const [selectedInstrument, setSelectedInstrument] = useState(null);
  const [quantity, setQuantity] = useState(0);
  const [side, setSide] = useState("BUY");
  const [searchKey, setSearchKey] = useState(0);
  const [contracts, setContracts] = useState([]);
  const [usedInstruments, setUsedInstruments] = useState([]);

  const handleAdd = () => {
    if (!selectedInstrument || quantity <= 0) return;

    // Add contract
    setContracts((prev) => [
      ...prev,
      {
        id: Date.now(),
        contract: selectedInstrument.symbol,
        qty: quantity,
        trade: side,
        strike: "NA",
        span: "0.00",
        exposure: "0.00",
        total: "0.00",
      },
    ]);

    // Mark instrument as used
    setUsedInstruments((prev) => [...prev, selectedInstrument.symbol]);

    // Reset all input fields
    setSelectedInstrument(null);
    setQuantity(0);
    setSide("BUY");
    setSearchKey((prev) => prev + 1);
  };

  const handleReset = () => {
    setSelectedInstrument(null);
    setQuantity(0);
    setSide("BUY");
    setSearchKey((prev) => prev + 1);
    setContracts([]);
    setUsedInstruments([]);
  };

  const handleDelete = (id) => {
    const deletedContract = contracts.find((c) => c.id === id);
    setContracts((prev) => prev.filter((c) => c.id !== id));

    // Make deleted instrument available again
    if (deletedContract) {
      setUsedInstruments((prev) =>
        prev.filter((symbol) => symbol !== deletedContract.contract)
      );
    }
  };

  return (
    <div className="app-wrapper">
      <div className="card">
        {/* Controls */}
        <div className="controls-grid">
          <div>
            <label className="control-label">Search</label>
            <InstrumentSearch
              key={searchKey}
              onChange={setSelectedInstrument}
              excludeSymbols={usedInstruments} // NEW: pass excluded list
            />
          </div>
          <div>
            <label className="control-label">Quantity</label>
            <QuantityInput
              value={quantity}
              onChange={setQuantity}
              lotSize={selectedInstrument?.lotSize || 0}
              disabled={!selectedInstrument}
            />
          </div>
          <div className="side-col">
            <SideSelector value={side} onChange={setSide} />
          </div>
          <div className="btn-col">
            <button
              onClick={handleAdd}
              className="btn-primary"
              disabled={!selectedInstrument || quantity <= 0}
            >
              Add
            </button>
            <button onClick={handleReset} className="btn-secondary">
              Reset All
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="summary-box">
          <MarginsSummary span={0.0} exposure={0.0} total={0.0} benefit={0.0} />
        </div>

        {/* Table */}
        <h3 className="table-title">Contract</h3>
        <ContractsTable contracts={contracts} onDelete={handleDelete} />
      </div>
    </div>
  );
}
