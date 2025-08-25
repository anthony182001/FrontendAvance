import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CTA from '../../components/CTA';
import FeatureList from '../../components/FeatureList';
import Card from '../../components/Card';

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="flex-1 space-y-16 p-8">
        {/* Sección de llamada a la acción */}
        <CTA />

        {/* Sección de características */}
        <FeatureList />

        {/* Sección de productos o servicios */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card title="Producto 1" description="Descripción breve del producto 1" />
          <Card title="Producto 2" description="Descripción breve del producto 2" />
          <Card title="Producto 3" description="Descripción breve del producto 3" />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
