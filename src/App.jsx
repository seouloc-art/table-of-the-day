import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MealListPage from './pages/MealListPage';
import MealDetailPage from './pages/MealDetailPage';
import MealNewPage from './pages/MealNewPage';
import MealEditPage from './pages/MealEditPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tables" element={<MealListPage />} />
          <Route path="/tables/new" element={<MealNewPage />} />
          <Route path="/tables/:id" element={<MealDetailPage />} />
          <Route path="/tables/:id/edit" element={<MealEditPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}