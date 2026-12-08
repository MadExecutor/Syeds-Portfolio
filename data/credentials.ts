import records from "@/data/credentials.json";

export type CredentialCategory = "certification" | "badge" | "achievement";

export type Credential = {
  id: string;
  category: CredentialCategory;
  title: string;
  issuer: string;
  description?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
};

export const credentials = records as Credential[];
