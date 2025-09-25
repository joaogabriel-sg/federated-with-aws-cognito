import { exchangeCode } from "@/services/exchange-code";
import { Loader2Icon } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

export function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");

  const isRunning = useRef(false);

  useEffect(() => {
    if (!code) {
      navigate("/auth/sign-in", { replace: true });
      return;
    }

    if (isRunning.current) return;

    async function run() {
      isRunning.current = true;
      try {
        const { accessToken, refreshToken } = await exchangeCode(code!);
        localStorage.setItem(
          "@federated-with-aws-cognito:accessToken",
          accessToken
        );
        localStorage.setItem(
          "@federated-with-aws-cognito:refreshToken",
          refreshToken
        );
        navigate("/", { replace: true });
      } catch {
        toast.error("Error while signing in with Google.");
        navigate("/auth/sign-in", { replace: true });
      }
    }

    run();
  }, [code, navigate]);

  return (
    <div className="flex justify-center items-center w-full min-h-screen">
      <Loader2Icon className="animate-spin" />
    </div>
  );
}
