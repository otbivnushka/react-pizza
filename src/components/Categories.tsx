import { setCategoryId } from '../redux/slices/filterSlice';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';

const Categories: React.FC = () => {
  const activeIndex = useSelector((state: RootState) => state.filter.categoryId);
  const dispatch = useDispatch();

  const categories = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];

  return (
    <div className="categories">
      <ul>
        {categories.map((categoryName, index) => (
          <li
            onClick={() => dispatch(setCategoryId(index))}
            className={activeIndex === index ? 'active' : ''}
            key={index}
          >
            {categoryName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
