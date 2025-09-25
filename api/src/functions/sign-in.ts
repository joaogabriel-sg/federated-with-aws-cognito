import { InitiateAuthCommand } from "@aws-sdk/client-cognito-identity-provider";
import { APIGatewayProxyEventV2 } from "aws-lambda";
import { z } from "zod";

import { cognitoClient } from "~/clients/cognito-client";
import { env } from "~/config/env";
import { getSecretHash } from "~/utils/get-secret-hash";
import { response } from "~/utils/response";

const schema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export async function handler(event: APIGatewayProxyEventV2) {
  const parsedBody = JSON.parse(event.body ?? "{}");
  const { success, data, error } = schema.safeParse(parsedBody);

  if (!success) {
    return response(400, { errors: error.issues });
  }

  const signUpCommand = new InitiateAuthCommand({
    ClientId: env.cognito.clientId,
    AuthFlow: "USER_PASSWORD_AUTH",
    AuthParameters: {
      USERNAME: data.email,
      PASSWORD: data.password,
      SECRET_HASH: getSecretHash(data.email),
    },
  });

  const { AuthenticationResult } = await cognitoClient.send(signUpCommand);

  if (!AuthenticationResult) {
    return response(401, { error: "Invalid credentials" });
  }

  return response(200, {
    accessToken: AuthenticationResult.AccessToken,
    refreshToken: AuthenticationResult.RefreshToken,
  });
}
