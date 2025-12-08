import { baseApi } from "./baseApi";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query<UserProfile, void>({
      query: () => "/users/profile",
      providesTags: ["User"],
    }),
  }),
});

export const { useGetUserProfileQuery } = userApi;
