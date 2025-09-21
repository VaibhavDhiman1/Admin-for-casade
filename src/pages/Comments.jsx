import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const Comments = ({ token }) => {
    const [comments, setComments] = useState([]);
    const [author, setAuthor] = useState('Admin'); // Default author can be 'Admin' or something else
    const [text, setText] = useState('');

    // --- Function to fetch all comments ---
    const fetchComments = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/comment/list`);
            if (response.data.success) {
                setComments(response.data.comments);
            } else {
                toast.error("Failed to load comments.");
            }
        } catch (error) {
            toast.error("Error fetching comments.");
        }
    };

    // --- Fetch comments when the component loads ---
    useEffect(() => {
        fetchComments();
    }, []);

    // --- Function to handle adding a new comment ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${backendUrl}/api/comment/add`, { author, text }, { headers: { token } });
            if (response.data.success) {
                toast.success("Comment added successfully!");
                setText(''); // Clear the input field
                fetchComments(); // Refresh the list of comments
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to add comment.");
        }
    };

    // --- Function to handle deleting a comment ---
    const handleDelete = async (id) => {
        try {
            const response = await axios.post(`${backendUrl}/api/comment/remove`, { id }, { headers: { token } });
            if (response.data.success) {
                toast.success("Comment removed successfully!");
                fetchComments(); // Refresh the list of comments
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to remove comment.");
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Comments</h1>
            
            {/* Form to Add a New Comment */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-8">
                <h2 className="text-lg font-semibold mb-4">Add New Comment</h2>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comment Text</label>
                    <textarea value={text} onChange={(e) => setText(e.target.value)} rows="4" className="w-full p-2 border rounded-md" required placeholder="Write a new comment..."></textarea>
                </div>
                <input value={author} onChange={(e) => setAuthor(e.target.value)} type="hidden" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Add Comment</button>
            </form>

            {/* List of Existing Comments */}
            <h2 className="text-xl font-bold mb-4">Existing Comments</h2>
            <div className='flex flex-col gap-4'>
                {comments.length > 0 ? comments.map(item => (
                    <div key={item._id} className="bg-white p-4 rounded-lg shadow flex justify-between items-start">
                        <div>
                            <p className="italic">"{item.text}"</p>
                            <p className="font-semibold text-right text-gray-600 text-sm mt-2">- {item.author}</p>
                        </div>
                        <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-700 ml-4 font-bold text-xl">×</button>
                    </div>
                )) : <p>No comments yet.</p>}
            </div>
        </div>
    );
};

export default Comments;