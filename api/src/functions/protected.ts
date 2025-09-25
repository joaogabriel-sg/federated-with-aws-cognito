import { response } from "~/utils/response";

export async function handler() {
  return response(200, {
    message: "Congratulation! You are viewing a protected route.",
  });
}
