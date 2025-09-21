import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false); // To switch between forms

    // Step 1: Send email to get OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${backendUrl}/api/admin/send-otp`, { email });
            if (response.data.success) {
                toast.success(response.data.message);
                setOtpSent(true);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to send OTP. Please try again.");
        }
    };

    // Step 2: Send email and OTP to verify and get token
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${backendUrl}/api/admin/verify-otp`, { email, otp });
            if (response.data.success) {
                setToken(response.data.token);
                toast.success("Login Successful!");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Invalid OTP or an error occurred.");
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center w-full bg-gray-100'>
            <div className='bg-white shadow-lg rounded-lg px-8 py-10 max-w-md w-full'>
                <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>Admin Login</h1>
                
                {!otpSent ? (
                    // Email Form
                    <form onSubmit={handleSendOtp}>
                        <div className='mb-4'>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>Email Address</label>
                            <input onChange={(e) => setEmail(e.target.value)} value={email} className='rounded-md w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500' type="email" placeholder='your-admin@email.com' required />
                        </div>
                        <button className='mt-4 w-full py-2 px-4 rounded-md text-white bg-blue-600 hover:bg-blue-700 transition' type="submit">Send OTP</button>
                    </form>
                ) : (
                    // OTP Form
                    <form onSubmit={handleVerifyOtp}>
                        <p className='text-center text-sm text-gray-600 mb-4'>An OTP has been sent to <strong>{email}</strong></p>
                        <div className='mb-4'>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>Enter OTP</label>
                            <input onChange={(e) => setOtp(e.target.value)} value={otp} className='rounded-md w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500' type="text" placeholder='123456' required />
                        </div>
                        <button className='mt-4 w-full py-2 px-4 rounded-md text-white bg-green-600 hover:bg-green-700 transition' type="submit">Verify & Login</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Login;