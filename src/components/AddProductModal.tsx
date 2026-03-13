import { Modal, Form, Input, InputNumber } from 'antd'
import { useEffect } from 'react'

interface AddProductModalProps {
  isVisible: boolean
  onClose: () => void
  onSubmit: (values: any) => Promise<void>
  loading?: boolean
}

export const AddProductModal = ({ isVisible, onClose, onSubmit, loading = false }: AddProductModalProps) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (!isVisible) {
      form.resetFields()
    }
  }, [isVisible, form])

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      await onSubmit({
        thumbnail: values.thumbnail || '',
        title: values.title,
        category: values.category,
        brand: values.brand,
        sku: values.sku,
        rating: 0,
        price: values.price,
      })
      form.resetFields()
      onClose()
    } catch (error) {
      console.error('Form validation failed:', error)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onClose()
  }

  return (
    <Modal
      title="Добавить новый товар"
      open={isVisible}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Добавить"
      cancelText="Отмена"
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Превью изображения"
          name="thumbnail"
        >
          <Input placeholder="https://example.com/image.jpg" />
        </Form.Item>
        <Form.Item
          label="Наименование"
          name="title"
          rules={[{ required: true, message: 'Пожалуйста, введите наименование!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Вендор"
          name="brand"
          rules={[{ required: true, message: 'Пожалуйста, введите бренд!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Артикул"
          name="sku"
          rules={[{ required: true, message: 'Пожалуйста, введите артикул!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Цена"
          name="price"
          rules={[{ required: true, message: 'Пожалуйста, введите цену!' }]}
        >
          <InputNumber parser={(value) => Number(value) }/>
        </Form.Item>
        <Form.Item
          label="Категория"
          name="category"
          rules={[{ required: true, message: 'Пожалуйста, введите категорию!' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}
