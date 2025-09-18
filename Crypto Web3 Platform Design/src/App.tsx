import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { FeaturesPage } from './components/FeaturesPage';
import { PricingPage } from './components/PricingPage';
import { ContactPage } from './components/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'features':
        return <FeaturesPage />;
      case 'pricing':
        return <PricingPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F2A] text-white">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      
      {/* Footer */}
      <footer className="bg-[#0B0F2A]/95 border-t border-[#2D9CDB]/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-crypto-gradient mb-4">CryptoVault</h3>
              <p className="text-[#B0B0B0] mb-4">The future of decentralized finance.</p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-[#2D9CDB]/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#2D9CDB]/40 transition-colors">
                  <span className="text-[#2D9CDB]">X</span>
                </div>
                <div className="w-8 h-8 bg-[#2D9CDB]/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#2D9CDB]/40 transition-colors">
                  <span className="text-[#2D9CDB]">in</span>
                </div>
                <div className="w-8 h-8 bg-[#2D9CDB]/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#2D9CDB]/40 transition-colors">
                  <span className="text-[#2D9CDB]">f</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-[#B0B0B0]">
                <li><button onClick={() => setCurrentPage('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => setCurrentPage('pricing')} className="hover:text-white transition-colors">Pricing</button></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-[#B0B0B0]">
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">About</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-[#B0B0B0]">
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors">Contact</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#2D9CDB]/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-[#B0B0B0] mb-4 md:mb-0">
              © 2024 CryptoVault. All rights reserved.
            </p>
            <div className="flex space-x-6 text-[#B0B0B0]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}