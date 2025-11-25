'use client';

import { useRouter } from 'next/navigation';
import CardForm from '../components/CardForm';

export default function CreateCardPage() {
  const router = useRouter();

  const handleSubmit = (data: any) => {
    // Guardar en localStorage como ejemplo
    const customCards = JSON.parse(localStorage.getItem('customCards') || '[]');
    const newCard = {
      id: Date.now(), // ID temporal
      ...data,
      type: 'Monster',
      humanReadableCardType: 'Monster',
      frameType: 'normal',
      card_images: [{ image_url: data.image || '/placeholder.png' }],
      card_prices: [{}],
    };
    customCards.push(newCard);
    localStorage.setItem('customCards', JSON.stringify(customCards));
    alert('Carta agregada exitosamente');
    router.push('/cards');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Agregar Nueva Carta</h1>
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <CardForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}