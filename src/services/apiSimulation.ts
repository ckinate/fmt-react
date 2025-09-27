// services/verificationApi.ts
export interface VerifyCodePayload {
  email: string;
  code: string;
}

export interface VerifyCodeResponse {
  success: boolean;
  message?: string;
  user?: any;
  token?: string;
}

export const verifyEmailCode = async (payload: VerifyCodePayload): Promise<VerifyCodeResponse> => {
  const response = await fetch('https://localhost:7255/auth/verify2fa', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};