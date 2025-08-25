import React from 'react'

const About = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-lg border p-6 shadow">
                <h1 className="text-2xl font-bold text-center mb-6">About JSON Converter</h1>
                <div className="space-y-4">
                
                    <section>
                        <h2 className="text-xl font-semibold mb-2">Project Purpose</h2>
                        <p className="text-gray-700">
                        JSON Converter is a simple tool to transform JSON strings into easy-to-read hierarchical bullet-point lists, making it easier to visualize and understand JSON data structures.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Features</h2>
                        <ul className="list-disc ml-6 text-gray-700">
                        <li>Parse and convert JSON strings into nested bullet points</li>
                        <li>Responsive two-column layout for input and output</li>
                        <li>Error handling for invalid or empty JSON</li>
                        <li>Clean, modern UI with Tailwind CSS</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Tech Stack</h2>
                        <p className="text-gray-700">Built with React, Vite, and Tailwind CSS for a fast and responsive user experience.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Developer</h2>
                        <p className="text-gray-700">Jasper Guerrero</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">Version</h2>
                        <p className="text-gray-700">Version 1.0</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-2">License</h2>
                        <p className="text-gray-700">MIT License</p>
                    </section>

                </div>
            </div>
        </div>
    )
}

export default About
