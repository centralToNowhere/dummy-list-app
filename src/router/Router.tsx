import { observer } from 'mobx-react-lite'
import { useStore } from '@/contexts/StoreContext'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthPage } from '@/pages/AuthPage'
import { ProductsPage } from '@/pages/ProductsPage/ProductsPage'

const AppRouter = observer(() => {
  const store = useStore()

  const isLoggedIn = !!store.usersStore.token || !!store.usersStore.currentUser

  return (
    <Router>
      <Routes>
        <Route
          path="/auth"
          element={isLoggedIn ? <Navigate to="/products" /> : <AuthPage />}
        />
        <Route
          path="/products"
          element={isLoggedIn ? <ProductsPage /> : <Navigate to="/auth" />}
        />
        <Route path="/" element={<Navigate to="/products" />} />
      </Routes>
    </Router>
  )
})

export default AppRouter;