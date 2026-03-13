import { useState, useEffect, useRef } from 'react';
import {
  Progress,
  Card,
  Input,
} from 'antd'
import { observer } from 'mobx-react-lite'
import SearchIcon from 'assets/search.svg?react';
import { Typography } from '@/components/Typography';
import styles from './SearchCard.module.css';
import { debounce } from '@/utils/debounce'
import { useStore } from '@/contexts/StoreContext';

const PROGRESS_DELAY = 100;
const PREGRESS_LAST_TICK = 300;
const DEBAUNCE_DELAY = 500;

type SearchCardProps = {
  className?: string
}

const SearchCard = ({ className }: SearchCardProps) => {
  const store = useStore()
  const [progress, setProgress] = useState<number>(0);

  const debouncedSearchRef = useRef(
    debounce((query: string) => {
      store.productsStore.setSearchQuery(query)
    }, DEBAUNCE_DELAY)
  )

  useEffect(() => {
    if (!store.productsStore.isLoading) {
      setProgress(100)

      const timeout = setTimeout(() => {
        setProgress(0)
      }, PREGRESS_LAST_TICK);

      return () => clearTimeout(timeout)
    }

    const id = setInterval(() => {
      setProgress((p) => {
        const target = 95;
        const next = p + (target - p) * 0.1;

        return next > p ? next : p;
      });
    }, PROGRESS_DELAY);

    return () => clearInterval(id);
  }, [store.productsStore.isLoading]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearchRef.current(e.target.value)
  }

  return (
    <div className={className}>
      {progress > 0 && (
        <Progress
          percent={progress}
          showInfo={false}
          className={styles.progress} 
          status="active"
        />
      )}

      <Card className={styles.cardSearch}>
        <div className={styles.cardTitleContainer}>
          <Typography variant="heading2" component="h2">
            Товары
          </Typography>
          <Input
            placeholder="Найти"
            onChange={handleSearch}
            size="large"
            prefix={<SearchIcon width={24} height={24} />}
            className={styles.searchInput}
          />
        </div>
      </Card>
    </div>
  )
}

export default observer(SearchCard);