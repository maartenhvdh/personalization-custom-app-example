import { ManagementClient } from "@kontent-ai/management-sdk";

export const createManagementClient = (environmentId: string, apiKey?: string): ManagementClient => {
  const resolvedApiKey = apiKey ?? process.env.KONTENT_MANAGEMENT_API_KEY;

  if (!resolvedApiKey) {
    throw new Error(
      "Management API key is not configured. Set KONTENT_MANAGEMENT_API_KEY in environment variables or provide it via custom app config.",
    );
  }

  return new ManagementClient({
    environmentId,
    apiKey: resolvedApiKey,
  });
};

export const tryCreateNewVersion = async (
  client: ManagementClient,
  itemId: string,
  languageId: string,
): Promise<void> => {
  await client
    .createNewVersionOfLanguageVariant()
    .byItemId(itemId)
    .byLanguageId(languageId)
    .toPromise()
    .catch(() => {});
};
