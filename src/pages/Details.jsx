import { useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import toast from 'react-hot-toast';

export default function Details() {
    const location = useLocation();
    const navigate = useNavigate();
    const webcamRef = useRef(null);

    // Retrieve data from /list
    const employee = location.state?.employee;

    if (!employee) {
        navigate('/list');
        return null;
    }

    // Destructure the array for easy access based on the JSON we saw
    const [name, position, office, ext, startDate, salary] = employee;

    // Camera capture logic
    const capturePhoto = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            toast.success('Photo captured successfully!');
            navigate('/photo-result', { state: { capturedImage: imageSrc } });
        } else {
            toast.error('Failed to capture photo. Check camera permissions.');
        }
    }, [webcamRef, navigate]);

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-5xl mx-auto">
                <button
                    onClick={() => navigate('/list')}
                    className="mb-6 font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                >
                    &larr; Back to Directory
                </button>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                    {/* Left Column: Employee Profile Card */}
                    <div className="p-8 bg-white shadow-xl rounded-2xl h-fit">
                        <h1 className="mb-2 text-3xl font-bold text-gray-900">{name}</h1>
                        <p className="mb-6 text-lg text-blue-600 font-medium">{position}</p>

                        <div className="space-y-4">
                            <div className="flex justify-between pb-3 border-b border-gray-100">
                                <span className="text-gray-500">Office Location</span>
                                <span className="font-medium text-gray-900">{office}</span>
                            </div>
                            <div className="flex justify-between pb-3 border-b border-gray-100">
                                <span className="text-gray-500">Extension</span>
                                <span className="font-medium text-gray-900">{ext}</span>
                            </div>
                            <div className="flex justify-between pb-3 border-b border-gray-100">
                                <span className="text-gray-500">Start Date</span>
                                <span className="font-medium text-gray-900">{startDate}</span>
                            </div>
                            <div className="flex justify-between pt-2">
                                <span className="text-gray-500">Salary</span>
                                <span className="text-xl font-bold text-emerald-600">{salary}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Camera Capture */}
                    <div className="flex flex-col items-center p-8 bg-white shadow-xl rounded-2xl">
                        <h2 className="mb-4 text-xl font-bold text-gray-800">Identity Verification</h2>
                        <p className="mb-6 text-sm text-center text-gray-500">Please position your face in the frame and capture a photo for the employee record.</p>

                        <div className="w-full overflow-hidden bg-gray-900 rounded-lg shadow-inner aspect-video">
                            <Webcam
                                audio={false}
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                className="object-cover w-full h-full"
                            />
                        </div>

                        <button
                            onClick={capturePhoto}
                            className="w-full px-6 py-4 mt-6 font-bold text-white transition-all bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-md hover:shadow-lg focus:ring-4 focus:ring-indigo-300"
                        >
                            📸 Capture Photo
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}