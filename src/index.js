import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { createProviderConnectionPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";
import manifest from "../openclaw.plugin.json" with { type: "json" };

const catalog = manifest.modelCatalog.providers.protoface;
const { applyConfig } = createProviderConnectionPresetAppliers({
  primaryModelRef: `protoface/${catalog.defaultModel}`,
  resolveParams: () => ({
    providerId: "protoface",
    baseUrl: catalog.baseUrl,
    api: catalog.api,
    catalogModels: () => catalog.models,
  }),
});

export default defineSingleProviderPluginEntry({
  id: "protoface",
  name: "Protoface",
  description: "Protoface text model provider",
  manifest,
  provider: {
    label: "Protoface",
    docsPath: "https://docs.protoface.com/guides/llm-inference",
    envVars: ["PROTOFACE_API_KEY"],
    preserveLiteralProviderPrefix: true,
    manifestAuth: { applyConfig },
    catalog: {
      liveModelDiscovery: {
        authentication: "none",
        endpointUrl: {
          url: `${catalog.baseUrl}/models`,
          requireBaseUrl: catalog.baseUrl,
        },
        acceptUnknownModel: () => false,
      },
    },
  },
});
