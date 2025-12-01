'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import { CheckCircle, Package, Truck, Home } from 'lucide-react';
import { Suspense } from 'react';

function ConfirmacionContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order') || '000000';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Mensaje de éxito */}
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-6">
              <CheckCircle className="w-20 h-20 text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              ¡Pago exitoso!
            </h1>

            <p className="text-lg text-gray-600 mb-6">
              Tu pedido ha sido confirmado y está siendo procesado
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-600 mb-2">Número de orden</p>
              <p className="text-3xl font-bold text-blue-600">#{orderNumber}</p>
            </div>

            <div className="text-left mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                ¿Qué sigue?
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 rounded-full p-3">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Preparando tu pedido
                    </h3>
                    <p className="text-sm text-gray-600">
                      Estamos preparando tus productos con mucho cuidado
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 rounded-full p-3">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Envío en camino
                    </h3>
                    <p className="text-sm text-gray-600">
                      Recibirás tu pedido en 3-5 días hábiles
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 rounded-full p-3">
                    <Home className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Entrega a domicilio
                    </h3>
                    <p className="text-sm text-gray-600">
                      Te notificaremos cuando tu pedido esté en camino
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Nota:</span> Hemos enviado un correo de confirmación con los detalles de tu pedido. Si no lo recibes en los próximos minutos, revisa tu carpeta de spam.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/" className="flex-1">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
                  Seguir comprando
                </button>
              </Link>

              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition-colors">
                Ver mi pedido
              </button>
            </div>
          </div>

          {/* Información adicional */}
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Información de contacto
            </h2>

            <div className="space-y-3 text-sm text-gray-600">
              <p>
                Si tienes alguna pregunta sobre tu pedido, no dudes en contactarnos:
              </p>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Email:</span>
                  <a href="mailto:contacto@veterinariaudg.com" className="text-blue-600 hover:underline">
                    contacto@veterinariaudg.com
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-semibold">Teléfono:</span>
                  <a href="tel:333-123-4567" className="text-blue-600 hover:underline">
                    333 123 4567
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-semibold">Horario:</span>
                  <span>Lunes a Viernes 9:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Simulación de pago */}
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <p className="text-sm text-green-800">
              <span className="font-semibold">Demo:</span> Este fue un pago simulado. No se realizó ningún cargo real a tu tarjeta.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando confirmación...</p>
        </div>
      </div>
    }>
      <ConfirmacionContent />
    </Suspense>
  );
}
