import { AdminCreateUserCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "~/clients/cognito-client";

type InputCreateUser = {
  userPoolId: string;
  email: string;
  firstName: string;
  lastName: string;
};

export async function createUser({
  userPoolId,
  email,
  firstName,
  lastName,
}: InputCreateUser) {
  const command = new AdminCreateUserCommand({
    UserPoolId: userPoolId,
    Username: email,
    MessageAction: "SUPPRESS",
    UserAttributes: [
      { Name: "given_name", Value: firstName },
      { Name: "family_name", Value: lastName },
      { Name: "email", Value: email },
      { Name: "email_verified", Value: "true" },
    ],
  });

  const { User } = await cognitoClient.send(command);

  if (!User) {
    throw new Error("Failed while trying to create the native user");
  }

  return User;
}
