import { AdminLinkProviderForUserCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "~/clients/cognito-client";

type InputLinkProvider = {
  userPoolId: string;
  nativeUserId: string;
  providerName: string;
  providerUserId: string;
};

export async function linkProvider({
  userPoolId,
  nativeUserId,
  providerName,
  providerUserId,
}: InputLinkProvider) {
  const command = new AdminLinkProviderForUserCommand({
    UserPoolId: userPoolId,
    DestinationUser: {
      ProviderName: "Cognito",
      ProviderAttributeValue: nativeUserId,
    },
    SourceUser: {
      ProviderName: providerName,
      ProviderAttributeValue: providerUserId,
      ProviderAttributeName: "Cognito_Subject",
    },
  });

  await cognitoClient.send(command);
}
