import type {Equal, Expect} from "../index.js";

type StoreInventory = Record<string, number>;
// type StoreInventory = {[key: string]: number };
const storeInventory: StoreInventory = {};

storeInventory.apple = 5;
storeInventory.banana = 10;
storeInventory.orange = 8;

//--- ----------------------------------------------------

type Region = "north" | "south" | "east" | "west";

type RegionalForecasts = Record<Region, { temperature: number; precipitation: number }>;

// Adding a property not in Region (e.g. "central") is not allowed.
export const forecasts: RegionalForecasts = {
  north: {
    temperature: -5,
    precipitation: 30,
  },
  south: {
    temperature: 20,
    precipitation: 10,
  },
  east: {
    temperature: 15,
    precipitation: 20,
  },
  west: {
    temperature: 10,
    precipitation: 40,
  },
  // @ts-expect-error: "central" is not an allowed region.
  central: {
    temperature: 12,
    precipitation: 25,
  },
};

//--- ----------------------------------------------------
interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedAt: string;
}

// Asynchronously fetches a blog post from an API.
export const fetchBlogPost = async (): Promise<Pick<BlogPost, "title" | "content">> => {
  const response = await fetch("/api/blogpost");
  const post = await response.json();
  return post;
};

const getBlogSummary = async () => {
  const post = await fetchBlogPost();

  // Extract only part of the properties: title and content.
  type test = Expect<Equal<typeof post, { title: string; content: string }>>;
};

//--- ----------------------------------------------------
export const updatePost = (id: number, postInfo: Partial<Omit<BlogPost, "id">>) => {
  // Some logic for updating the post...
};

// Can update individual properties
updatePost(1, {
  title: "Bla Bla Bla!",
});

// Can update more than one property
updatePost(1, {
  title: "Bla!",
  author: "Someone",
});

//--- --------------------------------------------------
export type OptionalizeTimestamp<T extends { timestamp: unknown }> = Partial<Pick<T, "timestamp">> & Omit<T, "timestamp">;

// Test case: Check OptionalizeTimestamp with an object containing timestamp, message, and level properties.
type result1 = OptionalizeTimestamp<{
  timestamp: number;
  message: string;
  level: "info" | "warn" | "error";
}>;

// Expected type: { timestamp?: number } & { message: string; level: "info" | "warn" | "error" }
type test1 = Expect<
  Equal<
    result1,
    { timestamp?: number } & {
      message: string;
      level: "info" | "warn" | "error";
    }
  >
>;

// Test case: Check OptionalizeTimestamp with an object containing timestamp, url, and status properties.
type result2 = OptionalizeTimestamp<{
  timestamp: Date;
  url: string;
  status: number;
}>;

// Expected type: { timestamp?: Date } & { url: string; status: number }
type test2 = Expect<
  Equal<result2, { timestamp?: Date } & { url: string; status: number }>
>;

