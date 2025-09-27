import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type HttpMethod = 'get' | 'delete' | 'post' | 'put' | 'patch';

interface ExtendedAxiosRequestConfig extends AxiosRequestConfig {
  returnFullEnvelope?: boolean;
}

export class HttpClient {
  private readonly instance: AxiosInstance;

  constructor(baseURL: string) {
    this.instance = axios.create({
      baseURL,
      headers: new AxiosHeaders({
        'Content-Type': 'application/json',
      }),
    });

    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        if (!config.headers) {
          config.headers = new AxiosHeaders();
        }

        const token = localStorage.getItem('authToken');
        if (token) {
          (config.headers as AxiosHeaders).set('Authorization', `Bearer ${token}`);
        }

        return config;
      },
      (error: AxiosError) => Promise.reject(error)
    );
  }

  // GET / DELETE (no body)
  public async request<T>(
    method: 'get' | 'delete',
    url: string,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>>;

  // POST / PUT / PATCH (with body)
  public async request<T, B = unknown>(
    method: 'post' | 'put' | 'patch',
    url: string,
    body: B,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>>;

  public async request<T, B = unknown>(
    method: HttpMethod,
    url: string,
    bodyOrConfig?: B | ExtendedAxiosRequestConfig,
    maybeConfig?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    const isBodyMethod = ['post', 'put', 'patch'].includes(method);
    const data = isBodyMethod ? (bodyOrConfig as B) : undefined;
    const config = isBodyMethod
      ? maybeConfig
      : (bodyOrConfig as ExtendedAxiosRequestConfig);

    const response = await this.instance.request<ApiEnvelope<T>>({
      method,
      url,
      data,
      ...config,
    });

    const envelope = response.data;

    if (!envelope.success) {
      throw new Error(envelope.message ?? 'API Error');
    }

    return config?.returnFullEnvelope ? envelope : envelope.data;
  }

  // Convenience shortcuts

  public get<T>(
    url: string,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    return this.request<T>('get', url, config);
  }

  public delete<T>(
    url: string,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    return this.request<T>('delete', url, config);
  }

  public post<T, B = unknown>(
    url: string,
    body: B,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    return this.request<T, B>('post', url, body, config);
  }

  public put<T, B = unknown>(
    url: string,
    body: B,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    return this.request<T, B>('put', url, body, config);
  }

  public patch<T, B = unknown>(
    url: string,
    body: B,
    config?: ExtendedAxiosRequestConfig
  ): Promise<T | ApiEnvelope<T>> {
    return this.request<T, B>('patch', url, body, config);
  }
}

// Instantiate with your base URL
export const httpClient = new HttpClient(import.meta.env.VITE_API_BASE_URL || 'https://localhost:44369');
