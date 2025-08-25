import React, { useState } from 'react'
import { assets } from '../assets/assets';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});        
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setError('Please fill out all fields.');
            setSuccess('');
            return;
        }

        // Placeholder for form submission here
        setSuccess('Your message hase been sent!');
        setError('');
        setFormData({
            name: '',
            email: '',
            message: ''
        });

    };

    return (
        <div className="min-h-[110vh] bg-gray-100 flex items-center justify-center p-4 pt-6">
            <div className="w-full max-w-2xl bg-white rounded-lg border p-6 shadow">
                <h1 className="text-2xl font-bold text-center mb-6">Contact Us</h1>
                <div className="space-y-4">

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Get in Touch</h2>
                        <p className="text-gray-700">
                        We’d love to hear from you! Reach out with questions, feedback, or suggestions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Email</h2>
                        <p className="text-gray-700">
                        <a href="mailto:support@jsonconverter.com" className="text-blue-600 hover:underline">
                            support@jsonconverter.com
                        </a>
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Contact Form</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-gray-700 mb-1">Name</label>
                                <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-gray-700 mb-1">Email</label>
                                <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Your Email"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-gray-700 mb-1">Message</label>
                                <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full h-32 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Your Message"
                                />
                            </div>
                            {error && <p className="text-red-600">{error}</p>}
                            {success && <p className="text-green-600">{success}</p>}
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                            >
                                Send Message
                            </button>
                        </form>
                    </section>
                    
                    <section>
                        <h2 className="text-xl font-semibold mb-2">Social Media</h2>
                        <p className="text-gray-700">
                            Follow us or contribute:
                            <div className='flex items-start space-x-2'>
                                <a href="https://github.com/guerrerojasper/react-json-converter">
                                    <img src={assets.github} alt="github" className='w-9 h-9'/>
                                </a>
                                <a href="#">
                                    <img src={assets.gmail} alt="gmail" className='w-9 h-9' />
                                </a>
                            </div>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Contact
