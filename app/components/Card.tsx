import Image from 'next/image';
import { Card as CardType } from '../../types/card';

interface CardProps {
  card: CardType;
  onClick?: () => void;
}

export default function Card({ card, onClick }: CardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
    >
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