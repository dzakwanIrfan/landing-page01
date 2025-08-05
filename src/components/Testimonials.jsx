const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Budi Santoso',
      position: 'Pengusaha',
      image: 'https://randomuser.me/api/portraits/men/41.jpg',
      content: 'Produk ini benar-benar mengubah cara saya menjalankan bisnis. Kualitasnya luar biasa dan layanan pelanggannya sangat responsif. Sangat merekomendasikan!',
      rating: 5,
    },
    {
      id: 2,
      name: 'Siti Rahma',
      position: 'Ibu Rumah Tangga',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      content: 'Saya sudah mencoba banyak produk serupa, tapi ini yang terbaik. Harganya sebanding dengan kualitas yang didapatkan. Puas sekali dengan pembelian saya!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Andi Wijaya',
      position: 'Mahasiswa',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      content: 'Pengiriman cepat dan produknya sesuai dengan deskripsi. Komunikasi dengan penjual juga sangat baik. Akan berbelanja lagi di sini!',
      rating: 4,
    },
  ];

  // Generate star rating
  const renderStars = (count) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg 
          key={i} 
          className={`w-5 h-5 ${i < count ? 'text-yellow-400' : 'text-gray-300'}`} 
          fill="currentColor" 
          viewBox="0 0 20 20" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
        </svg>
      );
    }
    return stars;
  };

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="section-title">Apa Kata Pelanggan Kami</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Kami bangga dengan kepuasan pelanggan kami. Berikut adalah beberapa testimonial dari mereka yang telah menggunakan produk kami.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="card border border-gray-100 hover:border-primary transition-all duration-300"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full object-cover border-4 border-primary-light"
                  />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  </div>
                </div>
                
                <div className="flex mb-3">
                  {renderStars(testimonial.rating)}
                </div>
                
                <p className="text-gray-700 italic flex-grow">"{testimonial.content}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;