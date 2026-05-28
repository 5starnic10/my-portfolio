const SearchEmpty = ({ query, label = 'items' }) => (
  <p className="explorer-search-empty">
    No {label} match &ldquo;{query.trim()}&rdquo;
  </p>
);

export default SearchEmpty;
