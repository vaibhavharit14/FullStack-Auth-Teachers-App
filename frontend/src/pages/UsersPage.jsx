import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Search, User } from 'lucide-react';
import api from '../api/axios';

const UsersPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState('');

  const columns = [
    { name: 'ID', selector: row => row.id, sortable: true, width: '100px' },
    { name: 'First Name', selector: row => row.first_name, sortable: true },
    { name: 'Last Name', selector: row => row.last_name, sortable: true },
    { name: 'Email', selector: row => row.email, sortable: true, grow: 2 },
    { name: 'Created At', selector: row => new Date(row.created_at).toLocaleDateString(), sortable: true },
  ];

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setData(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredItems = data.filter(
    item => (item.first_name + ' ' + item.last_name + ' ' + item.email).toLowerCase().includes(filterText.toLowerCase())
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
          <h1 className="text-4xl font-bold">Accounts Management</h1>
          <p className="text-muted">Total registered users in the system</p>
        </div>
        <div className="relative w-64">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
           <input 
             type="text" 
             placeholder="Search users..." 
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
        />
      </div>
    </div>
  );
};

export default UsersPage;
