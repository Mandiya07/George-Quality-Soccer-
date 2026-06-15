import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-gqs-blue mb-4">Contact Us</h1>
          <p className="text-gray-600 text-lg">Get in touch with George Quality Soccer. We'd love to hear from you!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold font-heading text-gqs-blue mb-6">Our Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <MapPin className="text-gqs-blue" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gqs-blue">Location</h4>
                  <p className="text-gray-600">Waterford Kamhlaba College UWCSA<br />Mbabane, Eswatini (Swaziland)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Phone className="text-gqs-blue" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gqs-blue">Phone & WhatsApp</h4>
                  <p className="text-gray-600">+268 7628 0491</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Mail className="text-gqs-blue" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gqs-blue">Email</h4>
                  <p className="text-gray-600">georgequalitysoccer@gmail.com</p>
                </div>
              </div>
            </div>

            <hr className="my-8 border-gray-100" />

            <h3 className="text-lg font-semibold text-gqs-blue mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gqs-gold hover:text-white transition-colors text-gray-600">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gqs-gold hover:text-white transition-colors text-gray-600">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold font-heading text-gqs-blue mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none bg-white">
                  <option>General Inquiry</option>
                  <option>Academy Registration</option>
                  <option>Sponsorship</option>
                  <option>Trial Information</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-gqs-gold focus:border-gqs-gold outline-none resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-gqs-blue text-white font-medium py-3 rounded-sm hover:bg-opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
