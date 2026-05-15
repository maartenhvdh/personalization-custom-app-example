import { useSuspenseQuery } from "@tanstack/react-query";
import { queryKeys } from "../constants/queryKeys.ts";
import { useConfig } from "../contexts/ConfigContext.tsx";
import { fetchLanguage } from "../services/api.ts";

export const useLanguage = (environmentId: string, languageId: string) => {
  const { managementApiKey } = useConfig();

  const { data } = useSuspenseQuery({
    queryKey: queryKeys.language(environmentId, languageId),
    queryFn: async () => {
      const result = await fetchLanguage(environmentId, languageId, managementApiKey);
      if (result.error || !result.data) {
        throw new Error(result.error ?? "Failed to fetch language");
      }
      return result.data;
    },
  });

  return { language: data };
};
