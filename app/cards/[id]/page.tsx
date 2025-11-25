'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import Image from 'next/image';
import { Card as CardType, ApiResponse } from '../../../types/card';

export default function CardDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [card, setCard] = useState<CardType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          `${process.env.NEXT_PUBLIC_YUGIOH_API_URL}/cardinfo.php?id=${id}`
        );
        setCard(response.data.data[0]);
      } catch (err) {
        setError('Error al cargar la carta');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCard();
  }, [id]);

  if (loading) return <div className="text-center py-8">Cargando carta...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;
  if (!card) return <div className="text-center py-8">Carta no encontrada</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative w-full h-96">
            <Image
              src={card.card_images[0]?.image_url || '/placeholder.png'}
              alt={card.name}
              fill
              className="object-contain rounded"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-4">{card.name}</h1>
            <p className="text-lg text-gray-600 mb-2">{card.humanReadableCardType}</p>
            <p className="text-gray-700 mb-4">{card.desc}</p>
            {card.atk !== undefined && (
              <p className="text-sm"><strong>ATK:</strong> {card.atk}</p>
            )}
            {card.def !== undefined && (
              <p className="text-sm"><strong>DEF:</strong> {card.def}</p>
            )}
            {card.level && (
              <p className="text-sm"><strong>Level:</strong> {card.level}</p>
            )}
            {card.attribute && (
              <p className="text-sm"><strong>Attribute:</strong> {card.attribute}</p>
            )}
            <p className="text-sm"><strong>Race:</strong> {card.race}</p>
            {card.archetype && (
              <p className="text-sm"><strong>Archetype:</strong> {card.archetype}</p>
            )}
          </div>
        </div>
        <button
          onClick={() => window.history.back()}
          className="mt-8 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Volver
        </button>
      </div>
    </div>
  );
}