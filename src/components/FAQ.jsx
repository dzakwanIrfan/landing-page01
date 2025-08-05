import { useState } from 'react';

const FAQ = () => {
  const faqs = [
    {
      id: 1,
      question: 'Bagaimana cara memesan produk ini?',
      answer: 'Anda dapat memesan produk ini dengan mengklik tombol "Pesan Sekarang" di halaman ini. Anda akan diarahkan ke WhatsApp kami untuk melanjutkan pemesanan. Tim kami akan membantu Anda dengan proses pemesanan selanjutnya.',
    },
    {
      id: 2,
      question: 'Berapa lama waktu pengiriman?',
      answer: 'Waktu pengiriman tergantung pada lokasi Anda. Untuk wilayah Jabodetabek, pengiriman biasanya memakan waktu 1-2 hari kerja. Untuk wilayah lain di Pulau Jawa, 2-3 hari kerja, dan untuk luar Pulau Jawa 3-7 hari kerja.',
    },
    {
      id: 3,
      question: 'Apakah ada garansi untuk produk ini?',
      answer: 'Ya, kami memberikan garansi produk selama 1 tahun sejak tanggal pembelian. Garansi mencakup kerusakan produk dalam pemakaian normal. Silakan hubungi layanan pelanggan kami untuk klaim garansi.',
    },
    {
      id: 4,
      question: 'Metode pembayaran apa saja yang tersedia?',
      answer: 'Kami menerima berbagai metode pembayaran, termasuk transfer bank, e-wallet (GoPay, OVO, Dana, LinkAja), kartu kredit, dan pembayaran melalui mini market (Indomaret dan Alfamart).',
    },
    {
      id: 5,
      question: 'Bagaimana jika produk yang saya terima rusak atau tidak sesuai?',
      answer: 'Jika produk yang Anda terima rusak atau tidak sesuai dengan pesanan, silakan hubungi kami dalam waktu 3 hari setelah penerimaan. Kami akan memproses penggantian atau pengembalian dana sesuai dengan kebijakan kami.',
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Pertanyaan Umum</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Berikut adalah jawaban untuk beberapa pertanyaan yang sering diajukan. Jika Anda memiliki pertanyaan lain, jangan ragu untuk menghubungi kami.
        </p>
        
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id} 
              className="mb-4 border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left font-semibold flex justify-between items-center bg-white hover:bg-gray-50 transition-colors duration-200"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <svg 
                  className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div 
                className={`px-6 py-4 bg-white border-t border-gray-200 transition-all duration-300 ${
                  openIndex === index ? 'block opacity-100' : 'hidden opacity-0'
                }`}
              >
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;