import React from 'react';

interface CardProps {
  title?: string;
  description?: string;
}

export default function Card({ title = "Producto", description = "Descripción breve" }: CardProps) {
  return (
    <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
}
