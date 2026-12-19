import Header from '@/components/Header/Header.jsx';
import SearchForm from '@/components/SearchForm/SearchForm.jsx';
import { useDictionary } from '@/hooks/useDictionary.js';

function App() {
  const { search } = useDictionary();

  return (
    <>
      <Header />
      <main>
        <SearchForm onSearch={search} />
      </main>
    </>
  );
}

export default App;
