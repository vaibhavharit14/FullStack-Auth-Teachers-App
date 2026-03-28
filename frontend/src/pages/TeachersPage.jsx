import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Search, GraduationCap } from 'lucide-react';
import api from '../api/axios';

const TeachersPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState('');

  const columns = [
    { name: 'ID', selector: row => row.id, sortable: true, width: '70px' },
    { name: 'First Name', selector: row => row.first_name, sortable: true },
    { name: 'Last Name', selector: row => row.last_name, sortable: true },
    { name: 'Email', selector: row => row.email, sortable: true, grow: 2 },
    { name: 'University', selector: row => row.university_name, sortable: true, grow: 2 },
    { name: 'Gender', selector: row => row.gender, sortable: true },
    { name: 'Joined', selector: row => row.year_joined, sortable: true },
  ];

  const fetchData = async () => {
    try {
      const response = await api.get('/teachers');
      setData(response.data);
    } catch (err) {
      console.error('Error fetching teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredItems = data.filter(
    item => (item.first_name + ' ' + item.last_name + ' ' + item.university_name).toLowerCase().includes(filterText.toLowerCase())
  );

  const customStyles = {
    table: { style: { background: 'transparent' } },
    header: { style: { minHeight: '56px' } },
    headRow: {
      style: {
        background: 'rgba(99, 102, 241, 0.1)',
        borderBottomColor: 'var(--glass-border)',
        borderRadius: '12px 12px 0 0',
      },
    },
    rows: {
      style: {
        background: 'transparent',
        color: 'var(--text-main)',
        '&:not(:last-child)': { borderBottomColor: 'var(--glass-border)' },
      },
      highlightOnHoverStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        transitionDuration: '0.15s',
        transitionProperty: 'background-color',
        borderBottomColor: 'var(--glass-border)',
        outline: '1px solid var(--glass-border)',
      },
    },
    pagination: {
      style: {
        background: 'transparent',
        color: 'var(--text-main)',
        borderTopColor: 'var(--glass-border)',
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold">Teachers Directory</h1>
          <p className="text-muted">Managed list of all registered teachers</p>
        </div>
        <div className="relative w-64">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
           <input 
             type="text" 
             placeholder="Search teachers..." 
             className="input-field pl-10"
             value={filterText}
             onChange={e => setFilterText(e.target.value)}
           />
        </div>
      </div>

      <div className="glass-card p-4 overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredItems}
          progressPending={loading}
          pagination
          highlightOnHover
          customStyles={customStyles}
          theme="solarized" // We'll customize it more
        />
      </div>
    </div>
  );
};

export default TeachersPage;
