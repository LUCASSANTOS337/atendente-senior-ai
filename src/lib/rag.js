import { supabase } from "./supabase";

export async function searchKnowledge(
  embedding,
  tenant = "ASFEB",
  topK = 8
) {
  const { data, error } = await supabase.rpc(
    "match_documents",
    {
      query_embedding: embedding,
      match_count: topK,
      tenant_filter: tenant
    }
  );

  if (error) {
    console.error(error);
    throw error;
  }

  return data || [];
}
