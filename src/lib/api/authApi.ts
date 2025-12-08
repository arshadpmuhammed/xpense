import { baseApi } from "./baseApi";

interface User {
  id: string;
  username: string;
  phoneNumber: string;
  isAdmin: boolean;
  joinedDate: string;
}

interface PhoneLoginRequest {
  phoneNumber: string;
}

interface PhoneLoginResponse {
  success: boolean;
  message: string;
  requestId: string;
}

interface VerifyOtpRequest {
  phoneNumber: string;
  otp: string;
  username: string;
  requestId: string;
}

interface VerifyOtpResponse {
  success: boolean;
  token: string;
  user: User;
}

interface LogoutResponse {
  success: boolean;
  message: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    phoneLogin: builder.mutation<PhoneLoginResponse, PhoneLoginRequest>({
      query: (data) => ({
        url: "/auth/phone-login",
        method: "POST",
        body: data,
      }),
    }),
    verifyOtp: builder.mutation<VerifyOtpResponse, VerifyOtpRequest>({
      query: (data) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    logout: builder.mutation<LogoutResponse, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  usePhoneLoginMutation,
  useVerifyOtpMutation,
  useLogoutMutation,
} = authApi;
