import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { Layout } from '@/components';
import { BookingProvider, TestimonialsProvider } from '@/contexts';
import { HomePage } from '@/pages';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <TestimonialsProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
          <Toaster position="bottom-right" richColors />
        </TestimonialsProvider>
      </BookingProvider>
    </MotionConfig>
  );
}

export default App;
