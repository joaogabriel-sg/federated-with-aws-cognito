import { getOAuthCallbackUrl } from "@/lib/utils";
import { httpClient } from "./http-client";

type ExchangeCodeResponse = {
  accessToken: string;
  refreshToken: string;
};

export async function exchangeCode(code: string) {
  const { data } = await httpClient.post<ExchangeCodeResponse>(
    "/auth/exchange",
    null,
    {
      params: {
        code,
        redirectUri: getOAuthCallbackUrl(),
      },
    }
  );

  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
}
