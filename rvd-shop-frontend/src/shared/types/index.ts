export interface Category {
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
}


export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  description?: string;
  imageUrl?: string;
  categoryId: number;
  category?: Category; 
}

export interface CartItem extends Product {
  quantity: number;
}

