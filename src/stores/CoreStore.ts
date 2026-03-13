import { reaction } from 'mobx';
import { types, Instance } from 'mobx-state-tree'
import { UsersStore } from './UsersStore'
import { ProductsStore } from './ProductsStore'
import { setAuthToken } from '@/dataProvider/dummyJSONProvider/apiClient'

export const CoreStore = types
  .model('CoreStore', {
    status: 'Loading', // 'Loading' | 'Ready'
    usersStore: UsersStore,
    productsStore: ProductsStore,
  })
  .actions((self) => ({
    setStatus(status: string) {
      self.status = status
    },
  }))

export type ICoreStore = Instance<typeof CoreStore>

export function createStore(): ICoreStore {
  const store = CoreStore.create({
    status: 'Loading',
    usersStore: UsersStore.create({
      currentUser: null,
      token: null,
      rememberMe: false,
    }),
    productsStore: ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
      initialized: false,
    }),
  })

  // Синхронизируем токен в api провайдерах со стором
  reaction(
    () => store.usersStore.token,
    (token) => {
      setAuthToken(token);
    }
  );

  return store;
}
