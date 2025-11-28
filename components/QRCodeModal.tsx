import React from 'react';
import { X, QrCode } from 'lucide-react';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose, url }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl transform transition-all scale-100 animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 text-purple-600">
            <QrCode size={32} />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">Share this Profile</h3>
          <p className="text-gray-500 mb-6 text-sm">Scan this code to visit the link in bio instantly.</p>
          
          <div className="bg-white p-2 rounded-xl border-2 border-dashed border-gray-200 mb-6">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`} 
              alt="QR Code" 
              className="w-48 h-48 rounded-lg"
            />
          </div>

          <div className="w-full bg-gray-50 p-3 rounded-lg text-xs text-gray-400 break-all border border-gray-100">
            {url}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;