import { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { useTrips } from "./hooks/useTrips";
import { appendKeyword } from "./utils/text";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import StatusMessage from "./components/StatusMessage";

const SEARCH_DEBOUNCE_MS = 400;

function App() {
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, SEARCH_DEBOUNCE_MS);
  const { trips, isLoading, error } = useTrips(debouncedSearchText);

  function handleTagClick(tag) {
    setSearchText((current) => appendKeyword(current, tag));
  }

  function renderResults() {
    if (error) {
      return (
        <StatusMessage isError>
          ไม่สามารถเชื่อมต่อ Server ได้ กรุณาลองใหม่อีกครั้ง
        </StatusMessage>
      );
    }
    if (isLoading && trips.length === 0) {
      return <StatusMessage>กำลังโหลด...</StatusMessage>;
    }
    if (trips.length === 0) {
      return <StatusMessage>ไม่พบสถานที่ท่องเที่ยวที่ค้นหา</StatusMessage>;
    }
    return <TripList trips={trips} onTagClick={handleTagClick} />;
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 text-gray-700">
      <h1 className="mb-4 text-center text-4xl font-medium text-primary">
        เที่ยวไหนดี
      </h1>

      <div className="mb-10">
        <SearchBar value={searchText} onChange={setSearchText} />
      </div>

      {renderResults()}
    </main>
  );
}

export default App;
