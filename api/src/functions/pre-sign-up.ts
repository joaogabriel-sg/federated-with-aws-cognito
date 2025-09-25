import { PreSignUpTriggerEvent } from "aws-lambda";
import { createUser } from "~/lib/cognito/create-user";
import { getUserByEmail } from "~/lib/cognito/get-user-by-email";
import { linkProvider } from "~/lib/cognito/link-provider";

export async function handler(event: PreSignUpTriggerEvent) {
  event.response.autoConfirmUser = true;
  event.response.autoVerifyEmail = true;

  if (event.triggerSource !== "PreSignUp_ExternalProvider") {
    return event;
  }

  const { userPoolId, userName } = event;
  const { email, given_name, family_name } = event.request.userAttributes;

  let user = await getUserByEmail({
    userPoolId,
    email: email as string,
  });

  if (!user) {
    user = await createUser({
      userPoolId,
      email: email as string,
      firstName: given_name as string,
      lastName: family_name as string,
    });
  }

  const nativeUserId = user.Attributes?.find(
    (attribute) => attribute.Name === "sub"
  )?.Value;

  if (!nativeUserId) {
    throw new Error(
      "Failed while trying to link the external provider to the native account"
    );
  }

  const [providerName, providerUserId] = userName.split("_");

  if (!providerName || !providerUserId) {
    throw new Error(
      "Failed while trying to link the external provider to the native account"
    );
  }

  await linkProvider({
    userPoolId,
    nativeUserId,
    providerName,
    providerUserId: providerUserId,
  });

  return event;
}
