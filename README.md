# Veterinaria UDG - Tienda Online

Sitio web de e-commerce para una veterinaria con productos y servicios.

## Características

- Catálogo de productos (pulseras, comederos, croquetas)
- Servicios de estética canina (corte de cabello, spa, etc.)
- Carrito de compras funcional
- Filtros por categoría
- Diseño responsive con Tailwind CSS

## Tecnologías

- Next.js 16
- TypeScript
- Tailwind CSS
- React Context API para manejo de estado
- Lucide React para iconos

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del proyecto

```
veterinaria-shop/
├── app/
│   ├── layout.tsx          # Layout principal con CartProvider
│   └── page.tsx             # Página principal
├── components/
│   ├── Header.tsx           # Encabezado con contador de carrito
│   ├── ProductCard.tsx      # Tarjeta de producto
│   └── Cart.tsx             # Carrito de compras
├── context/
│   └── CartContext.tsx      # Context API para el carrito
├── data/
│   └── products.json        # Datos mockup de productos y servicios
└── types/
    └── index.ts             # Definiciones de TypeScript
```

## Funcionalidades del carrito

- Agregar productos al carrito
- Incrementar/decrementar cantidad
- Eliminar productos
- Vaciar carrito completo
- Cálculo automático del total
- Contador de items en el header
