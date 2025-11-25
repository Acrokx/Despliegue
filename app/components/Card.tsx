import Image from 'next/image';
import { Card as CardType } from '../../types/card';

interface CardProps {
  card: CardType;
  onClick?: () => void;
  onDelete?: () => void;
  showDelete?: boolean;
}

export default function Card({ card, onClick, onDelete, showDelete }: CardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer relative"
      onClick={onClick}
    >
      {showDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.();
          }}
          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors z-10"
          title="Eliminar carta"
        >
          ×
        </button>
      )}
      <div className="relative w-full h-64 mb-4">
        <Image
          src={card.card_images[0]?.image_url || (card as any).image || '/placeholder.png'}
          alt={card.name}
          fill
          className="object-contain rounded"
        />
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{card.name}</h3>
      <p className="text-sm text-gray-600 mb-2">{card.humanReadableCardType}</p>
      {card.atk !== undefined && (
        <p className="text-sm text-gray-700">ATK: {card.atk}</p>
      )}
      {card.def !== undefined && (
        <p className="text-sm text-gray-700">DEF: {card.def}</p>
      )}
      {card.level && (
        <p className="text-sm text-gray-700">Level: {card.level}</p>
      )}
      <p className="text-xs text-gray-500 mt-2 line-clamp-3">{card.desc}</p>
    </div>
  );
}