import { useDispatch, useSelector } from "react-redux";
import { fetchQuote } from "./features/quotes/quotesSlice";

function App() {
  const dispatch = useDispatch();
  const { quote, loading, error } = useSelector((state) => state.quotes);

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="max-w-lg w-full bg-white shadow-xl rounded-2xl p-6 text-center">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Random Quote Generator
        </h1>

        {loading && <p className="text-blue-500">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {quote && (
          <div className="mb-4">
            <p className="text-lg italic text-gray-700">"{quote.body}"</p>
            <p className="mt-2 text-sm text-gray-500">— User {quote.userId}</p>
          </div>
        )}

        <button
          onClick={() => dispatch(fetchQuote())}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Get Random Quote
        </button>
      </div>
    </div>
  );
}

export default App;
