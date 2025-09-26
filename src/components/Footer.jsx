import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, CreditCard, Truck, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Produk',
      links: [
        { name: 'Sepatu Pria', path: '/men' },
        { name: 'Sepatu Wanita', path: '/women' },
        { name: 'Sepatu Anak', path: '/kids' },
        { name: 'Koleksi Terbaru', path: '/new-arrivals' },
      ],
    },
    {
      title: 'Bantuan',
      links: [
        { name: 'Panduan Ukuran', path: '/size-guide' },
        { name: 'Pengembalian', path: '/returns' },
        { name: 'Hubungi Kami', path: '/contact' },
        { name: 'FAQ', path: '/faq' },
      ],
    },
    {
      title: 'Perusahaan',
      links: [
        { name: 'Tentang Kami', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Karir', path: '/careers' },
        { name: 'Kebijakan Privasi', path: '/privacy' },
      ],
    },
  ];

  const paymentMethods = [
    { icon: <CreditCard className="h-5 w-5" />, name: 'Kartu Kredit' },
    { icon: <CreditCard className="h-5 w-5" />, name: 'Bank Transfer' },
    { icon: <CreditCard className="h-5 w-5" />, name: 'Gopay' },
    { icon: <CreditCard className="h-5 w-5" />, name: 'ShopeePay' },
  ];

  return (
    <footer className="bg-white border-t border-slate-100 mt-20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Social Media */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center text-2xl font-bold tracking-tighter">
              <span className="text-slate-700">SNEAKERS.</span>
              <span className="text-emerald-600">ID</span>
            </Link>
            <p className="text-slate-500 text-sm">
              Temukan sepatu berkualitas dengan gaya terkini untuk aktivitas sehari-hari.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-500 hover:text-emerald-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Kontak & Layanan */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
              Layanan
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Truck className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-700">Gratis Ongkir</p>
                  <p className="text-xs text-slate-500">Min. pembelian Rp500.000</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <ShieldCheck className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-700">Garansi 30 Hari</p>
                  <p className="text-xs text-slate-500">Pengembalian mudah</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-4">
            Metode Pembayaran
          </h3>
          <div className="flex flex-wrap gap-4">
            {paymentMethods.map((method) => (
              <div
                key={method.name}
                className="flex items-center space-x-2 bg-slate-50 px-3 py-2 rounded-lg"
              >
                {method.icon}
                <span className="text-sm text-slate-600">{method.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-slate-50 py-4">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="text-xs text-slate-500 text-center">
            &copy; {new Date().getFullYear()} Sneakers.ID. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;