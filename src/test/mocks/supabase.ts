import { vi } from 'vitest';

/** Chainable mock query builder that records calls and returns configurable data */
function createMockQueryBuilder(mockData: Record<string, unknown[]> = {}) {
  const builder: Record<string, ReturnType<typeof vi.fn>> = {};

  const createChain = (table: string) => {
    let _data = mockData[table] ?? [];
    let _count = _data.length;

    const chain: Record<string, unknown> = {};

    const terminalMethods = ['then'];
    const chainMethods = [
      'select', 'insert', 'update', 'upsert', 'delete',
      'eq', 'neq', 'in', 'is', 'gt', 'lt', 'gte', 'lte',
      'like', 'ilike', 'contains', 'containedBy',
      'order', 'limit', 'range', 'single', 'maybeSingle',
      'textSearch', 'filter', 'not', 'or', 'match',
    ];

    for (const method of chainMethods) {
      chain[method] = vi.fn().mockImplementation((..._args: unknown[]) => {
        // For select with count option
        if (method === 'select') {
          const opts = _args[1] as { count?: string; head?: boolean } | undefined;
          if (opts?.head) {
            return { ...chain, data: null, count: _count, error: null };
          }
        }
        if (method === 'single' || method === 'maybeSingle') {
          return { ...chain, data: _data[0] ?? null, count: _count, error: null };
        }
        return chain;
      });
    }

    // Make the chain thenable so await works
    chain.then = vi.fn().mockImplementation((resolve: (val: unknown) => void) => {
      resolve({ data: _data, count: _count, error: null });
    });

    // Allow overriding response data per test
    chain._setData = (data: unknown[]) => { _data = data; _count = data.length; };

    return chain;
  };

  builder.from = vi.fn().mockImplementation((table: string) => createChain(table));

  return builder;
}

/** Create a fresh Supabase client mock */
export function createMockSupabaseClient(mockData: Record<string, unknown[]> = {}) {
  const queryBuilder = createMockQueryBuilder(mockData);

  return {
    from: queryBuilder.from,
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: { session: { user: { email: 'admin@test.com' } } },
      }),
      onAuthStateChange: vi.fn().mockReturnValue({
        data: { subscription: { unsubscribe: vi.fn() } },
      }),
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
    storage: {
      from: vi.fn().mockReturnValue({
        upload: vi.fn().mockResolvedValue({ data: { path: 'test/image.jpg' }, error: null }),
        getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: 'https://example.com/image.jpg' } }),
        list: vi.fn().mockResolvedValue({ data: [], error: null }),
        remove: vi.fn().mockResolvedValue({ data: [], error: null }),
      }),
    },
  };
}

// Default mock instance
export const mockSupabase = createMockSupabaseClient();
