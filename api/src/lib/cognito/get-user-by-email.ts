import {
  ListUsersCommand,
  UserType,
} from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "~/clients/cognito-client";

type InputGetUserByEmail = {
  userPoolId: string;
  email: string;
};

export async function getUserByEmail({
  userPoolId,
  email,
}: InputGetUserByEmail) {
  let paginationToken: string | undefined;
  let user: UserType | undefined;

  do {
    const listCommand = new ListUsersCommand({
      UserPoolId: userPoolId,
      Filter: `email = "${email}"`,
      AttributesToGet: ["sub"],
      Limit: 1,
      PaginationToken: paginationToken,
    });

    const { Users = [], PaginationToken: nextPaginationToken } =
      await cognitoClient.send(listCommand);

    [user] = Users;
    paginationToken = nextPaginationToken;

    if (user) break;
  } while (paginationToken);

  return user;
}
