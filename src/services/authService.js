import api from "./memberService";

/**
 * POST /api/v1/auth/sign-in
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ token: string, tokenType: string, expiresAt: string, member: object }>}
 */
export async function signIn(email, password) {
  const { data } = await api.post("/auth/sign-in", { email, password });
  return data.data; // unwrap the ApiResponse envelope
}
