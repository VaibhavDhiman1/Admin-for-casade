import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';
import { assets } from '../assets/assets'; // Assuming you have an upload icon asset

const Materials = ({ token }) => {
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [url, setUrl] = useState(''); // For URL-based content

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("url", url);
        if (file) {
            formData.append("file", file);
        }

        try {
            const response = await axios.post(`${backendUrl}/api/material/add`, formData, {
                headers: { token, 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success) {
                toast.success("Material uploaded successfully!");
                setTitle('');
                setDescription('');
                setUrl('');
                setFile(null);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to upload material.");
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Upload Materials</h1>
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full p-2 border rounded" required></textarea>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Content URL (Optional)</label>
                    <input value={url} onChange={(e) => setUrl(e.target.value)} type="text" placeholder="e.g., a YouTube link" className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload File (Video, PDF, etc.)</label>
                    <label htmlFor="file-upload" className="cursor-pointer">
                        <img className='w-28 border border-dashed p-2' src={file ? URL.createObjectURL(file) : assets.upload_area} alt="Upload area" />
                    </label>
                    <input id="file-upload" onChange={(e) => setFile(e.target.files[0])} type="file" hidden />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Upload Material</button>
            </form>
            {/* You can add a list of uploaded materials here later */}
        </div>
    );
};

export default Materials;