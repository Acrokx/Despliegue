'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import { Card as CardType, ApiResponse } from '../../types/card';

export default function DeckBuilderPage() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [deck, setDeck] = useState<CardType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          `${process.env.NEXT_PUBLIC_YUGIOH_API_URL}/cardinfo.php?num=50&offset=0`
        );
        const apiCards = response.data.data;

        // Agregar cartas personalizadas del localStorage
        const customCards = JSON.parse(localStorage.getItem('customCards') || '[]');

        setCards([...apiCards, ...customCards]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCards();

    // Cargar deck desde localStorage
    const savedDeck = JSON.parse(localStorage.getItem('deck') || '[]');
    setDeck(savedDeck);
  }, []);

  const addToDeck = (card: CardType) => {
    if (deck.length < 60) {
      const newDeck = [...deck, card];
      setDeck(newDeck);
      localStorage.setItem('deck', JSON.stringify(newDeck));
    } else {
      alert('El deck no puede tener más de 60 cartas');
    }
  };

  const removeFromDeck = (index: number) => {
    const newDeck = deck.filter((_, i) => i !== index);
    setDeck(newDeck);
    localStorage.setItem('deck', JSON.stringify(newDeck));
  };

  if (loading) return <div className="text-center py-8">Cargando cartas...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Constructor de Deck</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Cartas Disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
            {cards.map((card) => (
              <div key={card.id} className="relative">
                <Card card={card} />
                <button
                  onClick={() => addToDeck(card)}
                  className="absolute bottom-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm"
                >
                  Agregar
                </button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Tu Deck ({deck.length}/60)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
            {deck.map((card, index) => (
              <div key={`${card.id}-${index}`} className="relative">
                <Card card={card} />
                <button
                  onClick={() => removeFromDeck(index)}
                  className="absolute bottom-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}