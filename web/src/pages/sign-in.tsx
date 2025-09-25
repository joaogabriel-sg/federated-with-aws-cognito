import { LoginForm } from "@/components/login-form";
import { getOAuthCallbackUrl } from "@/lib/utils";

export function SignIn() {
  const handleGoogleSignIn = () => {
    const authorizationUrl = import.meta.env.VITE_OAUTH_AUTHORIZATION_URL;
    const clientId = import.meta.env.VITE_OAUTH_CLIENT_ID;

    const params = new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      redirect_uri: getOAuthCallbackUrl(),
      identity_provider: "Google",
    });

    window.location.href = `${authorizationUrl}?${params}`;
  };

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm onGoogleSignIn={handleGoogleSignIn} />
      </div>
    </div>
  );
}
