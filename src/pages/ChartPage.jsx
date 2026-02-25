import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTableData } from '../service/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

export default function ChartPage() {
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchTableData();
                if (result && result.TABLE_DATA && result.TABLE_DATA.data) {
                    // 1.first 10 employees
                    const firstTen = result.TABLE_DATA.data.slice(0, 10);

                    // 2. Formatted the data for Recharts
                    const formattedData = firstTen.map(emp => {
                        // Removed the '$' and ',' from the salary string and converted to a number
                        const rawSalary = emp[5].replace(/[\$,]/g, '');
                        return {
                            name: emp[0], // Employee Name
                            salary: parseInt(rawSalary, 10) // Parsed Salary Number
                        };
                    });

                    setChartData(formattedData);
                }
            } catch (error) {
                toast.error('Failed to load chart data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate('/list')}
                    className="mb-6 font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                >
                    &larr; Back to Directory
                </button>

                <div className="p-8 bg-white shadow-xl rounded-2xl">
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-gray-900">Top 10 Employee Salaries</h1>
                        <p className="mt-2 text-gray-500">A visual representation of compensation across the team.</p>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center h-[400px]">
                            <div className="w-12 h-12 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                        </div>
                    ) : (
                        <div className="h-[500px] w-full mt-8">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 40, bottom: 100 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis
                                        dataKey="name"
                                        angle={-45}
                                        textAnchor="end"
                                        height={100}
                                        interval={0}
                                        tick={{ fill: '#4B5563', fontSize: 12, dy: 10 }}
                                    />
                                    <YAxis
                                        tickFormatter={(value) => `$${value / 1000}k`}
                                        tick={{ fill: '#4B5563' }}
                                    />
                                    <Tooltip
                                        formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']}
                                        cursor={{ fill: '#F3F4F6' }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    />
                                    <Bar dataKey="salary" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}