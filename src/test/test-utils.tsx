import { ReactNode } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';

// Create a mock AdminAuthContext provider
const MockAdminAuthContext = ({ children, overrides = {} }: { children: ReactNode; overrides?: Record<string, unknown> }) => {
  // We inject the context values via the useAdminAuth hook mock instead
  return <>{children}</>;
};

/** Default admin auth mock values */
export const defaultAuthValues = {
  isAuthorized: true,
  isInitialized: true,
  isLoading: false,
  error: null,
  adminEmail: 'admin@test.com',
  signIn: vi.fn(),
  signOut: vi.fn(),
};

/** Create a fresh QueryClient for tests */
export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0, staleTime: 0 },
      mutations: { retry: false },
    },
  });
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialRoute?: string;
  authOverrides?: Record<string, unknown>;
}

/** Render with all required providers */
export function renderWithProviders(
  ui: React.ReactElement,
  { initialRoute = '/', authOverrides = {}, ...options }: CustomRenderOptions = {},
) {
  const queryClient = createTestQueryClient();

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[initialRoute]}>
          <MockAdminAuthContext overrides={authOverrides}>
            {children}
          </MockAdminAuthContext>
        </MemoryRouter>
      </QueryClientProvider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
    queryClient,
  };
}

export { default as userEvent } from '@testing-library/user-event';
