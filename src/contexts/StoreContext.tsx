import React, { createContext, useContext } from 'react'
import { ICoreStore } from '../stores/CoreStore'

export const StoreContext = createContext<ICoreStore | null>(null)

export const StoreProvider = ({ store, children }: { store: ICoreStore; children: React.ReactNode }) => (
  <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
)

export const useStore = () => {
  const store = useContext(StoreContext)
  if (!store) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return store
}
