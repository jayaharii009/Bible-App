import { useState } from "react";

export default function SpecificVerse() {
  const [verseRef, setVerseRef] = useState("John 3:16");
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSpecificVerse = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://labs.bible.org/api/?passage=${encodeURIComponent(
          verseRef
        )}&type=json`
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
      <h2 className="text-2xl font-semibold mb-3 text-green-700">
        Get Specific Verse
      </h2>
      <div className="flex justify-center gap-2">
        <input
          type="text"
          value={verseRef}
          onChange={(e) => setVerseRef(e.target.value)}
          className="border p-2 rounded-lg w-2/3"
          placeholder="e.g. John 3:16"
        />
        <button
          onClick={fetchSpecificVerse}
          className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
        >
          Fetch
        </button>
      </div>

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
