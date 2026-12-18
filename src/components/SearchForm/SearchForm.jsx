import styles from './SearchForm.module.scss';
import SearchIcon from '@/components/Icons/SearchIcon.jsx';
import { useState } from 'react';

function SearchForm() {
  const [value, setValue] = useState('');

  const onSubmit = (event) => {
    event.preventDefault();

    if (value) {
      console.log(`${value}`);
    }
  };

  return (
    <form onSubmit={(event) => onSubmit(event, value)}>
      <label className={styles.label} htmlFor="search">
        Searching for a word in a dictionary
      </label>
      <div className={styles.searchBar}>
        <input
          className={styles.input}
          id="search"
          type="search"
          name="search"
          placeholder="Search for any word…"
          value={value}
          onChange={(event) => setValue(event.target.value.trim())}
        />
        <button className={styles.submit} type="submit">
          <SearchIcon />
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
