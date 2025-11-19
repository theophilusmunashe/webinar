"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

interface InvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

export function InvestmentModal({ isOpen, onClose, onPaymentComplete }: InvestmentModalProps) {
  const [seatsLeft, setSeatsLeft] = useState(27);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load seats left from localStorage on mount
  useEffect(() => {
    const savedSeats = localStorage.getItem("seatsLeft");
    if (savedSeats) {
      setSeatsLeft(parseInt(savedSeats, 10));
    }
  }, []);

  const handlePayment = async () => {
    if (seatsLeft <= 0) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Decrease seats and save to localStorage
    const newSeatsLeft = seatsLeft - 1;
    setSeatsLeft(newSeatsLeft);
    localStorage.setItem("seatsLeft", newSeatsLeft.toString());
    
    setIsProcessing(false);
    onPaymentComplete();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl border border-slate-300 dark:border-slate-600">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💎</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2">
            Investment Fee
          </h2>
          <p className="text-black">
            Secure your spot for the transformative 4-part webinar series
          </p>
        </div>

        {/* Price Display */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6 mb-6 border border-orange-300 dark:border-slate-600">
          <div className="text-center">
            <p className="text-sm font-medium text-black mb-1">Total Investment</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl sm:text-5xl font-bold text-black">$20</span>
              <span className="text-black font-medium">USD</span>
            </div>
            <p className="text-sm text-black mt-2">
              For all 4 sessions
            </p>
          </div>
        </div>

        {/* Seats Left Banner */}
        <div className="mb-6">
          <div className={`rounded-lg p-4 text-center ${
            seatsLeft <= 5 
              ? 'bg-red-100 dark:bg-red-900/30 border-2 border-red-300 dark:border-red-700' 
              : 'bg-amber-100 dark:bg-amber-900/30 border-2 border-amber-300 dark:border-amber-700'
          }`}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl">🪑</span>
              <span className="font-bold text-lg text-black">
                Only {seatsLeft} seats left!
              </span>
            </div>
            <div className="w-full bg-slate-300 dark:bg-slate-600 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${
                  seatsLeft <= 5 ? 'bg-red-500' : 'bg-amber-500'
                }`}
                style={{ width: `${(seatsLeft / 27) * 100}%` }}
              />
            </div>
            <p className="text-sm font-medium text-black mt-2">
              {seatsLeft <= 5 ? '⚡ Last chance!' : '🔥 Filling fast!'}
            </p>
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing || seatsLeft <= 0}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-slate-400 disabled:to-slate-500 text-black font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Processing Payment...</span>
            </div>
          ) : seatsLeft <= 0 ? (
            'Sold Out'
          ) : (
            'Pay Now to Secure Your Seat'
          )}
        </button>

        {/* Trust Indicators */}
        <div className="mt-6 pt-6 border-t border-slate-300 dark:border-slate-600">
          <div className="flex items-center justify-center gap-4 text-sm text-black">
            <div className="flex items-center gap-1">
              <span>🔒</span>
              <span className="font-medium">Secure Payment</span>
            </div>
            <div className="flex items-center gap-1">
              <span>✅</span>
              <span className="font-medium">Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-1">
              <span>📧</span>
              <span className="font-medium">Email Receipt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
