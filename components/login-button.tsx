import { signIn } from "@/auth";
import { FaG } from "react-icons/fa6";

export const LoginGoogleButton = ({ redirectUrl }: { redirectUrl: string }) => {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo: redirectUrl });
      }}>
      <button className="flex justify-center items-center gap-2 bg-blue-700 hover:bg-blue-600 px-6 py-3 rounded-sm w-full font-medium text-white text-base cursor-pointer">
        <FaG className="size-6" />
        Sign In With Google
      </button>
    </form>
  );
};
