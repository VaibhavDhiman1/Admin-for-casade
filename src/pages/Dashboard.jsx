import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { backendUrl } from '../App'; // Assuming you have this export
import { toast } from 'react-toastify';

const Dashboard = ({ token }) => {
    // State to hold the numbers from the backend
    const [stats, setStats] = useState({
        users: 0,
        testimonials: 0,
        materials: 0,
        comments: 0 // Added comments to the state
    });
    const [loading, setLoading] = useState(true);

    // This function will fetch the real data
    const fetchStats = async () => {
        try {
            // This is an example API endpoint. Your backend will need to provide this.
            const response = await axios.get(`${backendUrl}/api/admin/stats`, {
                headers: { token }
            });
            if (response.data.success) {
                setStats(response.data.stats); // Update state with real data
            }
        } catch (error) {
            // If the API call fails (which it will for now), we'll just show 0.
            toast.error("Could not fetch dashboard stats.");
            console.error("Dashboard fetch error:", error);
        } finally {
            setLoading(false); // Stop showing the loading message
        }
    };

    // Fetch the data when the component loads
    useEffect(() => {
        fetchStats();
    }, [token]);


    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p className="text-gray-600">Welcome to your admin panel. Here you can manage users, testimonials, and educational materials.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {/* Stat Card for Users */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>
                    {loading ? (
                        <p className="text-3xl font-bold mt-2 animate-pulse">...</p>
                    ) : (
                        <p className="text-3xl font-bold mt-2">{stats.users}</p>
                    )}
                </div>
                {/* Stat Card for Testimonials */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold text-gray-700">Total Testimonials</h2>
                    {loading ? (
                        <p className="text-3xl font-bold mt-2 animate-pulse">...</p>
                    ) : (
                        <p className="text-3xl font-bold mt-2">{stats.testimonials}</p>
                    )}
                </div>
                {/* Stat Card for Comments - ADDED THIS BLOCK */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold text-gray-700">Total Comments</h2>
                    {loading ? (
                        <p className="text-3xl font-bold mt-2 animate-pulse">...</p>
                    ) : (
                        <p className="text-3xl font-bold mt-2">{stats.comments}</p>
                    )}
                </div>
                {/* Stat Card for Materials */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-lg font-semibold text-gray-700">Total Materials</h2>
                    {loading ? (
                        <p className="text-3xl font-bold mt-2 animate-pulse">...</p>
                    ) : (
                        <p className="text-3xl font-bold mt-2">{stats.materials}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;