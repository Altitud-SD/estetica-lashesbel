import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from '@/components';
import { BookingProvider, TestimonialsProvider } from '@/contexts';
import { HomePage } from '@/pages';

export function App() {
  return (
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
  );
}

export default App;
