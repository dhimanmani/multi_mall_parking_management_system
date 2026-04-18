import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { Search, Filter, Download, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export const Reports: React.FC = () => {
  const { logs } = useParking();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || log.vehicleType === filterType;
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = filteredLogs.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Activity Logs</h1>
          <p className="text-zinc-500 mt-1">Comprehensive history of vehicle movements</p>
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
          <input 
            type="text"
            placeholder="Search by vehicle number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
          />
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-10 pr-8 text-white text-sm focus:outline-none focus:border-emerald-500 transition-all appearance-none"
            >
              <option>All Types</option>
              <option>Car</option>
              <option>Bike</option>
              <option>Truck</option>
              <option>EV</option>
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
            <select className="bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-10 pr-8 text-white text-sm focus:outline-none focus:border-emerald-500 transition-all appearance-none">
              <option>Today</option>
              <option>Yesterday</option>
              <option>Last 7 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Vehicle</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Entry Time</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Exit Time</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Fee</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {paginatedLogs.length > 0 ? paginatedLogs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-white font-mono font-bold group-hover:text-emerald-500 transition-colors">{log.vehicleNumber}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-zinc-400 text-sm">{log.vehicleType}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-white text-sm font-medium">{log.slotNumber}</span>
                      <span className="text-[10px] text-zinc-600 uppercase font-bold">{log.floorName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-zinc-400 text-xs">{format(new Date(log.entryTime), 'MMM d, HH:mm')}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-zinc-400 text-xs">
                      {log.exitTime ? format(new Date(log.exitTime), 'MMM d, HH:mm') : '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-500 font-bold text-sm">
                      {log.fee ? `₹${log.fee.toFixed(2)}` : '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      log.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-700/30 text-zinc-500'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center text-zinc-600 italic">
                    No activity logs found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <p className="text-xs text-zinc-500">
            Showing <span className="text-white font-bold">{(page - 1) * itemsPerPage + 1}</span> to <span className="text-white font-bold">{Math.min(page * itemsPerPage, filteredLogs.length)}</span> of <span className="text-white font-bold">{filteredLogs.length}</span> results
          </p>
          <div className="flex gap-2">
            <button 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="p-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-white disabled:opacity-30 disabled:hover:text-zinc-400 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage(p => p + 1)}
              className="p-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-white disabled:opacity-30 disabled:hover:text-zinc-400 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
