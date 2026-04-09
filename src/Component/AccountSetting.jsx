import { useLocation } from 'react-router';
import profilePic from '../assets/Profile.png'

const AccountSettings = () => {
    const location = useLocation();

    // Fallback user data if none is passed via state
    const user = location.state || {
        fullName: "Marry Doe",
        email: "Marry@Gmail.Com"
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-[400px] h-[600px] bg-white shadow-xl flex flex-col font-sans overflow-hidden rounded-2xl">

                <div className="px-6 py-5 border-b border-gray-100">
                    <h1 className="text-xl font-medium text-gray-800">Account Settings</h1>
                </div>

                <div className="p-6 bg-[#F7F8F9]">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                            <img src={profilePic} alt="Profile" className="w-20 h-20 rounded-full object-cover" />
                            <div className="absolute bottom-0 right-0 bg-[#6C25FF] p-1.5 rounded-full border-2 border-white">
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                        </div>

                        <div>
                            {/* Displaying Dynamic Name and Email */}
                            <h2 className="text-lg font-bold text-gray-900">{user.fullName}</h2>
                            <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed italic">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                    </p>
                </div>

                <div className="border-t border-dashed border-gray-300 w-full"></div>
                <div className="flex-grow bg-white"></div>
            </div>
        </div>
    );
};

export default AccountSettings;