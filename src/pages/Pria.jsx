import { Link } from 'react-router-dom';
import { Star, ChevronRight, Filter, Search } from 'lucide-react';

const Pria = () => {
  // Data brand terkenal dengan 2 jenis sepatu utama masing-masing
  const popularBrands = [
  {
    id: 1,
    name: 'Nike',
    logo: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png',
    productCount: 100,
    officialWebsite: 'https://www.nike.com/id/w/mens-shoes-nik1zy7ok',
    featuredProducts: [
      {
        id: 101,
        name: 'Nike Air Force 1 High',
        price: 'Rp 3.000.000',
        image: 'https://sneakernews.com/wp-content/uploads/2022/09/nike-air-force-1-high-womens-white-metallic-gold-DD9624-103-2.jpg',
        rating: 4.8,
        type: 'Pria'
      },
      {
        id: 102,
        name: 'Nike Air Max Tn',
        price: 'Rp 2.500.000',
        image: 'https://www.sneakerstyle.fr/wp-content/uploads/2023/06/nike-air-max-plus-tn-blue-gradient-FQ0204-010-01.jpg',
        rating: 4.7,
        type: 'Pria'
      },
      {
        id: 103,
        name: 'Nike Air Max TL',
        price: 'Rp 2.200.000',
        image: 'https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/a3ea3412-5646-4d99-8927-951489e3239e/AIR+MAX+TL+2.5.png',
        rating: 4.9,
        type: 'Pria'
      },
      {
        id: 104,
        name: 'Nike Gato SE',
        price: 'Rp 2.800.000',
        image: 'https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/485b2a1a-5921-4aa4-91e1-260a65714929/NIKE+GATO+SE.png',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 105,
        name: 'Nike Air Max Plus',
        price: 'Rp 2.500.000',
        image: 'https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/f4a2b207-924e-4356-b0f6-4d1f05c75222/NIKE+AIR+MAX+PLUS.png',
        rating: 4.5,
        type: 'Pria'
      }
    ]
  },
  {
    id: 2,
    name: 'Adidas',
    logo: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png',
    productCount: 100,
    officialWebsite: 'https://www.adidas.co.id/pria.html',
    featuredProducts: [
      {
        id: 201,
        name: 'Adidas Samba OG',
        price: 'Rp 2.200.000',
        image: 'https://www.adidas.co.id/media/catalog/product/cache/a2326ed7dcde4da57fee4197e095ea73/b/7/b75807_sl_ecom.jpg',
        rating: 4.9,
        type: 'Pria'
      },
      {
        id: 202,
        name: 'Adidas Golf Stan Smith BOA Spikeless',
        price: 'Rp 2.500.000',
        image: 'https://www.adidas.co.id/media/catalog/product/cache/da73f7d26ad11f1980ada40c1f6e78fa/j/p/jp5192_2_footwear_photography_side20lateral20view_grey.jpg',
        rating: 4.8,
        type: 'Pria'
      },
      {
        id: 203,
        name: 'Adidas Campus 00S Shoes',
        price: 'Rp 1.700.000',
        image: 'https://www.adidas.co.id/media/catalog/product/cache/da73f7d26ad11f1980ada40c1f6e78fa/j/q/jq8356_2_footwear_photography_side20lateral20view_grey.jpg',
        rating: 4.7,
        type: 'Pria'
      },
      {
        id: 204,
        name: 'Adidas Adizero Pro 4 Shoes',
        price: 'Rp 4.000.000',
        image: 'https://www.adidas.co.id/media/catalog/product/cache/da73f7d26ad11f1980ada40c1f6e78fa/j/r/jr1267_2_footwear_photography_side20lateral20view_grey.jpg',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 205,
        name: 'Adidas Handball ',
        price: 'Rp 1.500.000',
        image: 'https://www.adidas.co.id/media/catalog/product/cache/da73f7d26ad11f1980ada40c1f6e78fa/j/r/jr3845_2_footwear_photography_side20lateral20view_grey.jpg',
        rating: 4.5,
        type: 'Pria'
      }
    ]
  },
  {
    id: 3,
    name: 'Puma',
    logo: 'https://1000logos.net/wp-content/uploads/2017/05/PUMA-logo.jpg',
    productCount: 100,
    officialWebsite: 'https://id.puma.com/en/men',
    featuredProducts: [
      {
        id: 301,
        name: 'Puma Speedcat',
        price: 'Rp 1.500.000',
        image: 'https://assets.atmos-tokyo.com/items/L/398846-01-1.jpg',
        rating: 4.5,
        type: 'Pria'
      },
      {
        id: 302,
        name: 'Puma Mostro',
        price: 'Rp 1.799.000',
        image: 'https://www.impactshoes.com/sites/default/files/styles/zoom_fiche_produit/public/MOSTROLEA-NRBC03.jpg',
        rating: 4.3,
        type: 'Pria'
      },
      {
        id: 303,
        name: 'FAST-R NITRO™ Elite 3 Running Shoes Men',
        price: 'Rp 2.100.000',
        image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/312060/01/sv01/fnd/IDN/fmt/png/FAST-R-NITRO%E2%84%A2-Elite-3-Running-Shoes-Men',
        rating: 4.4,
        type: 'Pria'
      },
      {
        id: 304,
        name: 'Deviate NITRO™ 3 Running Shoes Men',
        price: 'Rp 2.000.000',
        image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/309707/01/sv01/fnd/IDN/fmt/png/Deviate-NITRO%E2%84%A2-3-Running-Shoes-Men',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 305,
        name: 'PUMA x HYROX Deviate NITRO™ 3 Men',
        price: 'Rp 2.000.000',
        image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/311412/01/sv01/fnd/IDN/fmt/png/PUMA-x-HYROX-Deviate-NITRO%E2%84%A2-3-Men',
        rating: 4.2,
        type: 'Pria'
      }
    ]
  },
  {
    id: 4,
    name: 'New Balance',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/New-Balance-Emblem.png',
    productCount: 100,
    officialWebsite: 'https://www.newbalance.co.id/men.html',
    featuredProducts: [
      {
        id: 401,
        name: 'New Balance 530 Men`s Sneakers',
        price: 'Rp 1.500.000',
        image: 'https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWMR530EMA-White.jpg',
        rating: 4.7,
        type: 'Pria'
      },
      {
        id: 402,
        name: 'NEW BALANCE 327 Men`s Sneakers',
        price: 'Rp 1.590.000',
        image: 'https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWMS327CBW-Black.jpg',
        rating: 4.9,
        type: 'Pria'
      },
      {
        id: 403,
        name: 'New Balance 550 Men`s Sneakers',
        price: 'Rp 1.300.000',
        image: 'https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEW0-NEWBB550PB1-White.jpg',
        rating: 4.8,
        type: 'Pria'
      },
      {
        id: 404,
        name: 'New Balance 2002R Men`s Sneakers',
        price: 'Rp 2.000.000',
        image: 'https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEW0-NEWML2002RC-Grey.jpg',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 405,
        name: 'New Balance Rebel v5 Men`s Running Shoes',
        price: 'Rp 2.000.000',
        image: 'https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/8/0888-NEWMFCXLY50CM11H-1.jpg',
        rating: 4.7,
        type: 'Pria'
      }
    ]
  },
  {
    id: 5,
    name: 'Converse',
    logo: 'https://1000logos.net/wp-content/uploads/2016/12/Converse-Logo-2007.png',
    productCount: 100,
    officialWebsite: 'https://www.converse.id/pria/sepatu.html',
    featuredProducts: [
      {
        id: 501,
        name: 'Converse Chuck 70',
        price: 'Rp 990.000',
        image: 'https://www.converse.id/media/wysiwyg/trending/W3Apr25_Chuck_70.jpg',
        rating: 4.4,
        type: 'Pria'
      },
      {
        id: 502,
        name: 'Wave Trainer',
        price: 'Rp 1.599.000',
        image: 'https://www.converse.id/media/catalog/product/cache/ae7cee22ac1ff58c2794c87414f27b45/0/8/0888-CONA12836C00W06H-1.jpg',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 503,
        name: 'Day One Court',
        price: 'Rp 500.000',
        image: 'https://www.converse.id/media/catalog/product/cache/ae7cee22ac1ff58c2794c87414f27b45/0/8/0888-CONA16196C00W09H-1.jpg',
        rating: 4.3,
        type: 'Pria'
      },
      {
        id: 504,
        name: 'Pro Blaze Classic',
        price: 'Rp 1.000.000',
        image: 'https://www.converse.id/media/catalog/product/cache/ae7cee22ac1ff58c2794c87414f27b45/0/8/0888-CONA16596C00509H-1.jpg',
        rating: 4.5,
        type: 'Pria'
      },
      {
        id: 505,
        name: 'One star 95',
        price: 'Rp 1.200.000',
        image: 'https://www.converse.id/media/catalog/product/cache/fd0e379f89890db9af2334e8ce8c85ef/0/8/0888-CONA15097CNAV08H-1.jpg',
        rating: 4.2,
        type: 'Pria'
      }
    ]
  },
  {
    id: 6,
    name: 'Vans',
    logo: 'https://logos-world.net/wp-content/uploads/2020/04/Vans-Logo-1966-present.png',
    productCount: 100,
    officialWebsite: 'https://www.vans.com/en-us/c/shoes-00081?filters={%22attr_gender%22:[%22Men%22]}&sort=bestMatches',
    featuredProducts: [
      {
        id: 601,
        name: 'Vans Old Skool',
        price: 'Rp 899.000',
        image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1747942437/VN000D3HY28-ALT1/Old-Skool-Shoe.png',
        rating: 4.3,
        type: 'Pria'
      },
      {
        id: 602,
        name: 'Vans Knu Skool',
        price: 'Rp 899.000',
        image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1740726678/VN0009QCNWD-ALT2/Knu-Skool-Shoe.png',
        rating: 4.5,
        type: 'Pria'
      },
      {
        id: 603,
        name: 'Vans Super Lowpro',
        price: 'Rp 1.100.000',
        image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1748985828/VN000D83IZQ-ALT1/Super-Lowpro-Shoe.png',
        rating: 4.6,
        type: 'Pria'
      },
      {
        id: 604,
        name: 'Vans UltraRange 2.0',
        price: 'Rp 1.000.000',
        image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1748389200/VN000D61YB2-ALT1/UltraRange-20-Shoe.png',
        rating: 4.4,
        type: 'Pria'
      },
      {
        id: 605,
        name: 'Vans Slip-On',
        price: 'Rp 850.000',
        image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1748031883/VN000EYEBWW-ALT1/Classic-SlipOn-Checkerboard-Shoe.png',
        rating: 4.3,
        type: 'Pria'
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
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-1 lg:grid-cols-1">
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

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5">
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

export default Pria;