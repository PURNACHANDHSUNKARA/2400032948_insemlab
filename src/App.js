import React, { useState } from 'react';

const employeeData = [
  { name: 'Alice', department: 'Engineering', salary: 70000 },
  { name: 'Bob', department: 'Marketing', salary: 50000 },
  { name: 'Charlie', department: 'HR', salary: 60000 },
  { name: 'David', department: 'Engineering', salary: 80000 },
];

function SortableTable() {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedData = [...employeeData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];

    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          {['name', 'department', 'salary'].map((col) => (
            <th
              key={col}
              onClick={() => handleSort(col)}
              style={{
                border: '1px solid black',
                padding: '8px',
                cursor: 'pointer',
                backgroundColor: '#f2f2f2',
              }}
            >
              {col.charAt(0).toUpperCase() + col.slice(1)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((emp, index) => (
          <tr
            key={index}
            style={{
              backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9f9f9',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e0e0e0')}
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor =
                index % 2 === 0 ? '#ffffff' : '#f9f9f9')
            }
          >
            <td style={{ border: '1px solid black', padding: '8px' }}>{emp.name}</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>{emp.department}</td>
            <td style={{ border: '1px solid black', padding: '8px' }}>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default SortableTable;