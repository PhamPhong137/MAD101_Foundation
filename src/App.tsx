import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { lazy } from 'react';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import { AsyncContent } from './components/AsyncContent';
import Home from './pages/Home';

const Chapters = lazy(() => import('./pages/Chapters'));
const ChapterDetail = lazy(() => import('./pages/ChapterDetail'));
const Formulas = lazy(() => import('./pages/Formulas'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const KnowledgeExercises = lazy(() => import('./pages/KnowledgeExercises'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <AsyncContent>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapters" element={<Chapters />} />
            <Route path="/chapter/:chapterId" element={<ChapterDetail />} />
            <Route path="/formulas" element={<Formulas />} />
            <Route path="/exercises" element={<KnowledgeExercises />} />
            <Route path="/quiz" element={<Navigate to="/exercises" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AsyncContent>
      </Layout>
    </Router>
  );
}

export default App;
