const Features = () => {
  const features = [
    {
      id: 1,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
        </svg>
      ),
      title: 'Kualitas Terjamin',
      description: 'Semua produk kami telah melalui proses kontrol kualitas yang ketat untuk memastikan kepuasan pelanggan.',
    },
    {
      id: 2,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: 'Pengiriman Cepat',
      description: 'Kami menjamin pengiriman yang cepat dan efisien ke seluruh wilayah Indonesia.',
    },
    {
      id: 3,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
        </svg>
      ),
      title: 'Pembayaran Aman',
      description: 'Berbagai metode pembayaran aman tersedia untuk kemudahan dan keamanan transaksi Anda.',
    },
    {
      id: 4,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
        </svg>
      ),
      title: 'Dukungan 24/7',
      description: 'Tim dukungan pelanggan kami siap membantu Anda setiap saat dengan masalah atau pertanyaan apapun.',
    },
    {
      id: 5,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z"></path>
        </svg>
      ),
      title: 'Garansi Produk',
      description: 'Kami memberikan garansi pada setiap produk untuk memastikan kepuasan jangka panjang pelanggan.',
    },
    {
      id: 6,
      icon: (
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: 'Harga Kompetitif',
      description: 'Kami menawarkan harga terbaik di pasaran tanpa mengorbankan kualitas produk.',
    },
  ];

  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Keunggulan Produk Kami</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Kami selalu berusaha memberikan yang terbaik untuk pelanggan kami. Inilah beberapa keunggulan yang membuat produk kami berbeda.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="card hover:border-primary-light border-2 border-transparent"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-primary-light bg-opacity-20 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;