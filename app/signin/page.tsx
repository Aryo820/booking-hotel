import { Metadata } from "next";
import { LoginGoogleButton } from "@/components/login-button";

export const metadata: Metadata = {
  title: "Sign In",
};
const SignInPage = async ({ searchParams }: { searchParams?: Promise<{ redirect_url?: string }> }) => {
  const params = (await searchParams)?.redirect_url;
  let redirectUrl;
  if (!params) {
    redirectUrl = "/";
  } else {
    redirectUrl = `/${params}`;
  }
  return (
    <div className="flex items-center min-h-screen">
      <div className="bg-white shadow mx-auto p-8 rounded-sm w-96">
        <h1 className="mb-1 font-bold text-4xl">Sign In</h1>
        <p className="mb-5 font-medium text-gray-500">Sign In To Your Account</p>
        <div className="py-4 text-center">
          <LoginGoogleButton redirectUrl={redirectUrl} />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
