import React from 'react';
import logoXl from '../assets/logo-xl.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';
import instagram from '../assets/instagram.png';

export default function Footer() {
  return (
    <footer className="bg-[#244D3F] text-white py-12 text-center mt-auto border-t border-emerald-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-8">
          
          <img src={logoXl} alt="KeenKeeper" className="h-10 mx-auto" />
          
          <p className="text-emerald-100/70 text-sm max-w-md mx-auto leading-relaxed text-center">
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>

          <div className="space-y-4 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200/50 text-center">Social Links</p>
            
            <div className="flex justify-center gap-6">
              
              <a href="#" className="w-14 h-14 bg-white rounded-full hover:opacity-90 transition flex items-center justify-center shadow-lg border-4 border-emerald-50">
                <img src={facebook} alt="Facebook" className="w-8 h-8 object-contain" />
              </a>
              
              <a href="#" className="w-14 h-14 bg-white rounded-full hover:opacity-90 transition flex items-center justify-center shadow-lg border-4 border-emerald-50">
                <img src={twitter} alt="Twitter" className="w-8 h-8 object-contain" />
              </a>
              
              <a href="#" className="w-14 h-14 bg-white rounded-full hover:opacity-90 transition flex items-center justify-center shadow-lg border-4 border-emerald-50">
                <img src={instagram} alt="Instagram" className="w-8 h-8 object-contain" />
              </a>
              
            </div>
          </div>

          <div className="w-full pt-10 mt-10 border-t border-emerald-800/60 flex flex-col sm:flex-row justify-between items-center text-xs text-emerald-100/50 gap-6">
            <p className="text-center sm:text-left">© 2026 KeenKeeper. All rights reserved.</p>
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:underline hover:text-emerald-50 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:underline hover:text-emerald-50 transition-colors">Terms of Service</a>
              <a href="#" className="hover:underline hover:text-emerald-50 transition-colors">Cookies</a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}