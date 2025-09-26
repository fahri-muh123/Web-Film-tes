import { Link } from 'react-router-dom';
import { Star, ChevronRight, Filter, Search } from 'lucide-react';

const Products = () => {
  // Data brand terkenal dengan 2 jenis sepatu utama masing-masing
  const popularBrands = [
    {
      id: 1,
      name: 'Nike',
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png',
      productCount: 100,
      officialWebsite: 'https://www.nike.com/id/',
      featuredProducts: [
        {
          id: 101,
          name: 'Nike Air Force 1 High',
          price: 'Rp 3.000.000',
          image: 'https://sneakernews.com/wp-content/uploads/2022/09/nike-air-force-1-high-womens-white-metallic-gold-DD9624-103-2.jpg',
          rating: 4.8
        },
        {
          id: 102,
          name: 'Nike Air Max Tn',
          price: 'Rp 2.500.000',
          image: 'https://www.sneakerstyle.fr/wp-content/uploads/2023/06/nike-air-max-plus-tn-blue-gradient-FQ0204-010-01.jpg',
          rating: 4.7
        }
      ]
    },
    {
      id: 2,
      name: 'Adidas',
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png',
      productCount: 100,
      officialWebsite: 'https://www.adidas.co.id/',
      featuredProducts: [
        {
          id: 201,
          name: 'Adidas Samba',
          price: 'Rp 2.000.000',
          image: 'https://www.80scasualclassics.co.uk/images/adidas-samba-og-trainers-white-red-p11820-72084_image.jpg',
          rating: 4.9
        },
        {
          id: 202,
          name: 'Adidas Gazelle',
          price: 'Rp 2.800.000',
          image: 'http://www.80scasualclassics.co.uk/images/adidas-gazelle-trainers-maroon-white-gum-p7078-53126_image.jpg',
          rating: 4.8
        }
      ]
    },
    {
      id: 3,
      name: 'Puma',
      logo: 'https://1000logos.net/wp-content/uploads/2017/05/PUMA-logo.jpg',
      productCount: 100,
      officialWebsite: 'https://id.puma.com/',
      featuredProducts: [
        {
          id: 301,
          name: 'Speedcat',
          price: 'Rp 1.500.000',
          image: 'https://assets.atmos-tokyo.com/items/L/398846-01-1.jpg',
          rating: 4.5
        },
        {
          id: 302,
          name: 'Puma Mostro',
          price: 'Rp 1.799.000',
          image: 'https://www.impactshoes.com/sites/default/files/styles/zoom_fiche_produit/public/MOSTROLEA-NRBC03.jpg',
          rating: 4.3
        }
      ]
    },
    {
      id: 4,
      name: 'New Balance',
      logo: 'https://logos-world.net/wp-content/uploads/2020/09/New-Balance-Emblem.png',
      productCount: 100,
      officialWebsite: 'https://www.newbalance.co.id/',
      featuredProducts: [
        {
          id: 401,
          name: 'New Balance 530 Unisex Sneakers- White',
          price: 'Rp 1.500.000',
          image: 'https://www.newbalance.co.id/media/catalog/product/cache/e8af46e41ac3b8200634ac4f1bc5de76/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWMR530AD-White.jpg',
          rating: 4.7
        },
        {
          id: 402,
          name: 'New Balance 327 v1 Women`s Sneaker Shoes - Beige',
          price: 'Rp 1.500.000',
          image: 'https://www.newbalance.co.id/media/catalog/product/cache/e8af46e41ac3b8200634ac4f1bc5de76/0/1/01-NEW-BALANCE-FFSSBNEW0-NEWWS327KA-Beige.jpg',
          rating: 4.9
        }
      ]
    },
    {
      id: 5,
      name: 'Converse',
      logo: 'https://1000logos.net/wp-content/uploads/2016/12/Converse-Logo-2007.png',
      productCount: 100,
      officialWebsite: 'https://www.converse.id/',
      featuredProducts: [
        {
          id: 501,
          name: 'Converse Chuck 70',
          price: 'Rp 990.000',
          image: 'https://www.converse.id/media/wysiwyg/trending/W3Apr25_Chuck_70.jpg',
          rating: 4.4
        },
        {
          id: 502,
          name: 'Converse Run Star Trainer',
          price: 'Rp 1.299.000',
          image: 'https://www.converse.id/media/wysiwyg/trending/W3Apr25_Run_Star_Trainer.jpg',
          rating: 4.6
        }
      ]
    },
    {
      id: 6,
      name: 'Vans',
      logo: 'https://logos-world.net/wp-content/uploads/2020/04/Vans-Logo-1966-present.png',
      productCount: 100,
      officialWebsite: 'https://www.vans.co.id/',
      featuredProducts: [
        {
          id: 601,
          name: 'Vans Old Skool',
          price: 'Rp 899.000',
          image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1747942437/VN000D3HY28-ALT1/Old-Skool-Shoe.png',
          rating: 4.3
        },
        {
          id: 602,
          name: 'Vans Knuu Skool',
          price: 'Rp 899.000',
          image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1740726678/VN0009QCNWD-ALT2/Knu-Skool-Shoe.png',
          rating: 4.5
        }
      ]
    }
  ];

  // Fungsi untuk membuka official website
  const openOfficialWebsite = (url, e) => {
    e.preventDefault(); // Mencegah navigasi default Link
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Koleksi Brand Terbaik
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl">
            Temukan sepatu dari brand ternama dunia dengan kualitas premium dan juga harga terjangkau.
          </p>
        </div>
      </div>

      {/* Filter dan Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari brand atau produk..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </button>
        </div>
      </div>

      {/* Daftar Brand */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {popularBrands.map((brand) => (
            <div key={brand.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img src={brand.logo} alt={brand.name} className="h-12 w-auto object-contain" />
                    <h2 className="ml-4 text-xl font-semibold text-gray-900">{brand.name}</h2>
                  </div>
                  <span className="text-sm text-gray-500">{brand.productCount} produk</span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {brand.featuredProducts.map((product) => (
                    <Link 
                      to={`/product/${product.id}`} 
                      key={product.id} 
                      className="group"
                    >
                      <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg bg-gray-100 relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover object-center group-hover:opacity-90 transition-opacity"
                        />
                        <span className="absolute bottom-2 left-2 bg-white/90 text-xs font-medium px-2 py-1 rounded">
                          {product.type}
                        </span>
                      </div>
                      <div className="mt-2">
                        <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</h3>
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                              fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                            />
                          ))}
                          <span className="ml-1 text-xs text-gray-500">({product.rating})</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{product.price}</p>
                      </div>
                    </Link>
                    
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    to={`${brand.officialWebsite}`}
                    className="flex items-center justify-center text-sm font-medium text-emerald-600 hover:text-emerald-500"
                  >
                    Lihat semua produk {brand.officialWebsite}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;