import { Pagination, PaginationProps } from 'antd';
import { useMemo } from 'react';
import s from './Pagination.module.scss';
import { Typography } from '@/components/Typography';

const PaginationCustom = ({
  current,
  pageSize,
  total,
  onChange,
  ...restProps
}: PaginationProps) => {
  const recordCounter = useMemo(() => {
    if (!current || !pageSize || !total) {
      return '';
    }

    const start = pageSize * current - pageSize + 1;
    const end = pageSize * current > total ? total : pageSize * current;

    let rangeString = '';

    if (start === end) {
      rangeString = `${end}`;
    } else {
      rangeString = `${start}-${end}`;
    }

    return (
      <Typography variant={"subtitle5"} className={s.recordCounter}>
        <>
          Показано
          <Typography variant="subtitle6">
            {rangeString}
          </Typography>
          из
          <Typography variant="subtitle6">
            {total}
          </Typography>
        </>
      </Typography>
    )
  }, [current, pageSize, total]);


  if (total === 0) {
    return null;
  }

  return (
    <div className={s.container}>
      {recordCounter && (
        recordCounter
      )}

      {total && pageSize && total > pageSize && (
        <Pagination
          pageSize={pageSize}
          total={total}
          onChange={onChange}
          current={current}
          {...restProps}
        />
      )}
    </div>
  );
};

export default PaginationCustom;
