import React from "react";

const Search = ({ searchText, setSearchText, originalData, setResData }) => {
  return (
    <div className={"flex justify-center text-md p-2 m-2"}>
      <input
        className={"p-2 m-2 border-1 rounded-md"}
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search for a restaurant"
      />
      <div className={"flex items-center"}>
        <button
          className={"bg-blue-500 hover:bg-blue-700 text-white p-2 rounded-lg"}
          onClick={() => {
            const filteredRes = originalData.filter((res) =>
              res.name.toLowerCase().includes(searchText.toLowerCase()),
            );
            setSearchText("");
            setResData(filteredRes);
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Search;
