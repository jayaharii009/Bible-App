import RandomVerse from "./components/RandomVerse";
import SpecificVerse from "./components/SpecificVerse";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-gray-200 flex flex-col items-center justify-start py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        📖 NET Bible App
      </h1>
      <RandomVerse />
      <SpecificVerse />
      <footer className="mt-10 text-sm text-gray-600">
        Powered by{" "}
        <a
          href="https://labs.bible.org/api_web_service"
          className="underline"
          target="_blank"
        >
          NET Bible API
        </a>
      </footer>
    </div>
  );
}
