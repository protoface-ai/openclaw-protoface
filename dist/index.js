// src/index.js
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { createProviderConnectionPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";

// openclaw.plugin.json
var openclaw_plugin_default = {
  id: "protoface",
  name: "Protoface",
  description: "Use Protoface text models in OpenClaw.",
  categories: [
    "models"
  ],
  activation: {
    onStartup: false
  },
  providers: [
    "protoface"
  ],
  providerNames: {
    protoface: "Protoface"
  },
  providerEndpoints: [
    {
      endpointClass: "protoface",
      hosts: [
        "llm.protoface.com"
      ],
      baseUrls: [
        "https://llm.protoface.com/v1"
      ]
    }
  ],
  setup: {
    providers: [
      {
        id: "protoface",
        envVars: [
          "PROTOFACE_API_KEY"
        ]
      }
    ]
  },
  providerAuthChoices: [
    {
      provider: "protoface",
      method: "api-key",
      choiceId: "protoface-api-key",
      choiceLabel: "Protoface API key",
      choiceHint: "API key from your Protoface dashboard",
      groupId: "protoface",
      groupLabel: "Protoface",
      optionKey: "protofaceApiKey",
      cliFlag: "--protoface-api-key",
      cliOption: "--protoface-api-key <key>",
      cliDescription: "Protoface API key"
    }
  ],
  modelCatalog: {
    providers: {
      protoface: {
        baseUrl: "https://llm.protoface.com/v1",
        api: "openai-completions",
        defaultModel: "deepseek/deepseek-v4.1-flash-1214",
        models: [
          {
            id: "deepseek/deepseek-v4.1-flash-1214",
            name: "DeepSeek V4.1 Flash 1214",
            reasoning: true,
            input: [
              "text",
              "image"
            ],
            contextWindow: 1048576,
            maxTokens: 1048576,
            cost: {
              input: 0.044,
              output: 0.22,
              cacheRead: 12e-4,
              cacheWrite: 0
            },
            compat: {
              supportsTools: true
            }
          },
          {
            id: "moonshotai/kimi-k3.1-pro",
            name: "Kimi K3.1 Pro",
            reasoning: true,
            input: [
              "text",
              "image"
            ],
            contextWindow: 1048576,
            maxTokens: 131072,
            cost: {
              input: 2,
              output: 10,
              cacheRead: 0.2,
              cacheWrite: 0
            },
            compat: {
              supportsTools: true
            }
          },
          {
            id: "z-ai/glm-5.3",
            name: "GLM-5.3",
            reasoning: true,
            input: [
              "text"
            ],
            contextWindow: 1048576,
            maxTokens: 1048576,
            cost: {
              input: 0.9,
              output: 4,
              cacheRead: 0.2,
              cacheWrite: 0
            },
            compat: {
              supportsTools: true
            }
          },
          {
            id: "z-ai/glm-5.3-flash",
            name: "GLM-5.3 Flash",
            reasoning: true,
            input: [
              "text",
              "image"
            ],
            contextWindow: 1048576,
            maxTokens: 196608,
            cost: {
              input: 0.15,
              output: 0.5,
              cacheRead: 0.03,
              cacheWrite: 0
            },
            compat: {
              supportsTools: true
            }
          }
        ]
      }
    },
    discovery: {
      protoface: "refreshable"
    }
  },
  recommendedPrompts: [
    "Use Protoface DeepSeek V4.1 Flash to review this code and suggest a small fix."
  ],
  configSchema: {
    type: "object",
    additionalProperties: false,
    properties: {}
  }
};

// src/index.js
var catalog = openclaw_plugin_default.modelCatalog.providers.protoface;
var { applyConfig } = createProviderConnectionPresetAppliers({
  primaryModelRef: `protoface/${catalog.defaultModel}`,
  resolveParams: () => ({
    providerId: "protoface",
    baseUrl: catalog.baseUrl,
    api: catalog.api,
    catalogModels: () => catalog.models
  })
});
var index_default = defineSingleProviderPluginEntry({
  id: "protoface",
  name: "Protoface",
  description: "Protoface text model provider",
  manifest: openclaw_plugin_default,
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
          requireBaseUrl: catalog.baseUrl
        },
        acceptUnknownModel: () => false
      }
    }
  }
});
export {
  index_default as default
};
