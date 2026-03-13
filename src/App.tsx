import { useEffect, useState } from 'react'
import { ConfigProvider } from 'antd'
import { StoreProvider } from './contexts/StoreContext'
import { createStore, ICoreStore } from './stores/CoreStore'
import { isProductSortKey } from './stores/ProductsStore'
import primaryTheme from './theme/Primary/theme'
import AppRouter from '@/router/Router';
import './App.scss'

function App() {
  const [store, setStore] = useState<ICoreStore | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // TODO - вынести гидратацию в сторы, использовать mst-persist
  useEffect(() => {
    const initializeStore = async () => {
      console.log('[App] Initializing store')
      const coreStore = createStore();

      // Restore token from localStorage
      const savedToken = localStorage.getItem('authToken')
      const rememberMe = localStorage.getItem('rememberMe')
      if (savedToken) {
        coreStore.usersStore.setToken(savedToken)
        if (rememberMe === 'true') {
          coreStore.usersStore.setRememberMe(true)
        }
        console.log('[App] Token restored')
      }

      // Restore sorting preferences from localStorage BEFORE setting up reactions
      const savedSortBy = localStorage.getItem('sortBy')
      const savedSortOrder = localStorage.getItem('sortOrder')
      if (savedSortBy && savedSortOrder) {
        const isValidSortKey = isProductSortKey(savedSortBy);
  
        if (isValidSortKey) {
          console.log('[App] Restoring sort preferences:', { savedSortBy, savedSortOrder })
          coreStore.productsStore.setSorting(savedSortBy, savedSortOrder as 'asc' | 'desc')
        }
      }

      // Setup reactions AFTER restoring state
      console.log('[App] About to setup reactions')
      coreStore.productsStore.setupReactions()

      setStore(coreStore)
      coreStore.setStatus('Ready')
      setIsHydrated(true)
      console.log('[App] Store initialization complete')

      // Cleanup reactions on unmount
      return () => {
        coreStore.productsStore.teardownReactions()
      }
    }

    initializeStore()
  }, [])

  if (!store || !isHydrated) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <ConfigProvider
      theme={primaryTheme}
    >
      <StoreProvider store={store}>
        <AppRouter/>
      </StoreProvider>
    </ConfigProvider>
  )
}

export default App
