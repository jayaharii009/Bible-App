import { useState } from "react";

export default function RandomVerse() {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRandomVerse = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://labs.bible.org/api/?passage=random&type=json"
      );
      const data = await response.json();
      setVerse(data[0]);
    } catch (err) {
      console.error("Error fetching verse:", err);
    }
    setLoading(false);
  };

  return (
    <div className="p-4 rounded-2xl shadow-md bg-white text-gray-800 w-full max-w-lg text-center mx-auto mt-6">
      <h2 className="text-2xl font-semibold mb-3 text-blue-700">
        Random Bible Verse
      </h2>
      <button
        onClick={fetchRandomVerse}
        className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        Get Random Verse
      </button>

      {loading && <p className="mt-3 text-gray-500">Loading...</p>}

      {verse && (
        <div className="mt-4">
          <p className="italic text-gray-700">"{verse.text}"</p>
          <p className="font-bold text-gray-900 mt-2">
            {verse.bookname} {verse.chapter}:{verse.verse}
          </p>
        </div>
      )}
    </div>
  );
}
