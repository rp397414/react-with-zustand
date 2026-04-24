
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface Item {
  id: string;
  title: string;
  description: string;
}

interface ItemState {
  items: Item[];
  addItem: (item: Omit<Item, 'id'>) => void;
  updateItem: (id: string, updatedData: Partial<Item>) => void;
  deleteItem: (id: string) => void;
}

export const useItemStore = create<ItemState>()(
  devtools(
    persist(
      (set) => ({
        items: [],

        addItem: (newItem) =>
          set(
            (state) => ({
              items: [...state.items, { ...newItem, id: crypto.randomUUID() }],
            }),
            false,
            'addItem'
          ),
        updateItem: (id, updatedData) =>
          set(
            (state) => ({
              items: state.items.map((item) =>
                item.id === id ? { ...item, ...updatedData } : item
              ),
            }),
            false,
            'updateItem'
          ),


        deleteItem: (id) =>
          set(
            (state) => ({
              items: state.items.filter((item) => item.id !== id),
            }),
            false,
            'deleteItem'
          ),
      }),
      {
        name: 'item-storage',
      }
    ),
    { name: 'ItemStore' } 
  )
);