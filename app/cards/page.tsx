'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import { Card as CardType, ApiResponse } from '../../types/card';

export default function CardsPage() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCards = async () => {
    try {
      const response = await axios.get<ApiResponse>(
        `${process.env.NEXT_PUBLIC_YUGIOH_API_URL}/cardinfo.php?num=20&offset=0`
      );
      const apiCards = response.data.data;

      // Agregar cartas personalizadas del localStorage
      const customCards = JSON.parse(localStorage.getItem('customCards') || '[]');

      setCards([...apiCards, ...customCards]);
    } catch (err) {
      setError('Error al cargar las cartas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const deleteCustomCard = (cardId: number) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta carta personalizada?')) {
      const customCards = JSON.parse(localStorage.getItem('customCards') || '[]');
      const updatedCards = customCards.filter((card: CardType) => card.id !== cardId);
      localStorage.setItem('customCards', JSON.stringify(updatedCards));
      fetchCards(); // Recargar la lista
    }
  };

  if (loading) return <div className="text-center py-8">Cargando cartas...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Cartas de Yu-Gi-Oh!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cards.map((card) => {
          // Las cartas personalizadas tienen IDs generados por Date.now() (números grandes)
          const isCustomCard = card.id > 1000000000000; // IDs de timestamp son mayores a este número

          return (
            <Card
              key={card.id}
              card={card}
              onClick={() => window.location.href = `/cards/${card.id}`}
              onDelete={() => deleteCustomCard(card.id)}
              showDelete={isCustomCard}
            />
          );
        })}
      </div>
    </div>
  );
}