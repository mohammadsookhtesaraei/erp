
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,/* one minutes is fresh default is zero */
            refetchOnWindowFocus: false,
             gcTime:1000 * 60 * 60 * 60,/* 24 ours in cache  default is 5 minutes*/
             retry: false /* default is 3 but is to much for 403 and 404 */,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
