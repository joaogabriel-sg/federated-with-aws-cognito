import crypto from "node:crypto";

import { env } from "~/config/env";

export function getSecretHash(username: string) {
  return crypto
    .createHmac("sha256", env.cognito.clientSecret)
    .update(`${username}${env.cognito.clientId}`)
    .digest("base64");
}
