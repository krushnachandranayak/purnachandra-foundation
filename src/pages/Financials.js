import React from 'react';
import { foundationData } from '../data/foundationData';

function Financials() {
  const financialData = foundationData.financials;

  return (
    <div className="page-container fade-in-up">
      <h1 className="page-title">Financial Results (in lakhs)</h1>
      <p className="page-intro">A summary of the foundation's financial performance for the past fiscal years.</p>
      
      <div className="table-container fade-in-up" style={{ animationDelay: '0.2s' }}>
        <table>
          <thead>
            <tr>
              <th>Particulars</th>
              <th>FY 2023-24</th>
              <th>FY 2022-23</th>
            </tr>
          </thead>
          <tbody>
            {financialData.map((row, index) => (
              <tr key={index}>
                <td>{row.particulars}</td>
                <td>{row['2023-2024']}</td>
                <td>{row['2022-2023']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="financial-note fade-in-up" style={{ animationDelay: '0.4s' }}>
        Total Income for FY 2023-24 was 243.44 lakhs and Total Expenditure was 12.88 lakhs.
      </p>
    </div>
  );
}

export default Financials;