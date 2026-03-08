import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-bg-primary py-20 px-4">
      <SignIn />
    </div>
  );
}
