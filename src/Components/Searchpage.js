import React from 'react';
import { useLocation } from 'react-router-dom';

const Search = () => {
  const query = new URLSearchParams(useLocation().search).get("q");

  return (
    <div>
      <h2>Search Result for: {query || "Nothing"}</h2>
    </div>
  );
};

export default Search;