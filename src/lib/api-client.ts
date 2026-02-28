type RequestOptions = Omit<RequestInit, 'method' | 'body'> & {
  params?: Record<string, string | number | boolean>;
};

type BodyOptions = RequestOptions & {
  body?: unknown;
};

class ApiError extends Error {
  status: number;
  statusText: string;

  constructor(status: number, statusText: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.statusText = statusText;
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = res.statusText;
    try {
      const err = await res.json();
      message = err?.message ?? err?.error ?? message;
    } catch {
      // non-JSON error body, keep statusText
    }
    throw new ApiError(res.status, res.statusText, message);
  }

  if (res.status === 204 || res.headers.get('content-length') === '0') {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}

function buildUrl(base: string, path: string, params?: Record<string, string | number | boolean>) {
  const url = new URL(path, base);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

function createApiClient(baseUrl: string, defaultHeaders: HeadersInit = {}) {
  const defaultOpts: RequestInit = {
    headers: { 'Content-Type': 'application/json', ...defaultHeaders },
  };

  function request<T>(method: string, path: string, { params, body, ...opts }: BodyOptions = {}): Promise<T> {
    const url = buildUrl(baseUrl, path, params);
    return fetch(url, {
      ...defaultOpts,
      ...opts,
      method,
      headers: { ...defaultOpts.headers, ...opts.headers },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }).then((res) => parseResponse<T>(res));
  }

  return {
    get: <T>(path: string, opts?: RequestOptions) => request<T>('GET', path, opts),
    post: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>('POST', path, { ...opts, body }),
    put: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>('PUT', path, { ...opts, body }),
    patch: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>('PATCH', path, { ...opts, body }),
    delete: <T>(path: string, opts?: RequestOptions) => request<T>('DELETE', path, opts),
  };
}

export const api = createApiClient(import.meta.env.VITE_API_URL ?? '');

export { createApiClient, ApiError };
