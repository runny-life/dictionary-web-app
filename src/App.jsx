import Header from '@/components/Header/Header.jsx';
import SearchForm from '@/components/SearchForm/SearchForm.jsx';

function App() {
  const handleSearch = (word) => {
    console.log(word);
  };

  return (
    <>
      <Header />
      <main>
        <SearchForm onSearch={handleSearch} />
      </main>
    </>
  );
}

export default App;
