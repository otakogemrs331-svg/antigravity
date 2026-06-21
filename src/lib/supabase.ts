import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if credentials are set and not placeholder values
const isConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== "https://your-project-ref.supabase.co" &&
  supabaseAnonKey !== "your-supabase-anonymous-api-key-here"
);

/**
 * Creates a recursive mock proxy client.
 * This proxy acts as a dummy Supabase client that handles infinite method chaining
 * (e.g. `supabase.from('products').select('*').order('created_at').eq('id', 1)`)
 * and resolves as a Promise to a standard empty response { data: [], error: null }
 * rather than crashing or throwing errors during build-time page generation.
 */
const createMockClient = (): any => {
  const handler: ProxyHandler<any> = {
    get(target, prop, receiver) {
      // Intercept promise resolution (when the proxy is awaited)
      if (prop === "then") {
        return (resolve: any) =>
          resolve({
            data: [],
            error: null,
            count: 0,
            status: 200,
            statusText: "Mocked Success",
          });
      }

      // Return a callable noop to support chained functions like .from(), .select(), etc.
      const noop = (...args: any[]) => {
        // Return a proxy that can be further chained or awaited
        return new Proxy(() => {}, handler);
      };

      // Allow the noop function to also act as a promise if awaited directly
      Object.assign(noop, {
        then: (resolve: any) =>
          resolve({
            data: [],
            error: null,
            count: 0,
            status: 200,
            statusText: "Mocked Success",
          }),
        catch: (reject: any) => {},
      });

      return new Proxy(noop, handler);
    },
  };

  return new Proxy({}, handler);
};

// Instantiate the actual Supabase client, or fall back to the safe mock client
export const supabase = isConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : (() => {
      // Warning omitted for production safety
      return createMockClient();
    })();
