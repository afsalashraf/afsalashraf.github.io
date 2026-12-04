import aiSimplifiedLlm from '../../Documents/ai-simplified-llm.md?raw'
import aksNimLab from '../../Documents/aks-nim-llm-inference-on-azure.md?raw'
import azureAgentic from '../../Documents/azure-agentic-ai-platform.md?raw'
import multiCloudK8s from '../../Documents/multi-cloud-kubernetes-paas.md?raw'
import nvidiaCudaMoat from '../../Documents/nvidia-cuda-moat-and-semiconductor-stack.md?raw'
import nvidiaInference from '../../Documents/nvidia-inference-at-scale.md?raw'
import nimVsStack from '../../Documents/nvidia-nim-vs-vllm-vs-triton-vs-tensorrt-llm.md?raw'

export type TechDocument = {
  slug: string
  title: string
  type: string
  audience: string
  updated: string
  tags: string[]
  summary: string
  file: string
  markdown: string
}

export const documents: TechDocument[] = [
  {
    slug: 'between-ask-and-answer',
    title: 'Between Ask and Answer',
    type: 'Field notes',
    audience: 'Curious readers',
    updated: '2026-12-04',
    tags: ['LLM', 'Tokens', 'Weights', 'Attention', 'Inference'],
    summary:
      'A quiet walk from ask to answer — tokens, weights, attention, context window, temperature, and common mix-ups.',
    file: 'Documents/ai-simplified-llm.md',
    markdown: aiSimplifiedLlm,
  },
  {
    slug: 'nvidia-cuda-moat-and-semiconductor-stack',
    title: 'Why NVIDIA Still Leads AI Computing: CUDA, GPUs, and the Chip Supply Chain',
    type: 'Architecture deep-dive',
    audience: 'Cloud / AI Platform Architects',
    updated: '2026-11-23',
    tags: ['NVIDIA', 'CUDA', 'TSMC', 'ASML', 'Semiconductors', 'AI Infrastructure'],
    summary:
      'CUDA software bridge, GPU architecture, why the ecosystem is hard to replace, and where TSMC and ASML fit in the supply chain.',
    file: 'Documents/nvidia-cuda-moat-and-semiconductor-stack.md',
    markdown: nvidiaCudaMoat,
  },
  {
    slug: 'aks-nim-llm-inference-on-azure',
    title: 'Self-Host an LLM on AKS with NVIDIA GPUs — Reference',
    type: 'Platform reference',
    audience: 'Cloud / AI platform engineers',
    updated: '2026-11-21',
    tags: ['Azure', 'AKS', 'NVIDIA', 'NIM', 'GPU', 'Kubernetes'],
    summary:
      'Platform reference: NVIDIA stack on AKS, GPU/model fit, and plain-English guides to temperature, top_p, max_tokens, caches — with walkthrough and screenshots.',
    file: 'Documents/aks-nim-llm-inference-on-azure.md',
    markdown: aksNimLab,
  },
  {
    slug: 'nvidia-nim-vs-vllm-vs-triton-vs-tensorrt-llm',
    title: 'NVIDIA NIM vs vLLM vs Triton vs TensorRT-LLM',
    type: 'Deep-dive comparison',
    audience: 'Cloud / AI Platform Architects',
    updated: '2026-11-19',
    tags: ['NVIDIA', 'NIM', 'vLLM', 'Triton', 'TensorRT-LLM'],
    summary:
      'Architect guide to NIM, vLLM, Triton, and TensorRT-LLM — decision criteria, ops/SLOs, security, and when to choose each.',
    file: 'Documents/nvidia-nim-vs-vllm-vs-triton-vs-tensorrt-llm.md',
    markdown: nimVsStack,
  },
  {
    slug: 'azure-agentic-ai-platform',
    title: 'Azure Agentic AI Platform Reference',
    type: 'Architecture reference',
    audience: 'Platform / AI architects',
    updated: '2026-03-01',
    tags: ['Azure', 'Agentic AI', 'MLOps'],
    summary:
      'Production pattern for Agentic AI on Azure — landing zones, Foundry, tool governance, RAG, and operations.',
    file: 'Documents/azure-agentic-ai-platform.md',
    markdown: azureAgentic,
  },
  {
    slug: 'multi-cloud-kubernetes-paas',
    title: 'Multi-Cloud Kubernetes PaaS Reference',
    type: 'Platform playbook',
    audience: 'Cloud / platform engineering',
    updated: '2026-02-01',
    tags: ['Kubernetes', 'Azure', 'GCP'],
    summary:
      'Shared AKS and GKE PaaS patterns — GitOps, policy, golden paths, and observability across clouds.',
    file: 'Documents/multi-cloud-kubernetes-paas.md',
    markdown: multiCloudK8s,
  },
  {
    slug: 'nvidia-inference-at-scale',
    title: 'NVIDIA Inference at Enterprise Scale',
    type: 'Capacity & serving guide',
    audience: 'ML platform / SRE',
    updated: '2026-01-01',
    tags: ['NVIDIA', 'Inference', 'MLOps'],
    summary:
      'GPU capacity classes, Triton serving, and cost governance for high-throughput enterprise inference.',
    file: 'Documents/nvidia-inference-at-scale.md',
    markdown: nvidiaInference,
  },
]

export function getDocumentBySlug(slug: string): TechDocument | undefined {
  return documents.find((d) => d.slug === slug)
}
