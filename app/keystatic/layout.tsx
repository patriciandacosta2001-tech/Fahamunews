import KeystaticApp from "./keystatic";
export default function Layout() {
  const configured = process.env.VERCEL !== "1" || Boolean(process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET && process.env.KEYSTATIC_SECRET);
  if (!configured) return <p className="shell page-space">Editorial admin is not configured yet.</p>;
  return <KeystaticApp/>;
}
