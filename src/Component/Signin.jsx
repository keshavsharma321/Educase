import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

const Signin = ({ setUserData }) => {
    const navigate = useNavigate();

    // Controlled form state with default values
    const [form, setForm] = useState({
        email: "Marry@Gmail.Com",
        password: "123456"
    });

    // Optional: Auto-set user data when page loads
    useEffect(() => {
        if (setUserData) {
            setUserData({
                fullName: "Marry Doe",
                email: "Marry@Gmail.Com"
            });
        }
    }, [setUserData]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (setUserData) {
            setUserData({
                fullName: "Marry Doe", // fixed as per your requirement
                email: form.email
            });
        }

        navigate('/account-setting');
    };

    return (
        <div className="flex items-center justify-center rounded-b-full min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-[400px] h-[600px] rounded-2xl bg-[#F9F9F9] shadow-xl p-6 font-sans flex flex-col">

                {/* Header */}
                <div className="mt-4 mb-8">
                    <h1 className="text-3xl font-bold text-[#1D2226] leading-tight">
                        Signin to your <br /> PopX account
                    </h1>
                    <p className="text-gray-500 mt-2 text-lg">
                        Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-6" onSubmit={handleSubmit}>

                    {/* Email */}
                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-[#F9F9F9] px-1 text-[#6C25FF] text-xs font-semibold z-10">
                            Email Address
                        </label>
                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-transparent outline-none focus:border-[#6C25FF] transition-all"
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <label className="absolute -top-2.5 left-3 bg-[#F9F9F9] px-1 text-[#6C25FF] text-xs font-semibold z-10">
                            Password
                        </label>
                        <input
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-transparent outline-none focus:border-[#6C25FF] transition-all"
                        />
                    </div>

                    {/* Button */}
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