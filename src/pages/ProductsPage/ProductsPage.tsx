import { useState } from 'react'
import {
  notification,
  Space,
  Card,
} from 'antd'
import RefreshIcon from 'assets/refresh.svg?react';
import {
  PlusOutlined,
} from '@ant-design/icons'
import { observer } from 'mobx-react-lite'
import { useStore } from '@/contexts/StoreContext'
import { CommonLayout } from '@/layouts/CommonLayout'
import Button from '@/components/Button'
import { Typography } from '@/components/Typography'
import { AddProductModal } from '@/components/AddProductModal'
import { ProductsTable } from '@/pages/ProductsPage/ProductsTable'
import styles from './ProductsPage.module.css'
import SearchCard from './SearchCard';
import { type ProductSortKeyUnion } from '@/stores/ProductsStore';

export const ProductsPage = observer(() => {
  const store = useStore()
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const handleSort = (column: ProductSortKeyUnion, order: 'asc' | 'desc') => {
    store.productsStore.setSorting(column, order)
    localStorage.setItem('sortBy', column)
    localStorage.setItem('sortOrder', order)
  }

  const handleRefresh = () => {
    store.productsStore.fetchProducts(
      store.productsStore.searchQuery,
      store.productsStore.sortBy || undefined,
      store.productsStore.sortOrder
    )
  }

  const handleAddProduct = () => {
    setIsModalVisible(true)
  }

  const handleModalClose = () => {
    setIsModalVisible(false)
  }

  const handleProductSubmit = async (values: any) => {
    store.productsStore.addProduct({
      thumbnail: values.thumbnail || '',
      title: values.title,
      category: values.category,
      brand: values.brand,
      sku: values.sku,
      rating: values.rating,
      price: values.price,
    })

    notification.success({
      message: 'Товар добавлен!',
      description: 'Товар был успешно добавлен!',
      duration: 2,
    })
  }

  const handlePaginationChange = (page: number) => {
    store.productsStore.setPage(page)
  }

  const allProducts = [...store.productsStore.products, ...store.productsStore.newProducts]

  return (
    <CommonLayout>
      <SearchCard className={"mt-5"}/>

      <Card className={"mt-[30px]"}>
        <div className="flex items-center justify-between mb-8">
          <Typography variant="heading3" component="h3" className={styles.titleNoMargin}>
            Все позиции
          </Typography>
          <Space>
            <Button
              type="default"
              icon={<RefreshIcon />}
              onClick={handleRefresh}
              loading={store.productsStore.isLoading}
            />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddProduct}
            >
              Добавить
            </Button>
          </Space>
        </div>

        <ProductsTable
          products={allProducts}
          loading={store.productsStore.isLoading}
          selectedRowKeys={selectedRowKeys}
          onSelectionChange={setSelectedRowKeys}
          onSort={handleSort}
          onPaginationChange={handlePaginationChange}
          sortBy={store.productsStore.sortBy}
          sortOrder={store.productsStore.sortOrder as 'asc' | 'desc'}
          currentPage={store.productsStore.currentPage}
          pageSize={store.productsStore.pageSize}
          totalProducts={store.productsStore.totalProducts + store.productsStore.newProducts.length}
        />
      </Card>

      {/* Add Product Modal */}
      <AddProductModal
        isVisible={isModalVisible}
        onClose={handleModalClose}
        onSubmit={handleProductSubmit}
      />
    </CommonLayout>
  )
})
