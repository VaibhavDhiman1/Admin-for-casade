import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const Users = ({ token }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/user/list`, { headers: { token } });
            if (response.data.success) {
                setUsers(response.data.users);
            } else {
                toast.error("Failed to fetch users.");
            }
        } catch (error) {
            toast.error("An error occurred while fetching users.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [token]);

    if (loading) return <p>Loading users...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Registered Users</h1>
            
            {/* --- Desktop Table --- */}
            <div className="hidden md:block overflow-x-auto bg-white rounded-lg shadow">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Joined</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map(user => (
                            <tr key={user._id}>
                                <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{new Date(user.date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* --- Mobile Card List --- */}
            <div className="md:hidden grid grid-cols-1 gap-4">
                {users.map(user => (
                    <div key={user._id} className="bg-white p-4 rounded-lg shadow">
                        <div className="flex justify-between items-center">
                            <p className="font-bold text-lg">{user.name}</p>
                            <p className="text-sm text-gray-500">{new Date(user.date).toLocaleDateString()}</p>
                        </div>
                        <p className="text-gray-600 mt-2">{user.email}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Users;