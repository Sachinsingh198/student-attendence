"use client";

import React, { useState, useEffect } from 'react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 
import { AgGridReact } from 'ag-grid-react'; // React Data Grid Component

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

function StudentListTable({ studentList }) {
  const [colDefs, setColDef] = useState([
    { field: 'id', filter: true },
    { field: 'name', filter: true },
    { field: 'address', filter: true },
    { field: 'contact', filter: true },
  ]);

  const defaultStudents = [
    { id: 1, name: 'Aarav Mehta', address: '123 MG Road, Delhi', contact: '9876543210' },
    { id: 2, name: 'Isha Verma', address: '456 Park Street, Kolkata', contact: '9123456789' },
    { id: 3, name: 'Rohan Singh', address: '789 Residency Road, Bangalore', contact: '9988776655' },
    { id: 4, name: 'Sneha Kapoor', address: '321 Nehru Street, Mumbai', contact: '9090909090' },
  ];

  const [rowData, setRowData] = useState(defaultStudents);

  useEffect(() => {
    if (studentList && studentList.length > 0) {
      setRowData(studentList);
    }
  }, [studentList]);

  return (
    <div>
      <div style={{ height: 500 }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={colDefs}
        />
      </div>
    </div>
  );
}

export default StudentListTable;
