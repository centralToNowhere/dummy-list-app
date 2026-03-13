import { Table as AntTable, TableProps } from 'antd';
import cn from 'classnames';
import styles from './Table.module.css';

const Table = <T extends {}>({ className, ...props }: TableProps<T>) => {
  return (
    <AntTable<T> {...props} className={cn(styles.table, className)}/>
  )
}

Table.displayName = 'CustomTable';

export default Table;