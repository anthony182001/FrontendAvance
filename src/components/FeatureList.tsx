import React from 'react';

export default function FeatureList() {
  const features = [
    { title: "Desarrollo Web", description: "Sitios y aplicaciones modernas." },
    { title: "Integración API", description: "Conecta sistemas de manera eficiente." },
    { title: "Soporte TI", description: "Mantenimiento y soporte técnico." },
  ];

  return (
    <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
      {features.map((f, i) => (
        <div key={i} className="p-6 border rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">{f.title}</h3>
          <p>{f.description}</p>
        </div>
      ))}
    </section>
  );
}
