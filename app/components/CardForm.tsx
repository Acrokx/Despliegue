'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const cardSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100, 'Máximo 100 caracteres'),
  desc: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  atk: z.number().min(0).max(5000).optional(),
  def: z.number().min(0).max(5000).optional(),
  level: z.number().min(1).max(12).optional(),
  race: z.string().min(1, 'La raza es requerida'),
  attribute: z.enum(['LIGHT', 'DARK', 'WATER', 'FIRE', 'EARTH', 'WIND', 'DIVINE']).optional(),
  image: z.string().optional(),
});

type CardFormData = z.infer<typeof cardSchema>;

interface CardFormProps {
  onSubmit: (data: CardFormData) => void;
  initialData?: Partial<CardFormData>;
}

export default function CardForm({ onSubmit, initialData }: CardFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image || null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
    defaultValues: initialData,
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        setValue('image', result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nombre</label>
        <input
          {...register('name')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea
          {...register('desc')}
          rows={4}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.desc && <p className="mt-1 text-sm text-red-600">{errors.desc.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">ATK</label>
          <input
            type="number"
            {...register('atk', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.atk && <p className="mt-1 text-sm text-red-600">{errors.atk.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">DEF</label>
          <input
            type="number"
            {...register('def', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.def && <p className="mt-1 text-sm text-red-600">{errors.def.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Level</label>
          <input
            type="number"
            {...register('level', { valueAsNumber: true })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.level && <p className="mt-1 text-sm text-red-600">{errors.level.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Raza</label>
          <input
            {...register('race')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
          {errors.race && <p className="mt-1 text-sm text-red-600">{errors.race.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Atributo</label>
        <select
          {...register('attribute')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="">Seleccionar atributo</option>
          <option value="LIGHT">LIGHT</option>
          <option value="DARK">DARK</option>
          <option value="WATER">WATER</option>
          <option value="FIRE">FIRE</option>
          <option value="EARTH">EARTH</option>
          <option value="WIND">WIND</option>
          <option value="DIVINE">DIVINE</option>
        </select>
        {errors.attribute && <p className="mt-1 text-sm text-red-600">{errors.attribute.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Imagen de la Carta</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
        />
        {imagePreview && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
            <img
              src={imagePreview}
              alt="Vista previa"
              className="max-w-full h-48 object-contain border rounded"
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        {initialData ? 'Actualizar Carta' : 'Agregar Carta'}
      </button>
    </form>
  );
}