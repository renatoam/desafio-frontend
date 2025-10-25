import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { HomePage } from './features/home/HomePage';
import { SearchPage } from './features/search/SearchPage';
import { WatchPage } from './features/search/WatchPage';
import { AuthCallback } from './features/auth/AuthCallback';
import { UploadPage } from './features/upload/UploadPage';
import { MyVideosPage } from './features/myvideos/MyVideosPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="watch" element={<WatchPage />} />
              <Route path="upload" element={<UploadPage />} />
              <Route path="my-videos" element={<MyVideosPage />} />
              <Route path="auth/callback" element={<AuthCallback />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
