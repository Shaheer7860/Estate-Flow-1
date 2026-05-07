'use client';

import { useState } from 'react';
import EnquiryForm from '@/components/EnquiryForm';
import OfferForm from '@/components/OfferForm';

export default function PropertyCTA({ propertyId, listingType, askingPrice }) {
  const [tab, setTab] = useState('rent');

  if (listingType === 'For_Sale') {
    return (
      <>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Make an Offer</h3>
        <OfferForm propertyId={propertyId} askingPrice={askingPrice} />
      </>
    );
  }

  if (listingType === 'For_Rent') {
    return (
      <>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Schedule a Viewing</h3>
        <EnquiryForm propertyId={propertyId} />
      </>
    );
  }

  return (
    <>
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-4">
        <button
          onClick={() => setTab('rent')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'rent' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Enquire to Rent
        </button>
        <button
          onClick={() => setTab('buy')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'buy' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Make an Offer
        </button>
      </div>
      {tab === 'rent' && <EnquiryForm propertyId={propertyId} />}
      {tab === 'buy'  && <OfferForm  propertyId={propertyId} askingPrice={askingPrice} />}
    </>
  );
}
