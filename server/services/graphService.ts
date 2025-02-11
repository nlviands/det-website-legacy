
import { Client } from "@microsoft/microsoft-graph-client";
import { TokenCredentialAuthenticationProvider } from "@microsoft/microsoft-graph-client/authProviders/azureTokenCredentials";
import { ClientSecretCredential } from "@azure/identity";

export class GraphService {
  private client: Client;

  constructor() {
    const credential = new ClientSecretCredential(
      process.env.AZURE_TENANT_ID!,
      process.env.AZURE_CLIENT_ID!,
      process.env.AZURE_CLIENT_SECRET!
    );

    const authProvider = new TokenCredentialAuthenticationProvider(credential, {
      scopes: ['https://graph.microsoft.com/.default']
    });

    this.client = Client.initWithMiddleware({
      authProvider,
    });
  }

  async getUsers() {
    try {
      const users = await this.client
        .api('/users')
        .select('id,displayName,mail,jobTitle,department')
        .get();
      return users.value;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }
}

export const graphService = new GraphService();
