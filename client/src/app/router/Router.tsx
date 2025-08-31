import { Routes, Route } from 'react-router-dom';
import { SearchPage } from '@/search/index';
import { HomePage } from '@/home/index';

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:category" element={<div>Main</div>} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  );
};
