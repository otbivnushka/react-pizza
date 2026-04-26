import { useSelector, useDispatch } from 'react-redux';
import styles from './Search.module.scss';
import { setSearchInput } from '../../redux/slices/filterSlice';
import { RootState } from '../../redux/store';

const Search: React.FC = () => {
  const searchInput = useSelector((state: RootState) => state.filter.searchInput);
  const dispatch = useDispatch();

  return (
    <input
      className={styles.search}
      value={searchInput}
      type="text"
      placeholder="Поиск"
      onChange={(e) => dispatch(setSearchInput(e.target.value))}
    />
  );
};

export default Search;
