import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTableData } from '../service/api';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import toast from 'react-hot-toast';

// Hardcoded coordinates for the cities in the Jotish API dataset
const CITY_COORDINATES = {
    "Edinburgh": [55.9533, -3.1883],
    "Tokyo": [35.6762, 139.6503],
    "San Francisco": [37.7749, -122.4194],
    "New York": [40.7128, -74.0060],
    "London": [51.5074, -0.1278],
    "Sydney": [-33.8688, 151.2093]
};

const createCustomIcon = (count) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `
      <div class="relative flex items-center justify-center w-10 h-10 group">
        <span class="absolute inline-flex w-full h-full transition-all duration-300 ease-in-out bg-blue-500 rounded-full opacity-40 animate-ping group-hover:bg-indigo-500"></span>
        <span class="relative flex items-center justify-center w-8 h-8 text-sm font-bold text-white transition-all duration-300 ease-in-out bg-blue-600 border-2 border-white rounded-full shadow-xl group-hover:bg-indigo-600 group-hover:scale-110">
          ${count}
        </span>
      </div>
    `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20]
    });
};

export default function MapPage() {
    const [cityData, setCityData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ locations: 0, employees: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchTableData();
                if (result && result.TABLE_DATA && result.TABLE_DATA.data) {

                    let totalEmps = 0;
                    const cityCounts = {};

                    result.TABLE_DATA.data.forEach(emp => {
                        const city = emp[2];
                        totalEmps++;
                        if (cityCounts[city]) {
                            cityCounts[city].count += 1;
                            cityCounts[city].employees.push(emp[0]);
                        } else {
                            cityCounts[city] = { count: 1, employees: [emp[0]] };
                        }
                    });

                    const mapMarkers = Object.keys(cityCounts).map(cityName => ({
                        name: cityName,
                        coords: CITY_COORDINATES[cityName] || [0, 0],
                        stats: cityCounts[cityName]
                    }));

                    setCityData(mapMarkers);
                    setStats({ locations: mapMarkers.length, employees: totalEmps });
                }
            } catch (error) {
                toast.error('Failed to load map data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return (
        <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <button
                            onClick={() => navigate('/list')}
                            className="flex items-center text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 mb-2 cursor-pointer"
                        >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Back to Directory
                        </button>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Global Presence</h1>
                        <p className="mt-1 text-gray-500 font-medium">Interactive distribution of our international workforce.</p>
                    </div>
                </div>

                {/* Map Container */}
                <div className="relative bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">

                    {loading ? (
                        <div className="flex items-center justify-center h-[600px] bg-gray-50">
                            <div className="relative flex justify-center items-center">
                                <div className="absolute animate-ping w-16 h-16 rounded-full bg-blue-400 opacity-20"></div>
                                <div className="w-12 h-12 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-[600px] w-full relative group">

                            {/* 🌟 PREMIUM FEATURE: Glassmorphism Floating Stats Overlay */}
                            <div className="absolute top-6 left-6 z-[400] bg-white/80 backdrop-blur-md border border-white/50 shadow-lg rounded-xl p-4 flex gap-6 pointer-events-none transition-all duration-300 group-hover:bg-white/95">
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Offices</p>
                                    <p className="text-2xl font-black text-blue-600">{stats.locations}</p>
                                </div>
                                <div className="w-px bg-gray-200"></div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Employees</p>
                                    <p className="text-2xl font-black text-indigo-600">{stats.employees}</p>
                                </div>
                            </div>

                            <MapContainer
                                center={[35, 10]}
                                zoom={2.5}
                                className="w-full h-full z-0"
                                zoomControl={false} // Hide default to place our own
                            >
                                {/* 🌟 PREMIUM FEATURE: CartoDB Voyager Map Tiles (Clean, modern, aesthetic) */}
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                                />

                                {/* Move zoom control to bottom right so it doesn't clash with our custom overlay */}
                                <ZoomControl position="bottomright" />

                                {cityData.map((city, index) => (
                                    city.coords[0] !== 0 && (
                                        <Marker
                                            key={index}
                                            position={city.coords}
                                            icon={createCustomIcon(city.stats.count)} // Apply our custom pulsing icon
                                        >
                                            <Popup className="premium-popup">
                                                <div className="p-1 min-w-[120px]">
                                                    <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100">
                                                        <h3 className="font-extrabold text-gray-900 text-lg">{city.name}</h3>
                                                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
                                                            {city.stats.count}
                                                        </span>
                                                    </div>
                                                    <div className="max-h-[100px] overflow-y-auto pr-2 custom-scrollbar">
                                                        <ul className="space-y-1">
                                                            {city.stats.employees.map((emp, i) => (
                                                                <li key={i} className="text-sm text-gray-600 flex items-center before:content-['•'] before:text-blue-500 before:mr-2">
                                                                    {emp}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </Popup>
                                        </Marker>
                                    )
                                ))}
                            </MapContainer>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}