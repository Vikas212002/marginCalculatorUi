import "../App.css";

export default function ContractsTable({ contracts, onDelete }) {
  const headers = [
    'Contract', 'Qty', 'Trade', 'Strike',
    'Span Margin', 'Exposure Margin', 'Total Margin', 'Action'
  ];
  return (
    <div className="table-container">
      <div className="table-header">
        {headers.map((header, index) => (
          <div key={index} className="table-cell header-cell">
            {header}
          </div>
        ))}
      </div>
      {contracts.length === 0 ? (
        <div className="table-empty">No contracts added yet</div>
      ) : (
        contracts.map((contract) => (
          <div key={contract.id} className="table-row">
            <div className="table-cell">{contract.contract}</div>
            <div className="table-cell center">{contract.qty}</div>
            <div className="table-cell center">{contract.trade}</div>
            <div className="table-cell center">{contract.strike}</div>
            <div className="table-cell right">{contract.span}</div>
            <div className="table-cell right">{contract.exposure}</div>
            <div className="table-cell right">{contract.total}</div>
            <div className="table-cell center">
              <button
                onClick={() => onDelete(contract.id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
