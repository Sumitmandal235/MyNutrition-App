import React, { useState } from 'react';
import Spinner from './Spinner';
import { callGeminiTextApi } from './geminiApi';

function AiQa() {
  const [prompt, setPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('<p class="text-orange-700 text-center">Your answer will appear here...</p>');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    // STRING, not JSX:
    setAiOutput(
      `<div class="flex justify-center items-center prose prose-invert">
         <div class="w-5 h-5 border-2 border-t-green-500 rounded-full animate-spin"></div>
       </div>`
    );

    const systemPrompt =
      "You are a helpful nutrition assistant. Answer the user's question concisely and accurately, based on web search results. Provide the answer in a single, easy-to-read paragraph, followed by bullet points for key takeaways if applicable. Format your response in simple HTML. Use white or light-gray text for readability on a dark background.";

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    try {
      const { text, sources = [] } = await callGeminiTextApi(payload);

      // Build HTML as a STRING
      let html = `<div class="prose prose-sm prose-invert max-w-none text-gray-200">${(text || '')
        .replace(/\n/g, '<br>')}</div>`;

      if (sources.length > 0) {
        html += `<h4 class="font-semibold mt-4 mb-2 text-sm text-gray-300">Sources:</h4>`;
        html += `<ul class="list-disc list-inside text-sm space-y-1">`;
        html += sources
          .map(
            (source) =>
              `<li><a href="${source.uri}" target="_blank" rel="noopener noreferrer" class="text-indigo-400 hover:underline">${source.title || source.uri}</a></li>`
          )
          .join('');
        html += `</ul>`;
      }

      setAiOutput(html);
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      setAiOutput(`<p class="text-red-500 text-center">${error.message}</p>`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-qa">
      <div className="bg-orange-300 p-8 rounded-lg shadow-lg min-h-[600px]">
        <h2 className="text-3xl font-bold mb-6 text-white">Nutri AI</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="ai-prompt" className="block text-sm font-medium text-orange-700 mb-2">
              Have a nutrition question?
            </label>
            <input
              type="text"
              id="ai-prompt"
              name="ai-prompt"
              className="w-full px-3 py-2 bg-amber-800! text-white border border-amber-700! rounded-md shadow-sm focus:outline-none focus:ring-amber-500! "
              placeholder="e.g., What are the benefits of fiber?"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            id="ask-btn"
            className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Spinner className="w-4 h-4 mr-2" /> Asking...
              </>
            ) : (
              'Ask AI'
            )}
          </button>
        </form>

        <div
          id="ai-output"
          className="prose prose-invert prose-sm max-w-none mt-8 pt-6 border-t border-gray-700 min-h-[150px]"
          dangerouslySetInnerHTML={{ __html: aiOutput }}
        />
      </div>
    </section>
  );
}

export default AiQa;
