import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const Testimonials = ({ token }) => {
    const [testimonials, setTestimonials] = useState([]);
    const [author, setAuthor] = useState('');
    const [text, setText] = useState('');

    const fetchTestimonials = async () => {
        const response = await axios.get(`${backendUrl}/api/testimonial/list`);
        if (response.data.success) {
            setTestimonials(response.data.testimonials);
        }
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${backendUrl}/api/testimonial/add`, { author, text }, { headers: { token } });
            if (response.data.success) {
                toast.success("Testimonial added!");
                setAuthor('');
                setText('');
                fetchTestimonials(); // Refresh list
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to add testimonial.");
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await axios.post(`${backendUrl}/api/testimonial/remove`, { id }, { headers: { token } });
            if (response.data.success) {
                toast.success("Testimonial removed!");
                fetchTestimonials(); // Refresh list
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Failed to remove testimonial.");
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Manage Testimonials</h1>
            
            {/* Add Testimonial Form */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-8">
                <h2 className="text-lg font-semibold mb-4">Add New Testimonial</h2>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Author Name</label>
                    <input value={author} onChange={(e) => setAuthor(e.target.value)} type="text" className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Testimonial Text</label>
                    <textarea value={text} onChange={(e) => setText(e.target.value)} rows="4" className="w-full p-2 border rounded" required></textarea>
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Testimonial</button>
            </form>

            {/* List of Testimonials */}
            <div>
                {testimonials.map(item => (
                    <div key={item._id} className="bg-white p-4 rounded-lg shadow mb-4 flex justify-between items-start">
                        <div>
                            <p className="italic">"{item.text}"</p>
                            <p className="font-semibold text-right mt-2">- {item.author}</p>
                        </div>
                        <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-700 ml-4 font-bold">X</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;