import { Routes, Route } from 'react-router-dom';
import { SearchPage } from '@/search';
import { HomePage } from '@/home';

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:category" element={<div>Main</div>} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  );
};
