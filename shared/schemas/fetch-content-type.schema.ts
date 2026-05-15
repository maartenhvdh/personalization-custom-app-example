import { z } from "zod";

export const fetchContentTypeRequestSchema = z.object({
  environmentId: z.string(),
  typeId: z.string(),
  managementApiKey: z.string().optional(),
});

export type FetchContentTypeRequest = z.infer<typeof fetchContentTypeRequestSchema>;
