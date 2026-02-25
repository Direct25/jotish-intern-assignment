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
                // Extract the array of arrays from Jotish's specific data structure
                if (result && result.TABLE_DATA && result.TABLE_DATA.data) {
                    setEmployees(result.TABLE_DATA.data);
                } else {
                    toast.error("Invalid data structure received");
                }
            } catch (error) {
                toast.error('Failed to fetch data from server');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Navigate to Details page and pass the specific row's data
    const handleRowClick = (employeeData, index) => {
        navigate(`/details/${index}`, { state: { employee: employeeData } });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                    <div className="text-xl font-semibold text-gray-600">Loading directory...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Header & Bonus Feature Buttons */}
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">Employee Directory</h1>
                    <div className="flex space-x-4">
                        <button
                            onClick={() => navigate('/chart')}
                            className="px-4 py-2 text-sm font-semibold text-blue-600 transition-colors bg-blue-100 rounded-lg hover:bg-blue-200"
                        >
                            📊 View Salary Chart
                        </button>
                        <button
                            onClick={() => navigate('/map')}
                            className="px-4 py-2 text-sm font-semibold text-emerald-600 transition-colors bg-emerald-100 rounded-lg hover:bg-emerald-200"
                        >
                            🗺️ View Map
                        </button>
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden bg-white shadow-xl rounded-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 border-b border-gray-200">
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Name</th>
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Position</th>
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Office</th>
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Ext.</th>
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Start Date</th>
                                    <th className="p-4 text-sm font-semibold tracking-wide text-gray-600">Salary</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {employees.map((emp, index) => (
                                    <tr
                                        key={index}
                                        onClick={() => handleRowClick(emp, index)}
                                        className="transition-colors cursor-pointer hover:bg-blue-50 group"
                                    >
                                        <td className="p-4 font-medium text-gray-900 group-hover:text-blue-700">{emp[0]}</td>
                                        <td className="p-4 text-gray-600">{emp[1]}</td>
                                        <td className="p-4 text-gray-600">
                                            <span className="px-3 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded-full">
                                                {emp[2]}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-600">{emp[3]}</td>
                                        <td className="p-4 text-gray-600">{emp[4]}</td>
                                        <td className="p-4 font-semibold text-emerald-600">{emp[5]}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}