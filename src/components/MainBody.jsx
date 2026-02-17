import Pokemon from './Pokemon.jsx';

function MainBody({ searchQuery }) {
  return (
    <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Pokemon searchQuery={searchQuery} />
      </div>
    </main>
  );
}

export default MainBody;