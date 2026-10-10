import { create } from "zustand";
import { persist } from "zustand/middleware";

//store to store access and refresh tokens
interface TokenState {
  tokenData: Array<string>;
  setTokenData: (accessToken: string, refreshToken: string) => void;
}
export const useTokenStore = create(
  persist<TokenState>(
    (set) => ({
      tokenData: [],
      setTokenData: (accessToken, refreshToken) =>
        set(() => ({
          tokenData: [accessToken, refreshToken],
        })),
    }),
    {
      name: "tokens",
    },
  ),
);
