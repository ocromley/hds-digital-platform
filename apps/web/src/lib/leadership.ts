export type LeadershipMember = {
  id: number;
  name: string;
  position: string;
  biography?: string;
  sortOrder?: number;
  level?: "central" | "regional" | "local";
  photo?: {
    url?: string;
    alt?: string;
  } | number | null;
};

type LeadershipResponse = {
  docs?: LeadershipMember[];
};

export async function getLeadership(): Promise<LeadershipMember[]> {
  const endpoint = new URL(
    "/api/leadership",
    process.env.CMS_URL || "http://127.0.0.1:3002"
  );

  endpoint.searchParams.set("where[status][equals]", "published");
  endpoint.searchParams.set("depth", "1");
  endpoint.searchParams.set("sort", "sortOrder");
  endpoint.searchParams.set("limit", "100");

  try {
    const response = await fetch(endpoint.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Leadership CMS HTTP:", response.status);
      return [];
    }

    const data: LeadershipResponse = await response.json();

    return data.docs ?? [];
  } catch (error) {
    console.error("Leadership CMS unavailable:", error);
    return [];
  }
}
