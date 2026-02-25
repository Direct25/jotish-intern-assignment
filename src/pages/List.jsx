import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTableData } from '../service/api';
import toast from 'react-hot-toast';

export default function List() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchTableData();
                if (result && result.TABLE_DATA && result.TABLE_DATA.data) {
                    setEmployees(result.TABLE_DATA.data);
                }
            } catch (error) {
                toast.error('Failed to fetch data from server');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const handleRowClick = (employeeData, index) => {
        navigate(`/details/${index}`, { state: { employee: employeeData } });
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
                <div className="w-12 h-12 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                <p className="mt-4 font-medium text-slate-500 animate-pulse">Syncing directory...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-4 md:p-8 bg-slate-50">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Top Header Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-white border border-slate-100 shadow-sm rounded-2xl">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Team Directory</h1>
                        <p className="text-sm text-slate-500">Manage your global workforce</p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate('/chart')}
                            className="flex items-center px-5 py-2.5 text-sm font-semibold text-indigo-700 transition-all bg-indigo-50 border border-indigo-100 rounded-xl hover:bg-indigo-100 hover:shadow-sm cursor-pointer"
                        >
                            📊 Salary Analytics
                        </button>
                        <button
                            onClick={() => navigate('/map')}
                            className="flex items-center px-5 py-2.5 text-sm font-semibold text-teal-700 transition-all bg-teal-50 border border-teal-100 rounded-xl hover:bg-teal-100 hover:shadow-sm cursor-pointer"
                        >
                            🌍 Global Map
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden bg-white border shadow-xl border-slate-200/60 rounded-2xl shadow-slate-200/50">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-200">
                                    <th className="p-5 text-xs font-bold tracking-wider text-slate-500 uppercase">Employee</th>
                                    <th className="p-5 text-xs font-bold tracking-wider text-slate-500 uppercase">Role</th>
                                    <th className="p-5 text-xs font-bold tracking-wider text-slate-500 uppercase">Location</th>
                                    <th className="p-5 text-xs font-bold tracking-wider text-slate-500 uppercase">Start Date</th>
                                    <th className="p-5 text-xs font-bold tracking-wider text-slate-500 uppercase text-right">Compensation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {employees.map((emp, index) => {
                                    // Generated an avatar based on the employee's name!
                                    const avatarUrl = `https://ui-avatars.com/api/?name=${emp[0].replace(' ', '+')}&background=random&color=fff&rounded=true&bold=true`;

                                    return (
                                        <tr
                                            key={index}
                                            onClick={() => handleRowClick(emp, index)}
                                            className="transition-all duration-200 cursor-pointer hover:bg-indigo-50/50 hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:-translate-y-[1px] group relative z-0 hover:z-10 bg-white"
                                        >
                                            <td className="p-5">
                                                <div className="flex items-center space-x-4">
                                                    <img src={avatarUrl} alt={emp[0]} className="w-10 h-10 rounded-full shadow-sm ring-2 ring-white" />
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{emp[0]}</p>
                                                        <p className="text-xs text-slate-500">ID: {emp[3]}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5">
                                                <p className="text-sm font-medium text-slate-700">{emp[1]}</p>
                                            </td>
                                            <td className="p-5">
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                                                    📍 {emp[2]}
                                                </span>
                                            </td>
                                            <td className="p-5 text-sm font-medium text-slate-500">
                                                {emp[4]}
                                            </td>
                                            <td className="p-5 text-sm font-bold text-right text-emerald-600">
                                                {emp[5]}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}