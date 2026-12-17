import type { BlogPost } from "@/lib/cms";

// Curated discovery links; the article copy and images remain CMS-owned.
export const relatedBlogMap: Readonly<Record<string, readonly string[]>> = {
  "jewellery-retail-intelligence": ["ai-cctv-security", "retail-computer-vision-analytics"],
  "restaurant-intelligence": ["ai-cctv-security", "retail-computer-vision-analytics", "edge-ai-architecture-and-deployment"],
  "services": [
    "ai-visual-quality-inspection",
    "ai-cctv-security",
    "enterprise-ai-agents"
  ],
  "ai-smart-security": [
    "ai-cctv-security",
    "computer-vision-feasibility-quality-inspection",
    "industrial-iot-edge-monitoring"
  ],
  "custom-ai-ml": [
    "ai-visual-quality-inspection",
    "retail-computer-vision-analytics",
    "how-to-deploy-ai-in-business"
  ],
  "private-ai-assistants": [
    "private-ai",
    "enterprise-rag-private-ai-approved-knowledge",
    "healthcare-ai-document-workflows"
  ],
  "agentic-automation": [
    "enterprise-ai-agents",
    "governed-ai-agent-workflows"
  ],
  "iot-edge-ai": [
    "industrial-iot-edge-monitoring",
    "edge-ai-architecture-and-deployment"
  ],
  "biometric-intelligence": [
    "workforce-biometric-attendance"
  ],
  "research-development": [
    "computer-vision-feasibility-quality-inspection",
    "how-to-deploy-ai-in-business"
  ],
  "web-mobile-products": [
    "how-to-deploy-ai-in-business"
  ]
};

export const relatedBlogIntros: Readonly<Record<string, string>> = {
  "jewellery-retail-intelligence": "Explore camera-based retail measurement and AI CCTV pilot design.",
  "restaurant-intelligence": "Explore video analytics, aggregate customer movement and edge deployment considerations.",
  "services": "Practical engineering guides to AI implementation, computer vision and workflow automation.",
  "ai-smart-security": "Explore AI CCTV pilots, computer-vision evaluation and edge monitoring in real operating environments.",
  "custom-ai-ml": "Explore defect detection, retail analytics and the steps toward a production AI deployment.",
  "private-ai-assistants": "Explore secure knowledge assistants, enterprise retrieval architecture and reviewed document workflows.",
  "agentic-automation": "Explore AI agent orchestration, tool permissions and accountable human oversight.",
  "iot-edge-ai": "Explore reliable sensor monitoring and compare edge, cloud and hybrid AI architectures.",
  "biometric-intelligence": "Explore attendance verification, liveness limitations, privacy and accessible fallback workflows.",
  "research-development": "Explore feasibility decisions, evaluation criteria and controlled AI deployment.",
  "web-mobile-products": "Explore practical AI application deployment, evaluation, integration and operational ownership."
};

export function hasRelatedBlogs(pageSlug: string): boolean {
  return Object.hasOwn(relatedBlogMap, pageSlug);
}

export function relatedBlogSlugs(pageSlug: string): readonly string[] {
  return hasRelatedBlogs(pageSlug) ? relatedBlogMap[pageSlug] : [];
}

// Call with the same published, editorially resolved records used by /blog.
// Do not fill missing matches with unrelated or unpublished content.
export function selectRelatedBlogs(pageSlug: string, posts: readonly BlogPost[]): BlogPost[] {
  const bySlug = new Map<string, BlogPost>();
  for (const post of posts) {
    if (post.status === "published" && !bySlug.has(post.slug)) bySlug.set(post.slug, post);
  }
  const result: BlogPost[] = [];
  for (const slug of new Set(relatedBlogSlugs(pageSlug))) {
    const post = bySlug.get(slug);
    if (post) result.push(post);
  }
  return result;
}
