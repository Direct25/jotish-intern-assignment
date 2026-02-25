import { useLocation, useNavigate } from 'react-router-dom';

export default function PhotoResult() {
    const location = useLocation();
    const navigate = useNavigate();
    const imageSrc = location.state?.capturedImage;

    // If no image exists, send them back to the list
    if (!imageSrc) {
        navigate('/list');
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50">
            <div className="w-full max-w-2xl p-8 text-center bg-white shadow-xl rounded-2xl">
                <h1 className="mb-2 text-3xl font-bold text-gray-900">Verification Successful</h1>
                <p className="mb-8 text-gray-500">Your photo has been captured and attached to the record.</p>

                <div className="p-2 mx-auto mb-8 border-4 border-gray-100 rounded-xl w-fit shadow-inner">
                    <img
                        src={imageSrc}
                        alt="Captured user"
                        className="rounded-lg shadow-sm max-h-[400px] object-cover"
                    />
                </div>

                <button
                    onClick={() => navigate('/list')}
                    className="px-8 py-3 font-semibold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md cursor-pointer"
                >
                    Return to Directory
                </button>
            </div>
        </div>
    );
}