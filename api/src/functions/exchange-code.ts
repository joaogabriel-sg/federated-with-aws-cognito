import { APIGatewayProxyEventV2 } from "aws-lambda";
import { z } from "zod";

import { env } from "~/config/env";
import { response } from "~/utils/response";

const schema = z.object({
  code: z.string().min(1),
  redirectUri: z.string().min(1),
});

export async function handler(event: APIGatewayProxyEventV2) {
  const { success, data, error } = schema.safeParse(
    event.queryStringParameters
  );

  if (!success) {
    return response(400, { errors: error.issues });
  }

  const authorizationToken = Buffer.from(
    `${env.cognito.clientId}:${env.cognito.clientSecret}`
  ).toString("base64");

  const body = new URLSearchParams({
    grant_type: "authorization_code",
    redirect_uri: data.redirectUri,
    code: data.code,
  });

  const tokenResponse = await fetch(`${env.cognito.poolDomain}/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${authorizationToken}`,
    },
    body: body.toString(),
  });

  if (!tokenResponse.ok) {
    return response(401, { error: "Error while exchanging code" });
  }

  const tokenData = (await tokenResponse.json()) as {
    access_token: string;
    refresh_token: string;
  };

  return response(200, {
    accessToken: tokenData.access_token,
    refreshToken: tokenData.refresh_token,
  });
}
