import { SignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { APIGatewayProxyEventV2 } from "aws-lambda";
import { z } from "zod";

import { cognitoClient } from "~/clients/cognito-client";
import { env } from "~/config/env";
import { getSecretHash } from "~/utils/get-secret-hash";
import { response } from "~/utils/response";

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  email: z.email(),
  password: z.string().min(8),
});

export async function handler(event: APIGatewayProxyEventV2) {
  const parsedBody = JSON.parse(event.body ?? "{}");
  const { success, data, error } = schema.safeParse(parsedBody);

  if (!success) {
    return response(400, { errors: error.issues });
  }

  const signUpCommand = new SignUpCommand({
    ClientId: env.cognito.clientId,
    SecretHash: getSecretHash(data.email),
    Username: data.email,
    Password: data.password,
    UserAttributes: [
      {
        Name: "given_name",
        Value: data.firstName,
      },
      {
        Name: "family_name",
        Value: data.lastName,
      },
    ],
  });

  const { UserSub } = await cognitoClient.send(signUpCommand);

  return response(201, { id: UserSub });
}
