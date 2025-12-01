export interface Product {
  id: number;
  name: string;
  category: 'accesorio' | 'alimento' | 'servicio';
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
