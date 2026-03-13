import { types, Instance, cast } from 'mobx-state-tree'
import { reaction, runInAction } from 'mobx'
import { AsyncTask, runTask } from 'mst-async-task'
import ProductsApi from '@/dataProvider/dummyJSONProvider/products'

export const Product = types.model('Product', {
  id: types.number,
  title: types.string,
  category: types.optional(types.string, ''),
  brand: types.optional(types.string, ''),
  sku: types.optional(types.string, ''),
  rating: types.number,
  price: types.number,
  thumbnail: types.optional(types.string, ''),
})

const ProductSortKey = types.union(
  types.literal('title'),
  types.literal('brand'),
  types.literal('sku'),
  types.literal('rating'),
  types.literal('price'),
)

export type ProductSortKeyUnion = Instance<typeof ProductSortKey>;

export const isProductSortKey = (key: string): key is ProductSortKeyUnion  => {
  return ['title', 'brand', 'sku', 'rating', 'price'].includes(key);
}

export interface ProductInstance extends Instance<typeof Product> {}

interface FetchProductsResponse {
  products: Array<{
    id: number
    title: string
    category?: string
    brand?: string
    sku?: string
    rating: number
    price: number
    thumbnail?: string
  }>
  total: number
}

type SortOrder = 'asc' | 'desc' | null;

export const ProductsStore = types
  .model('ProductsStore', {
    products: types.array(Product),
    totalProducts: 0,
    performFetchTask: types.optional(AsyncTask, {}),
    error: types.maybeNull(types.string),
    currentPage: 1,
    pageSize: 20,
    searchQuery: '',
    sortBy: types.maybeNull(ProductSortKey),
    sortOrder: types.maybeNull(types.union(
      types.literal('asc'),
      types.literal('desc')
    )),
    newProducts: types.array(Product),
    initialized: false,
    requestId: types.optional(types.number, 0),
  })
  .views((self) => ({
    get isLoading() {
      return self.performFetchTask.pending
    },
    get isAborted() {
      return self.performFetchTask.aborted
    }
  }))
  .actions((self) => {
    let searchDebounceTimeout: NodeJS.Timeout | null = null
    let disposer: (() => void) | null = null
    let abortController: AbortController | null = null

    const performFetch = (query?: string, sortBy?: string | null, sortOrder?: SortOrder) =>
      runTask(self.performFetchTask, function* ({ exec }): Generator<
      Promise<FetchProductsResponse>, void, any
    > {
        self.error = null
        self.requestId++;

        // Cancel previous request
        if (abortController) {
          abortController.abort()
        }
        abortController = new AbortController()

        const skip = (self.currentPage - 1) * self.pageSize

        const data: FetchProductsResponse = yield ProductsApi.fetchProducts({
          skip,
          limit: self.pageSize,
          query,
          sortBy,
          sortOrder,
          signal: abortController.signal,
        })

        exec(() => {
          self.products.replace(data.products.map(p => Product.create(p)))
          self.totalProducts = data.total
          console.log('[ProductsStore] Fetched', self.products.length, 'products')
        })
      })

    return {
      performFetch,

      setupReactions() {
        console.log('[ProductsStore] Setting up reactions')
        // Create separate reactions for search and sorting
        // Search has debounce, sorting calls immediately
        disposer = reaction(
          () => ({ 
            query: self.searchQuery, 
            sortBy: self.sortBy, 
            sortOrder: self.sortOrder 
          }),
          (params: { query: string; sortBy: string | null; sortOrder: SortOrder }, prevParams) => {
            console.log('[ProductsStore] Reaction triggered with:', params)

            if (prevParams && (params.sortBy !== prevParams.sortBy
              || params.sortOrder !== prevParams.sortOrder
              || params.query !== prevParams.query)) {
              console.log('[ProductsStore] Sorting or search query changed, fetching')
              runInAction(() => {
                performFetch(params.query, params.sortBy, params.sortOrder)
              })
            }
          }
        )

        // Trigger initial fetch
        console.log('[ProductsStore] Triggering initial fetch with currentState:', {
          query: self.searchQuery,
          sortBy: self.sortBy,
          sortOrder: self.sortOrder
        })
        performFetch(self.searchQuery, self?.sortBy, self.sortOrder)

        // Mark as initialized
        if (!self.initialized) {
          self.initialized = true
        }
        console.log('[ProductsStore] Reactions setup complete')
      },

      teardownReactions() {
        if (disposer) {
          disposer()
        }
        if (searchDebounceTimeout) {
          clearTimeout(searchDebounceTimeout)
        }
        if (abortController) {
          abortController.abort()
        }
      },

      setProducts(products: ProductInstance[]) {
        self.products = cast(products)
      },

      async fetchProducts(query?: string, sortBy?: string, sortOrder?: SortOrder) {
        await performFetch(query, sortBy, sortOrder)
      },

      setPage(page: number) {
        self.currentPage = page
        performFetch(self.searchQuery, self.sortBy, self.sortOrder)
      },

      setSearchQuery(query: string) {
        self.searchQuery = query
        self.currentPage = 1
      },

      setSorting(sortBy: ProductSortKeyUnion, sortOrder: 'asc' | 'desc') {
        self.sortBy = sortBy
        self.sortOrder = sortOrder
        self.currentPage = 1
      },

      abortFetch() {
        self.performFetchTask.abort()
      },

      addProduct(product: Omit<typeof Product.Type, 'id'>) {
        const newProduct = Product.create({
          ...product,
          id: Date.now(),
        })
        self.newProducts.push(newProduct)
      },

      clearNewProducts() {
        self.newProducts.clear()
      },
    }
  })

export type IProductsStore = Instance<typeof ProductsStore>
