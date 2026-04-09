import React from 'react';
import { useNavigate } from 'react-router';

const Signin = ({ setUserData }) => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Capture data from the form
        const formData = new FormData(e.currentTarget);
        const emailVal = formData.get('email');

        // Update the global state with the actual entered email
        // We split the email to create a name from it since there is no name field here
        if (setUserData) {
            setUserData({
                fullName: emailVal ? emailVal.split('@')[0] : 'User',
                email: emailVal
            });
        }

        navigate('/account-setting');
    };

    return (
        <div className="flex items-center justify-center rounded-b-full min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-[400px] h-[600px] rounded-2xl bg-[#F9F9F9] shadow-xl p-6 font-sans flex flex-col">

                <div className="mt-4 mb-8">
                    <h1 className="text-3xl font-bold text-[#1D2226] leading-tight">
                        Signin to your <br /> PopX account
                    </h1>
                    <p className="text-gray-500 mt-2 text-lg">
                        Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
                    </p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-[#F9F9F9] px-1 text-[#6C25FF] text-xs font-semibold z-10 ">
                            Email Address
                        </label>
                        <input
                            name="email" // Added name attribute
                            type="email"
                            placeholder="Enter email address"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-transparent outline-none focus:border-[#6C25FF] transition-all "
                        />
                    </div>

                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-[#F9F9F9] px-1 text-[#6C25FF] text-xs font-semibold z-10">
                            Password
                        </label>
                        <input
                            name="password" // Added name attribute
                            type="password"
                            placeholder="Enter password"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-transparent outline-none focus:border-[#6C25FF] transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#CBCBCB] hover:bg-[#b8b8b8] active:scale-95 text-white font-semibold py-3.5 rounded-lg transition-all mt-2"
                    >
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
};

export default Signin;