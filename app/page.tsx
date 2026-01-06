'use client';
import React, { useState } from 'react';
import { Search, ArrowLeft, ArrowBigDown, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Type Definitions
interface Currency {
  id: number;
  symbol: string;
  name: string;
  network: string;
  color: string;
}

interface CountryCode {
  code: string;
  flag: string;
  country: string;
}



// Mock currency data
const currencies: Currency[] = [
  { id: 1, symbol: 'USDT', name: 'Tether', network: 'TRC20', color: 'bg-green-500' },
  { id: 2, symbol: 'USDT', name: 'Tether', network: 'ERC20', color: 'bg-green-500' },
  { id: 3, symbol: 'BNB', name: 'Binance Coin', network: 'BEP20', color: 'bg-yellow-500' },
  { id: 4, symbol: 'ETH', name: 'Ethereum', network: 'ERC20', color: 'bg-blue-500' },
  { id: 5, symbol: 'USDC', name: 'USD Coin', network: 'ERC20', color: 'bg-blue-400' },
  { id: 6, symbol: 'BTC', name: 'Bitcoin', network: 'BTC', color: 'bg-orange-500' },
];

const countryCodes: CountryCode[] = [
  { code: '+234', flag: '🇳🇬', country: 'Nigeria' },
  { code: '+1', flag: '🇺🇸', country: 'USA' },
  { code: '+44', flag: '🇬🇧', country: 'UK' },
  { code: '+91', flag: '🇮🇳', country: 'India' },
];

// Currency Selection Screen Component
interface CurrencySelectionProps {
  onNext: (currency: Currency) => void;
}

const CurrencySelection: React.FC<CurrencySelectionProps> = ({ onNext }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);
  const router = useRouter()

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      currency.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCurrencySelect = (currency: Currency) => {
    setSelectedCurrency(currency);
    setTimeout(() => onNext(currency), 300);
  };

  const handleNext = () => {
    router.push('/recipient');
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-16">
        {/* Header Tabs */}
        <div className="flex items-center justify-between gap-2 mb-6 overflow-x-auto bg-gray-100 rounded-full w-fit">
          <button className="py-2 px-4 bg-[#013941] text-white rounded-full text-sm font-medium whitespace-nowrap">
            Crypto to cash
          </button>
          <button className=" py-2 text-sm whitespace-nowrap text-[#828282] bg-gray-100">
            Cash to crypto
          </button>
          <button className=" py-2 px-4 text-sm whitespace-nowrap text-[#828282] bg-gray-100">
            Crypto to fiat loan
          </button>
        </div>

        {/* Amount Display - You Send */}
        <div className="mb-6 border border-[#E0E0E0] rounded-[30px] py-4 px-6">
          <div className="text-sm text-[#828282] mb-1">You pay</div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">1.00</div>
            <div className="flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-[#F7F7F7] px-2 py-2 gap-x-2">
              <span><img src="/image 6.png" alt="nigeria" /></span>
              <span className="font-medium text-sm text-[#013941]"> ETH</span>
              <button className="text-[#013941] hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Amount Display - You Receive */}
        <div className="mb-6 border border-[#E0E0E0] rounded-[30px] py-4 px-6">
          <div className="text-sm text-[#828282] mb-1">You receive</div>
          <div className="flex items-center justify-between gap-1">
            <div className="text-2xl font-bold">1.00</div>
            <div className="flex items-center rounded-full border border-[#E0E0E0] bg-[#F7F7F7] px-2 py-2 gap-x-2">
              
              <img src="/image.png" alt="nigeria" />
              <span className="font-medium text-sm text-[#013941]">NGN</span>
             <button className="text-[#013941] hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
             
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {/* <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 transition-all"
          />
        </div> */}

        {/* Currency Selection Label */}
        <div>
 <label className="text-sm text-[#013941] font-medium mb-4">Pay from</label>

        <div className=' flex items-center justify-between border border-[#E0E0E0] rounded-[30px] py-4 px-6 mt-2 mb-6'>
          <p className='text-[16px] font-normal text-[#013941]'>Select from options</p>
          <button className="text-[#013941] hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
        </div>
        </div>
       

          <div>
 <label className="text-sm text-[#013941] font-medium mb-4">Pay to</label>

        <div className='flex items-center justify-between border border-[#E0E0E0] rounded-[30px] py-4 px-6 mt-2 mb-6'>
          <p className=' text-[16px] font-normal text-[#013941]'>Select from options</p>
         
           <button className="text-[#013941] hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
        </div>
        </div>
       
        

        {/* Currency List */}
        {/* <div className="space-y-2 mb-4 max-h-80 overflow-y-auto">
          {filteredCurrencies.map((currency) => (
            <button
              key={currency.id}
              onClick={() => handleCurrencySelect(currency)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                selectedCurrency?.id === currency.id 
                  ? 'bg-teal-50 border-2 border-teal-600 shadow-sm' 
                  : 'border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 ${currency.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                {currency.symbol[0]}
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold text-gray-900">
                  {currency.symbol} - <span className="text-gray-600">{currency.network}</span>
                </div>
                <div className="text-sm text-gray-500">{currency.name}</div>
              </div>
            </button>
          ))}
        </div> */}

        {/* Wallet Connection Options
        <div className="space-y-2 mb-4">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all">
            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold text-gray-900">Metamask</div>
            </div>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              W
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold text-gray-900">WalletConnect</div>
            </div>
          </button>
        </div>

        */}
        <button
          onClick={handleNext}
          className="cursor-pointer w-full h-15 bg-[#013941] px-4 py-2 text-white rounded-[30px] font-semibold hover:bg-teal-800 transition-colors shadow-lg shadow-teal-700/20 hover:shadow-xl"
        >
        Convert Now
        </button>
      </div>
    </div>
  );
};

export default CurrencySelection;