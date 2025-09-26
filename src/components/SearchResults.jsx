import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, X } from 'lucide-react';

const SearchResults = ({ query, onClose }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  // Tutup modal saat route berubah
  useEffect(() => {
    onClose();
  }, [location, onClose]);

  // Simulasi fetch data pencarian
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    setLoading(true);
    
    // Simulasi API call dengan timeout
    const timer = setTimeout(() => {
      // Data dummy hasil pencarian
      const dummyResults = [
        { id: 1, name: 'Nike Air Force 1', type: 'Sepatu Pria', price: 'Rp 2.500.000', category: 'Pria', image: 'https://example.com/shoe1.jpg' },
        { id: 2, name: 'Adidas Samba', type: 'Sepatu Wanita', price: 'Rp 1.800.000', category: 'Wanita', image: 'https://example.com/shoe2.jpg' },
        { id: 3, name: 'Converse Chuck Taylor', type: 'Sepatu Anak', price: 'Rp 900.000', category: 'Anak', image: 'https://example.com/shoe3.jpg' },
        { id: 4, name: 'New Balance 574', type: 'Sepatu Unisex', price: 'Rp 1.500.000', category: 'Pria', image: 'https://example.com/shoe4.jpg' },
      ].filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      );

      setResults(dummyResults);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-start justify-center pt-20 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
            onClick={onClose}
          ></div>
        </div>

        {/* Modal content */}
        <div className="inline-block bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full max-w-md">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Hasil Pencarian</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Search input */}
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari sepatu, merek, atau kategori..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                value={query}
                onChange={(e) => onSearch(e.target.value)}
                autoFocus
              />
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto">
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
                </div>
              ) : results.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {results.map((item) => (
                    <li key={item.id} className="py-3">
                      <Link
                        to={`/product/${item.id}`}
                        className="flex items-center hover:bg-gray-50 p-2 rounded-md"
                        onClick={onClose}
                      >
                        <div className="flex-shrink-0 h-16 w-16 bg-gray-200 rounded-md overflow-hidden">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="ml-4">
                          <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                          <p className="text-xs text-gray-500">{item.type}</p>
                          <p className="text-sm font-semibold text-emerald-600 mt-1">{item.price}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : query ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Tidak ada hasil untuk "{query}"</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Masukkan kata kunci pencarian</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;