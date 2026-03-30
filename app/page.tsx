'use client';

import { useState } from 'react';

export default function Home() {
  const [projectVision, setProjectVision] = useState('');
  const [referenceArtists, setReferenceArtists] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectVision, referenceArtists }),
      });

      const data = await response.json();
      setOutput(data.output);
    } catch (error) {
      setOutput('Error generating content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-emerald-400">Music Producer Brief</h1>
          <p className="text-gray-400">Generate comprehensive production briefs for your music projects</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div>
            <label className="block text-sm font-medium mb-2 text-emerald-300">Project Vision</label>
            <textarea
              value={projectVision}
              onChange={(e) => setProjectVision(e.target.value)}
              placeholder="Describe the vision, mood, and goals for this project..."
              rows={5}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-emerald-300">Reference Artists</label>
            <textarea
              value={referenceArtists}
              onChange={(e) => setReferenceArtists(e.target.value)}
              placeholder="List artists or bands that inspire this production..."
              rows={3}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? 'Generating...' : 'Generate Production Brief'}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4 text-emerald-300">Production Brief</h2>
            <pre className="whitespace-pre-wrap text-gray-300 font-mono text-sm">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
