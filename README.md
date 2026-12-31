# Protoface for OpenClaw

Use Protoface's OpenAI-compatible text API with OpenClaw. The provider includes DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, GLM-5.3 and GLM-5.3 Flash, with live model discovery and streaming chat.

## Install

Requires OpenClaw 2026.12.23 or newer and a [Protoface](https://www.protoface.com) API key.

To install a built package:

```sh
openclaw plugins install npm-pack:./protoface-team-openclaw-protoface-0.1.0.tgz
openclaw plugins enable protoface
openclaw models auth login --provider protoface --method api-key
openclaw models set protoface/deepseek/deepseek-v4.1-flash-1214
```

The API key can also be provided through `PROTOFACE_API_KEY`. Keep it in your environment or OpenClaw credential store.

## Models

| Model | OpenClaw model reference |
| --- | --- |
| DeepSeek V4.1 Flash 1214 | `protoface/deepseek/deepseek-v4.1-flash-1214` |
| Kimi K3.1 Pro | `protoface/moonshotai/kimi-k3.1-pro` |
| GLM-5.3 | `protoface/z-ai/glm-5.3` |
| GLM-5.3 Flash | `protoface/z-ai/glm-5.3-flash` |

The plugin uses `https://llm.protoface.com/v1`. Public model availability is refreshed from `/models`; the packaged catalog also supports offline model selection. Pricing is in USD per million tokens and may change. See the [current catalog](https://llm.protoface.com/v1/models) and [API guide](https://docs.protoface.com/guides/llm-inference).

## Try it

```sh
openclaw agent --local --agent main --message "Review this function and suggest a small fix."
```

The plugin uses OpenClaw's standard streaming chat and tool-calling support.

## Build

```sh
npm install
npm run build
npm pack --ignore-scripts
```

The package includes its compiled JavaScript entrypoint in `dist/index.js`.
