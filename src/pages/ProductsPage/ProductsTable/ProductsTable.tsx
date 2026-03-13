import Table from '@/components/Table'
import { ColumnType } from 'antd/es/table'
import { observer } from 'mobx-react-lite'
import { Typography } from '@/components/Typography'
import Button from '@/components/Button'
import { type ProductInstance, type ProductSortKeyUnion } from '@/stores/ProductsStore'
import DotsIcon from 'assets/dots.svg?react'
import PlusIcon from 'assets/plus2.svg?react'
import styles from './ProductsTable.module.css'
import PaginationCustom from '@/components/Pagination/Pagination'

interface ProductsTableProps {
  products: ProductInstance[]
  loading: boolean
  selectedRowKeys: React.Key[]
  onSelectionChange: (keys: React.Key[]) => void
  onSort: (column: ProductSortKeyUnion, order: 'asc' | 'desc') => void
  onPaginationChange: (page: number) => void
  sortBy: keyof ProductInstance | null
  sortOrder: 'asc' | 'desc'
  currentPage: number
  pageSize: number
  totalProducts: number
}

export const ProductsTable = observer(({
  products,
  loading,
  selectedRowKeys,
  onSelectionChange,
  onSort,
  onPaginationChange,
  sortBy,
  sortOrder,
  currentPage,
  pageSize,
  totalProducts,
}: ProductsTableProps) => {
  const handleHeaderClick = (column: ProductSortKeyUnion) => {
    const order = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc'
    onSort(column, order)
  }

  const columns: ColumnType<ProductInstance>[] = [
    {
      title: 'Наименование',
      dataIndex: 'title',
      key: 'title',
      sorter: true,
      width: 493,
      render: (text: string, record: ProductInstance) => (
        <div className={styles['product-title-container']}>
          {record.thumbnail ? (
            <img
              src={record.thumbnail}
              alt={text}
              className={styles['product-thumbnail']}
            />
          ) : (
            <div className={styles['product-thumbnail-placeholder']} />
          )}
          <div>
            <Typography variant="heading5" component="div">
              {text}
            </Typography>
            <Typography variant="subtitle2" component="div">
              {record.category}
            </Typography>
          </div>
        </div>
      ),
      onHeaderCell: () => ({
        onClick: () => handleHeaderClick('title'),
        style: { cursor: 'pointer' }
      }),
    },
    {
      title: 'Вендор',
      dataIndex: 'brand',
      key: 'brand',
      sorter: true,
      align: 'center',
      render: (text: string) => (
        <Typography variant="heading4">
          {text}
        </Typography>
      ),
      onHeaderCell: () => ({
        onClick: () => handleHeaderClick('brand'),
        style: { cursor: 'pointer' }
      }),
    },
    {
      title: 'Артикул',
      dataIndex: 'sku',
      key: 'sku',
      sorter: true,
      align: 'center',
      render: (text: string) => (
        <Typography variant="paragraph">
          {text}
        </Typography>
      ),
      onHeaderCell: () => ({
        onClick: () => handleHeaderClick('sku'),
        style: { cursor: 'pointer' }
      }),
    },
    {
      title: 'Оценка',
      dataIndex: 'rating',
      key: 'rating',
      sorter: true,
      align: 'center',
      render: (rating: number) => {
        const isLowRating = rating < 3
        return (
          <span>
            <Typography 
              variant="paragraph"
              component="span"
              className={isLowRating ? styles['rating-low'] : ''}
            >
              {rating.toFixed(1)}
            </Typography>
            <Typography variant="paragraph" component="span">
              /5
            </Typography>
          </span>
        )
      },
      onHeaderCell: () => ({
        onClick: () => handleHeaderClick('rating'),
        style: { cursor: 'pointer' }
      }),
    },
    {
      title: 'Цена, ₽',
      dataIndex: 'price',
      key: 'price',
      sorter: true,
      align: 'center',
      render: (price: number) => {
        const parts = new Intl.NumberFormat('ru-RU', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).formatToParts(price);

        return (
          <div style={{ fontFamily: 'Roboto Mono', fontSize: 16, lineHeight: '110%', color: '#333333' }}>
            {parts.map((p, i) =>
                p.type === 'fraction' || p.type === 'decimal' ? (
                    <span key={i} style={{ color: '#999999' }}>{p.value}</span>
                ) : (
                    <span key={i}>{p.value}</span>
                )
            )}
          </div>
        )
      },
      onHeaderCell: () => ({
        onClick: () => handleHeaderClick('price'),
        style: { cursor: 'pointer' }
      }),
    },
    {
      title: '',
      key: 'action',
      align: 'center',
      render: () => (
        <div className="flex items-center gap-7">
          <Button
            size="small"
            type="primary"
            buttonCustomType="customIcon"
            className={styles.rowPlusButton}
            icon={<PlusIcon width={24} height={24}/>}
          />

          <Button
            type="text"
            icon={<DotsIcon width={26} height={26} />}
          />
        </div>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => onSelectionChange(keys),
  }

  return (
    <div className="flex flex-col gap-10">
      <Table<ProductInstance>
        rowKey="id"
        columns={columns}
        dataSource={products}
        loading={loading}
        rowSelection={rowSelection}
        scroll={{ x: 1200 }}
        className={styles.table}
        pagination={false}
      />

      <PaginationCustom
        current={currentPage}
        pageSize={pageSize}
        total={totalProducts}
        onChange={onPaginationChange}
        showSizeChanger={false}
      />
    </div>
  )
})
