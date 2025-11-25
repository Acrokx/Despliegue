'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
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
    if (deck.length >= 60) {
      alert('El deck no puede tener más de 60 cartas');
      return;
    }

    // Contar cuántas copias de esta carta ya hay en el deck
    const cardCount = deck.filter(c => c.id === card.id).length;

    if (cardCount >= 3) {
      alert('No puedes tener más de 3 copias de la misma carta en el deck');
      return;
    }

    const newDeck = [...deck, card];
    setDeck(newDeck);
    localStorage.setItem('deck', JSON.stringify(newDeck));
  };

  const removeFromDeck = (cardId: number) => {
    const cardIndex = deck.findIndex(c => c.id === cardId);
    if (cardIndex !== -1) {
      const newDeck = deck.filter((_, i) => i !== cardIndex);
      setDeck(newDeck);
      localStorage.setItem('deck', JSON.stringify(newDeck));
    }
  };

  const clearDeck = () => {
    if (confirm('¿Estás seguro de que quieres vaciar todo el deck?')) {
      setDeck([]);
      localStorage.setItem('deck', JSON.stringify([]));
    }
  };

  // Función para contar cartas únicas y sus cantidades
  const getDeckSummary = () => {
    const summary: { [key: number]: { card: CardType; count: number } } = {};
    deck.forEach(card => {
      if (summary[card.id]) {
        summary[card.id].count++;
      } else {
        summary[card.id] = { card, count: 1 };
      }
    });
    return Object.values(summary);
  };

  if (loading) return <div className="text-center py-8">Cargando cartas...</div>;

  const deckSummary = getDeckSummary();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Constructor de Deck</h1>

      {/* Estadísticas del Deck */}
      <div className="bg-gray-100 rounded-lg p-4 mb-8 text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-500 text-white rounded p-3">
            <div className="text-2xl font-bold">{deck.length}</div>
            <div className="text-sm">Total Cartas</div>
          </div>
          <div className="bg-green-500 text-white rounded p-3">
            <div className="text-2xl font-bold">{deckSummary.length}</div>
            <div className="text-sm">Cartas Únicas</div>
          </div>
          <div className="bg-purple-500 text-white rounded p-3">
            <div className="text-2xl font-bold">{60 - deck.length}</div>
            <div className="text-sm">Espacios Libres</div>
          </div>
          <div className="bg-red-500 text-white rounded p-3">
            <button
              onClick={clearDeck}
              className="text-sm hover:underline"
              disabled={deck.length === 0}
            >
              Vaciar Deck
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Cartas Disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
            {cards.map((card) => {
              const cardCount = deck.filter(c => c.id === card.id).length;
              const canAdd = cardCount < 3 && deck.length < 60;

              return (
                <div key={card.id} className="relative">
                  <Card card={card} />
                  <div className="absolute bottom-2 right-2 flex gap-1">
                    <button
                      onClick={() => addToDeck(card)}
                      disabled={!canAdd}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        canAdd
                          ? 'bg-green-500 text-white hover:bg-green-600'
                          : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      }`}
                    >
                      + Agregar {cardCount > 0 && `(${cardCount}/3)`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Tu Deck ({deck.length}/60)</h2>
          {deckSummary.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              Tu deck está vacío. Agrega cartas desde la izquierda.
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {deckSummary.map(({ card, count }) => (
                <div key={card.id} className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={card.card_images[0]?.image_url || (card as any).image || '/placeholder.png'}
                      alt={card.name}
                      fill
                      className="object-contain rounded"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{card.name}</h3>
                    <p className="text-xs text-gray-600">{card.humanReadableCardType}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
                      {count}/3
                    </span>
                    <button
                      onClick={() => removeFromDeck(card.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                    >
                      - Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}