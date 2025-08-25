import "../App.css";

export default function MarginsSummary({ span, exposure, total, benefit }) {
  const summaryItems = [
    { label: 'Span Margin', value: span },
    { label: 'Exposure Margin', value: exposure },
    { label: 'Total Margin', value: total },
    { label: 'Margin Benefit', value: benefit }
  ];
  return (
    <div className="summary-container">
      {summaryItems.map((item, index) => (
        <div key={index} className="summary-item">
          <div className="summary-label">{item.label}</div>
          <div className="summary-value">{item.value.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
