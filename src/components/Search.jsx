
import useContacts from "../hooks/useContacts";

export default function Search() {
  const { searchText, setSearchText } = useContacts();

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="جستجوی نام، شماره تماس یا ایمیل..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      {searchText && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearchText("")}
        >
          پاک کردن
        </button>
      )}
    </div>
  );
}
