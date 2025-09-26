import { Link } from 'react-router-dom';
import { ChevronRight, Star, ArrowRight, Check, Truck, Shield, RefreshCw } from 'lucide-react';

const Home = () => {
  // Data produk terbaru
  const newArrivals = [
    {
      id: 1,
      name: 'Nike Air Max 270',
      price: 'Rp 1.299.000',
      originalPrice: 'Rp 1.599.000',
      discount: '19%',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      colors: 3
    },
    {
      id: 2,
      name: 'Adidas Ultraboost 22',
      price: 'Rp 1.799.000',
      originalPrice: 'Rp 2.199.000',
      discount: '18%',
      image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      colors: 5
    },
    {
      id: 3,
      name: 'Puma RS-X3',
      price: 'Rp 999.000',
      originalPrice: 'Rp 1.299.000',
      discount: '23%',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      rating: 4.5,
      colors: 2
    },
    {
      id: 4,
      name: 'New Balance 574',
      price: 'Rp 1.099.000',
      originalPrice: 'Rp 1.299.000',
      discount: '15%',
      image: 'https://images.unsplash.com/photo-1465877783223-4eba513e27c6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      colors: 4
    }
  ];

  // Kategori produk
  const categories = [
    {
      name: 'Nike',
      image: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png',
      count: 100,
      link: '/nike'
    },
    {
      name: 'Adidas',
      image: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png',
      count: 100,
      link: '/adidas'
    },
    {
      name: 'Puma',
      image: 'https://1000logos.net/wp-content/uploads/2017/05/PUMA-logo.jpg',
      count: 100,
      link: '/puma'
    },
    {
      name: 'New Balance',
      image: 'https://logos-world.net/wp-content/uploads/2020/09/New-Balance-Emblem.png',
      count: 100,
      link: '/new-balance'
    }
  ];

  // Brand partners
  const brands = [
    { name: 'Nike', logo: 'https://i.imgur.com/LqQzRYt.png' },
    { name: 'Adidas', logo: 'https://i.imgur.com/3ZQ9X9x.png' },
    { name: 'Puma', logo: 'https://i.imgur.com/5ZQ9X9x.png' },
    { name: 'New Balance', logo: 'https://i.imgur.com/7ZQ9X9x.png' },
    { name: 'Converse', logo: 'https://i.imgur.com/9ZQ9X9x.png' },
    { name: 'Vans', logo: 'https://i.imgur.com/1ZQ9X9x.png' }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-40"
            src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1800&q=80"
            alt="Hero background"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-32 sm:py-40 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Koleksi Sepatu Premium
            </h1>
            <p className="mt-6 text-lg text-slate-200">
              Temukan gaya sempurna dengan koleksi sepatu terbaru dari brand ternama dunia. Kualitas premium dengan harga terjangkau.
            </p>
            <div className="mt-10 flex gap-x-6">
              <Link
                to="/products"
                className="flex items-center gap-x-2 rounded-md bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
              >
                Belanja Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sale"
                className="flex items-center gap-x-2 rounded-md bg-gray-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
              >
                Lihat Promo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Gratis Ongkir',
                icon: Truck,
                description: 'Gratis ongkir seluruh Indonesia untuk pembelian di atas Rp 500.000'
              },
              {
                name: 'Garansi 1 Tahun',
                icon: Shield,
                description: 'Garansi resmi terhadap cacat produksi'
              },
              {
                name: 'Pengembalian Mudah',
                icon: RefreshCw,
                description: 'Kebijakan pengembalian 30 hari tanpa ribet'
              },
              {
                name: 'Produk Original',
                icon: Check,
                description: '100% produk original dengan garansi resmi'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 hover:border-emerald-100"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Brand Populer</h2>
            <Link
              to="/products"
              className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-500"
            >
              Lihat Semua
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {categories.map((category) => (
              <div key={category.name} className="group relative">
                <div className="aspect-h-1 aspect-w-1 overflow-hidden rounded-xl bg-slate-200 group-hover:opacity-75 h-64">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">
                      <Link to={category.link}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {category.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{category.count} produk</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {/* <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Produk Terbaru</h2>
            <Link
              to="/products"
              className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-500"
            >
              Lihat Semua
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {newArrivals.map((product) => (
              <div key={product.id} className="group relative">
                <div className="aspect-h-1 aspect-w-1 overflow-hidden rounded-xl bg-slate-200 group-hover:opacity-75 h-80">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                  />
                  {product.discount && (
                    <div className="absolute top-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      {product.discount} OFF
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between">
                    <h3 className="text-sm font-medium text-slate-900">
                      <Link to={`/product/${product.id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                      </Link>
                    </h3>
                    <div className="flex items-center">
                      <span className="text-xs text-slate-500 mr-1">{product.colors} warna</span>
                    </div>
                  </div>
                  <div className="mt-1 flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400'
                            : 'text-slate-300'
                        }`}
                        fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                      />
                    ))}
                    <span className="ml-1 text-xs text-slate-500">({product.rating})</span>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm font-semibold text-slate-900">{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-xs text-slate-500 line-through">
                        {product.originalPrice}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Promo Banner */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <span className="block">Diskon Akhir Tahun</span>
                <span className="block text-emerald-400">Hingga 50%</span>
              </h2>
              <p className="mt-4 text-lg text-slate-300">
                Promo khusus hanya sampai 31 Desember 2025. Jangan lewatkan!
              </p>
            </div>
            <div className="w-full md:w-auto">
              <Link
                to="/sale"
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-emerald-400 hover:bg-emerald-300 md:py-4 md:text-lg md:px-10 transition-colors"
              >
                Lihat Promo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Partners */}
      {/* <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 mb-12">
            Brand Partner Kami
          </h2>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <div key={brand.name} className="flex justify-center">
                <img
                  className="h-12 object-contain grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
                  src={brand.logo}
                  alt={brand.name}
                />
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Testimonials */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 mb-12">
            Apa Kata Pelanggan Kami
          </h2>
          <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Budi Santoso',
                role: 'Pelari Marathon',
                content:
                  'Sepatu lari yang saya beli sangat nyaman digunakan untuk jarak jauh. Kualitasnya benar-benar premium sesuai harganya.',
                rating: 5,
                date: '12 November 2023'
              },
              {
                name: 'Anita Rahma',
                role: 'Mahasiswa',
                content:
                  'Pengiriman cepat dan packaging sangat aman. Sepatu yang saya pesan persis seperti di gambar, sangat puas dengan pelayanannya!',
                rating: 4,
                date: '5 Desember 2023'
              },
              {
                name: 'Rudi Hermawan',
                role: 'Pegawai Kantoran',
                content:
                  'Sudah beberapa kali belanja di sini dan selalu puas. Produk original dengan harga yang lebih murah dari toko lain.',
                rating: 5,
                date: '28 Oktober 2023'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? 'text-yellow-400' : 'text-slate-300'
                      }`}
                      fill={i < testimonial.rating ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <p className="text-slate-600 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-slate-900">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.role} • {testimonial.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;