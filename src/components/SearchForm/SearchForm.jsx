import styles from './SearchForm.module.scss';
import SearchIcon from '@/components/Icons/SearchIcon.jsx';
import { useState } from 'react';

function SearchForm({ onSearch }) {
  const [value, setValue] = useState('');
  const [isEmpty, setIsEmpty] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();

    const word = value.trim();

    if (word) {
      onSearch(word);
    } else {
      setIsEmpty(true);
    }
  };

  return (
    <form className={styles.search} onSubmit={onSubmit} noValidate>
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
