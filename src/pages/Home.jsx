import React, { useState } from 'react'

const renderJsonToHtml = (jsonObj, level = 0) => {
    // Handle the Obj or Array
    // Obj: {"name": "John Doe", "address": {"city": "New York"}} 
    // Obj output: <ul><li>name: John Doe<li>...
    // Array: ["apple", "banana"]
    // Array output: <ul><li>Item 0: apple<li><ul>
    if (!jsonObj || typeof jsonObj !== "object") return null;

    const isArray = Array.isArray(jsonObj);

    return (
        <ul className={`list-disc ${level > 0 ? 'ml-6': ''}`}>
            {
                Object.entries(jsonObj).map(([key, value], index) => (

                    <li key={`${key}-${index}`}>
                        {
                            isArray ? `Item ${index}`: key
                        }
                        :
                        {
                            typeof value === "object" && value !== null ? (
                                renderJsonToHtml(value, level + 1)
                            ) : (
                                String(` ${value}`)
                            )
                        }
                        
                    </li>
                ))
            }

        </ul>
    )
};

const Home = () => {
    const [jsonInput, setJsonInput] = useState('');
    const [output, setOutput] = useState(null);
    const [error, setError] = useState('');

    const handleConvert = () => {
        try {
            if (!jsonInput.trim()) {
                setError('Please input a valid JSON string.');
                setOutput(null);

                return;
            }

            const parsedJson = JSON.parse(jsonInput);
            setOutput(renderJsonToHtml(parsedJson));
            console.log(output);
            setError('')

        } catch (error) {
            setError('Invalid JSON format.')
            setOutput(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl">
                <h1 className="text-2xl font-bold text-center mb-6">JSON to Bullet Points Converter</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Input Card */}
                    <div className="bg-white rounded-lg border p-4 shadow">
                        <h2 className="text-xl font-semibold mb-2">JSON Input</h2>
                        <textarea
                        className="w-full h-64 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={jsonInput}
                        onChange={(e) => setJsonInput(e.target.value)}
                        placeholder='Enter JSON string, e.g. {"name": "John", "age": 30, "address": {"city": "New York", "zip": "10001"}}'
                        />
                        {error && <p className="text-red-600 mt-2">{error}</p>}
                    </div>

                    {/* Output Card */}
                    <div className="bg-white rounded-lg border p-4 shadow">
                        <h2 className="text-xl font-semibold mb-2">Bullet Point Output</h2>
                        <div className="min-h-[16rem] p-6 border rounded-md">
                        {output || <p className="text-gray-500">No output yet. Enter JSON and click Generate.</p>}
                        </div>
                    </div>
                    </div>

                    {/* Generate Button */}
                    <div className="mt-6 text-center">
                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer"
                        onClick={handleConvert}
                    >
                        Generate
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home
