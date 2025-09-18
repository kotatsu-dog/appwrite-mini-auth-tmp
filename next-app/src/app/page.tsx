import { getLoggedInUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getLoggedInUser();
  if (!user) redirect('/lp');

  return (
    <>
      <p>Hello</p>
      <p>{user.name}さん</p>
    </>
  );
}