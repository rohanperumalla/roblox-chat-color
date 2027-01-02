import NameColorPage from '@/app/components/name-color-page';

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ u?: string }> }) {
  const params = await Promise.resolve(searchParams);
  const username = (params.u as string | undefined)?.trim();
  return {
    title: username ? `${username} - Roblox Name Color` : 'Roblox Name Color',
    description: username
      ? `Chat color for ${username} in Roblox v1, v2 and v3 chat`
      : "Find a Roblox username's chat color - rgb value for v1, v2 and v3 chat",
    alternates: { canonical: username ? `/?u=${encodeURIComponent(username)}` : '/' },
  };
}

export default async function Home({ searchParams }: { searchParams: Promise<{ u?: string }> }) {
  const params = await Promise.resolve(searchParams);
  return <NameColorPage usernameFromUrl={params.u} />;
}
