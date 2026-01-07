import { hc } from "hono/client";
import { AppType } from "./api/[[...route]]/route";
import { DrawerDemo, OmiaiClient } from "./_client";

const client = hc<AppType>("http://localhost:3000/");
export default async function Home() {
  const res = await client.api.omiai.$get();
  if(!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const {profile,matches} = await res.json();
  return (
    <OmiaiClient initialProfile={profile} initialMatches={matches} />
  );
}
