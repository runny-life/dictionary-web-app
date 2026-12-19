import styles from './SearchForm.module.scss';
import SearchIcon from '@/components/Icons/SearchIcon.jsx';
import { useSearch } from '@/hooks/useSearch.js';

function SearchForm({ onSearch }) {
  const { value, setValue, isEmpty, setIsEmpty, onSubmit } = useSearch();

  return (
    <form
      className={styles.search}
      onSubmit={(event) => {
        onSubmit(event, onSearch);
      }}
      noValidate
    >
      <label className={styles.label} htmlFor="search">
        Searching for a word in a dictionary
      </label>
      <div className={styles.searchBar} data-invalid={isEmpty}>
        <input
          className={styles.input}
          id="search"
          type="search"
          name="search"
          placeholder="Search for any word…"
          value={value}
          aria-invalid={isEmpty}
          aria-describedby={isEmpty ? 'empty-error' : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            setIsEmpty(false);
          }}
        />
        <button className={styles.submit} type="submit" aria-label="Search">
          <SearchIcon />
        </button>
      </div>
      {isEmpty && (
        <p className={styles.error} id="empty-error" role="alert">
          Whoops, can’t be empty…
        </p>
      )}
    </form>
  );
}

export default SearchForm;
