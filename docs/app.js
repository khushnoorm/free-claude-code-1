const providers = [
  { name: "NVIDIA NIM", url: "https://build.nvidia.com/settings/api-keys", type: "free", env: "NVIDIA_NIM_API_KEY", model: "nvidia_nim/nvidia/nemotron-3-super-120b-a12b" },
  { name: "OpenRouter", url: "https://openrouter.ai/keys", type: "free", env: "OPENROUTER_API_KEY", model: "open_router/openrouter/free" },
  { name: "Groq", url: "https://console.groq.com/keys", type: "free", env: "GROQ_API_KEY", model: "groq/llama-3.3-70b-versatile" },
  { name: "Google AI Studio (Gemini)", url: "https://aistudio.google.com/apikey", type: "free", env: "GEMINI_API_KEY", model: "gemini/models/gemini-3.1-flash-lite" },
  { name: "Cloudflare Workers AI", url: "https://developers.cloudflare.com/workers-ai/", type: "free", env: "CLOUDFLARE_API_TOKEN", model: "cloudflare/@cf/moonshotai/kimi-k2.6" },
  { name: "Cerebras Inference", url: "https://cloud.cerebras.ai/", type: "free", env: "CEREBRAS_API_KEY", model: "cerebras/gpt-oss-120b" },
  { name: "SambaNova", url: "https://cloud.sambanova.ai/apis", type: "free", env: "SAMBANOVA_API_KEY", model: "sambanova/Meta-Llama-3.3-70B-Instruct" },
  { name: "Kilo.ai", url: "https://kilo.ai", type: "free", env: "KILO_API_KEY", model: "kilo/kilo-auto/free" },
  { name: "Ollama", url: "https://ollama.com/", type: "local", env: "OLLAMA_BASE_URL", model: "ollama/<model-tag>" },
  { name: "LM Studio", url: "https://lmstudio.ai/", type: "local", env: "LM_STUDIO_BASE_URL", model: "lmstudio/<model-id>" },
  { name: "llama.cpp", url: "https://github.com/ggml-org/llama.cpp", type: "local", env: "LLAMACPP_BASE_URL", model: "llamacpp/<model-id>" },
  { name: "DeepSeek", url: "https://platform.deepseek.com/api_keys", type: "cloud", env: "DEEPSEEK_API_KEY", model: "deepseek/deepseek-chat" },
  { name: "Mistral Codestral", url: "https://console.mistral.ai/", type: "cloud", env: "CODESTRAL_API_KEY", model: "mistral_codestral/codestral-latest" },
  { name: "OpenAI API", url: "https://platform.openai.com/api-keys", type: "cloud", env: "OPENAI_API_KEY", model: "openai_api/gpt-5.6-sol" },
  { name: "Anthropic", url: "https://platform.claude.com/settings/keys", type: "cloud", env: "ANTHROPIC_API_KEY", model: "anthropic/<model-id>" },
  { name: "xAI (Grok)", url: "https://console.x.ai/team/default/api-keys", type: "cloud", env: "XAI_API_KEY", model: "xai/grok-4.5" },
  { name: "Together AI", url: "https://api.together.ai/settings/api-keys", type: "cloud", env: "TOGETHER_API_KEY", model: "together/zai-org/GLM-5.2" },
  { name: "Hugging Face", url: "https://huggingface.co/settings/tokens", type: "free", env: "HUGGINGFACE_API_KEY", model: "huggingface/Qwen/Qwen3-Coder-480B-A35B-Instruct:fastest" },
];

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("fcc-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("fcc-theme", next);
});

document.querySelectorAll("[data-tab-group]").forEach((group) => {
  const groupName = group.getAttribute("data-tab-group");
  const tabs = group.querySelectorAll("[data-tab]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      document
        .querySelectorAll(`[data-panel-group="${groupName}"]`)
        .forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
        });
    });
  });
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const code = btn.parentElement?.querySelector("code")?.textContent || "";
    try {
      await navigator.clipboard.writeText(code);
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    } catch {
      btn.textContent = "Copy failed";
    }
  });
});

const tbody = document.getElementById("provider-tbody");
const searchInput = document.getElementById("provider-search");
const filterButtons = document.querySelectorAll("[data-filter]");
let activeFilter = "all";

function typeBadge(type) {
  if (type === "free") return '<span class="tag tag-free">Free Tier</span>';
  if (type === "local") return '<span class="tag tag-local">Local</span>';
  return '<span class="tag tag-cloud">Cloud / Paid</span>';
}

function renderProviders() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  const rows = providers.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.type === activeFilter;
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.env.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  if (!tbody) return;
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--muted);">No matching providers found.</td></tr>';
    return;
  }

  tbody.innerHTML = rows
    .map(
      (p) => `
      <tr>
        <td><a href="${p.url}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:600;">${p.name}</a></td>
        <td>${typeBadge(p.type)}</td>
        <td><code>${p.env}</code></td>
        <td><code>${p.model}</code></td>
      </tr>`
    )
    .join("");
}

searchInput?.addEventListener("input", renderProviders);
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.getAttribute("data-filter") || "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderProviders();
  });
});

renderProviders();
