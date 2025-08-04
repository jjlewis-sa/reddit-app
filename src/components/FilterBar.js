import React, { useState } from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';

const FilterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const FilterLabel = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #1c1c1c;
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #ff4500;
    outline: none;
  }
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  background-color: #ff4500;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #e03d00;
  }
`;

const FilterBar = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    subreddit: 'popular',
    time: 'all',
    sort: 'hot'
  });

  const dispatch = useDispatch();

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleApplyFilters = () => {
    dispatch(fetchPosts(filters.subreddit));
  };

  return (
    <FilterContainer>
      <FilterGroup>
        <FilterLabel>Subreddit</FilterLabel>
        <FilterSelect
          value={filters.subreddit}
          onChange={(e) => handleFilterChange('subreddit', e.target.value)}
        >
          <option value="popular">Popular</option>
          <option value="all">All</option>
          <option value="pics">Pics</option>
          <option value="funny">Funny</option>
          <option value="programming">Programming</option>
          <option value="reactjs">ReactJS</option>
          <option value="javascript">JavaScript</option>
        </FilterSelect>
      </FilterGroup>

      <FilterGroup>
        <FilterLabel>Time</FilterLabel>
        <FilterSelect
          value={filters.time}
          onChange={(e) => handleFilterChange('time', e.target.value)}
        >
          <option value="all">All Time</option>
          <option value="hour">Past Hour</option>
          <option value="day">Past 24 Hours</option>
          <option value="week">Past Week</option>
          <option value="month">Past Month</option>
          <option value="year">Past Year</option>
        </FilterSelect>
      </FilterGroup>

      <FilterGroup>
        <FilterLabel>Sort</FilterLabel>
        <FilterSelect
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
        >
          <option value="hot">Hot</option>
          <option value="new">New</option>
          <option value="top">Top</option>
          <option value="rising">Rising</option>
        </FilterSelect>
      </FilterGroup>

      <FilterButton onClick={handleApplyFilters}>
        Apply Filters
      </FilterButton>
    </FilterContainer>
  );
};

export default FilterBar;
