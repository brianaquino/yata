// src/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  customization?: string;
  extras?: string[];
  image?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id' | 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => set((state) => {
        // Buscar si ya existe (mismo producto + misma personalización)
        const existing = state.items.find(
          i => i.productId === newItem.productId && i.customization === newItem.customization
        );
        if (existing) {
          return {
            items: state.items.map(i => 
              i.id === existing.id 
                ? { ...i, quantity: i.quantity + (newItem.quantity || 1) } 
                : i
            )
          };
        }
        // Si no existe, agregar nuevo
        return {
          items: [...state.items, { 
            ...newItem, 
            id: `${newItem.productId}-${Date.now()}`, 
            quantity: newItem.quantity || 1 
          }]
        };
      }),

      removeItem: (id) => set((state) => ({ 
        items: state.items.filter(i => i.id !== id) 
      })),

      updateQuantity: (id, quantity) => set((state) => ({
        items: state.items.map(i => 
          i.id === id ? { ...i, quantity: quantity < 1 ? 1 : quantity } : i
        )
      })),

      clearCart: () => set({ items: [] }),
      
      total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      count: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'yata-cart-storage', // Key en AsyncStorage
      storage: {
        getItem: async (name) => {
          const str = await AsyncStorage.getItem(name);
          return str ? JSON.parse(str) : null;
        },
        setItem: (name, value) => AsyncStorage.setItem(name, JSON.stringify(value)),
        removeItem: (name) => AsyncStorage.removeItem(name),
      },
    }
  )
);