import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import qs from 'qs';
import { useNavigate } from 'react-router-dom';

import { setCategoryId, setSort } from '../redux/slices/filterSlice';
import { fetchPizza } from '../redux/slices/pizzaSlice';

import Categories from '../components/Categories';
import PizzaBlock from '../components/PizzaBlock';
import Sort, { list as sortList } from '../components/Sort';
import Skeleton from '../components/PizzaBlock/Skeleton';
import ErrorMessage from '../components/ErrorMessage';
import { RootState, useAppDispatch } from '../redux/store';

const Home: React.FC = () => {
  const activeCategoryIndex = useSelector((state: RootState) => state.filter.categoryId);
  const selectedSort = useSelector((state: RootState) => state.filter.sort);
  const searchValue = useSelector((state: RootState) => state.filter.searchInput);
  const { items, status } = useSelector((state: RootState) => state.pizza);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  React.useEffect(() => {
    const params = qs.parse(window.location.search.substring(1));
    const sortObject = sortList.find((item) => item.key === params.sortProperty);
    if (sortObject && params.activeCategoryIndex) {
      dispatch(setCategoryId(+params.activeCategoryIndex));
      dispatch(setSort(sortObject));
    }
  }, []);

  React.useEffect(() => {
    dispatch(fetchPizza({ activeCategoryIndex, selectedSort: selectedSort.key }));
  }, [activeCategoryIndex, selectedSort]);

  React.useEffect(() => {
    const queryString = qs.stringify({
      sortProperty: selectedSort.key,
      activeCategoryIndex,
    });

    navigate(`?${queryString}`);
  }, [activeCategoryIndex, selectedSort]);

  return (
    <>
      <div className="content__top">
        <Categories />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {status === 'loading' ? (
          [...Array(6)].map((_, index) => <Skeleton key={index} />)
        ) : status === 'error' ? (
          <ErrorMessage />
        ) : (
          items
            .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase().trim()))
            .map((obj) => <PizzaBlock key={obj.id} {...obj} />)
        )}
      </div>
    </>
  );
};

export default Home;
