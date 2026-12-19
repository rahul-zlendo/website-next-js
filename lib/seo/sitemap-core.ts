import { readClient } from '@/lib/sanity/client';
import { blogPostsSitemapQuery } from '@/lib/sanity/queries';
import { API_BASE_URL, DEFAULT_API_TOKEN } from '@/lib/config/env';
import { encryptProjectId } from '@/lib/utils/encryptionUtils';

function parseSafeDate(dateString: string | undefined | null): Date | undefined {
  if (!dateString) return undefined;
  const parsed = new Date(dateString);
  return isNaN(parsed.getTime()) || parsed.getTime() > Date.now() ? undefined : parsed;
}

const BASE_URL = 'https://zlendorealty.com';

type SitemapItem = { url: string; lastModified?: Date; changeFrequency: string; priority: number };

// Significant code-rendered content changes. Update only affected pages when
// their content changes; the dates become public with that code's deployment.
const codeContentDates: Record<'global' | 'india', Record<string, string>> = {
  global: { '': '2026-10-07', '/products/smart-wizard': '2026-10-10' },
  india: { '': '2026-10-09', '/products/floor-planner': '2026-10-09', '/products/smart-wizard': '2026-10-10' },
};

// The same published singletons supply these marketing pages in both regions.
// Never use draft edits or sitemap request time to signal a content change.
const marketingDatesQuery = `[
  {"path": "", "updatedAt": *[_type == "homePage" && _id == "singleton-homePage" && !(_id in path("drafts.**"))][0]._updatedAt},
  {"path": "/products/floor-planner", "updatedAt": *[_type == "floorPlannerPage" && _id in ["floorPlannerPage", "singleton-floorPlannerPage"] && !(_id in path("drafts.**"))][0]._updatedAt},
  {"path": "/products/2d-to-3d", "updatedAt": *[_type == "twoDTo3DPage" && !(_id in path("drafts.**"))][0]._updatedAt},
  {"path": "/products/room-styler", "updatedAt": *[_type == "roomStylerPage" && !(_id in path("drafts.**"))][0]._updatedAt}
]`;

const routes = [
  // Core pages
  { path: '', priority: 1.0, changeFrequency: 'daily' as const },
  { path: '/individuals', priority: 0.9, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/business', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/plans', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/partners', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/about-us', priority: 0.7, changeFrequency: 'monthly' as const },

  // Industries pages
  { path: '/industries/real-estate', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/industries/architecture', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/industries/interior-designer', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/industries/builders-and-contractors', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/industries/real-estate-professionals', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },

  // Solutions pages
  { path: '/solutions/ai-home-design-for-homeowners', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },

  // Product pages
  { path: '/products', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/products/floor-planner', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/products/kids-room-layouts', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/products/bathroom-design-tool', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/products/cost-estimator', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/interiors-exteriors', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/virtual-walkthrough', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/realistic-renders', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/2d-to-3d', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/products/vastu', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/room-styler', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/products/vr-studio', priority: 0.9, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/products/api-suite', priority: 0.8, changeFrequency: 'weekly' as const },

  // Smart planning service
  { path: '/products/smart-wizard', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/products/smart-plan-approval-tn', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },

  // Template pages
  { path: '/viewalltemplates', priority: 0.8, changeFrequency: 'daily' as const },

  // Use case pages
  { path: '/use-cases', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/use-case/home-remodeling', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/use-case/interior-design', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/use-case/vastu-optimization', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/use-case/new-home-building', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },

  // Business use cases
  { path: '/business/commercial-spaces', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/business/builder-and-promoter', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/business/nri-remote-planning', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/business/developer-solutions', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },

  // Service pages
  { path: '/services/floor-plan-design', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/services/floor-plan-design/consultation', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/services/interior-design', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/services/interior-design/consultation', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/services/2d-to-3d', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/services/2d-to-3d/consultation', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/services/vastu-consultation', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/services/vastu-consultation/consultation', priority: 0.7, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/services/virtual-walkthrough', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/services/virtual-walkthrough/consultation', priority: 0.7, changeFrequency: 'monthly' as const },

  // Landing / Campaign pages
  { path: '/home-design/telangana', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/home-design/karnataka', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/home-design/kerala', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/home-design/tamil-nadu', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/vastu-campaign', priority: 0.8, changeFrequency: 'weekly' as const, isIndiaOnly: true },
  { path: '/register', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/tutorials', priority: 0.7, changeFrequency: 'weekly' as const },

  // Events pages (Locale-neutral)
  { path: '/events', priority: 0.9, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/events/on-demand', priority: 0.8, changeFrequency: 'weekly' as const, isGlobal: true },
  { path: '/events/register', priority: 0.7, changeFrequency: 'monthly' as const, isGlobal: true },

  // College learning pages
  { path: '/colleges/partnerships', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/colleges/workshops', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/colleges/certifications', priority: 0.8, changeFrequency: 'monthly' as const },

  // Policy pages
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/terms-of-service', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/cookie-policy', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/dpa', priority: 0.3, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/general-terms', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/nda-customers', priority: 0.3, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/nda-vendors', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/refund-policy', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/sla', priority: 0.3, changeFrequency: 'monthly' as const },
  { path: '/community-guidelines', priority: 0.3, changeFrequency: 'monthly' as const },

  // Compare pages
  { path: '/compare', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-foyr-neo', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-roomsketcher', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-coohom', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-planner5d', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-sketchup', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-maket', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/zlendo-realty-vs-snaptrude', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/best-foyr-neo-alternatives', priority: 0.8, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/best-roomsketcher-alternatives', priority: 0.8, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/best-ai-floor-plan-software', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/best-2d-to-3d-floor-plan-converter', priority: 0.9, changeFrequency: 'monthly' as const, isGlobal: true },
  { path: '/compare/coohom-vs-maket-vs-snaptrude', priority: 0.8, changeFrequency: 'monthly' as const, isGlobal: true },

  // Guide pages
  { path: '/guides/vastu-design-software', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/guides/how-to-create-floor-plan-online', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/guides/9d-visualization', priority: 0.8, changeFrequency: 'monthly' as const },

  // Segment pages (India only)
  { path: '/for/interior-designers', priority: 0.9, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/for/architects', priority: 0.9, changeFrequency: 'monthly' as const, isIndiaOnly: true },
  { path: '/for/vastu-consultants', priority: 0.8, changeFrequency: 'monthly' as const, isIndiaOnly: true },
];

export async function getSitemapData(region: 'global' | 'india') {
  const urls: SitemapItem[] = [];
  const contentDates = new Map<string, Date>();
  try {
    const documents = await readClient.fetch<Array<{ path: string; updatedAt?: string }>>(marketingDatesQuery);
    for (const document of documents) {
      const date = parseSafeDate(document.updatedAt);
      const current = contentDates.get(document.path);
      if (date && (!current || date > current)) contentDates.set(document.path, date);
    }
  } catch (err) {
    console.error('Sitemap: Failed to fetch published marketing dates', err);
  }
  for (const [path, value] of Object.entries(codeContentDates[region])) {
    const date = parseSafeDate(value);
    const current = contentDates.get(path);
    if (date && (!current || date > current)) contentDates.set(path, date);
  }

  // Generate static routes
  for (const route of routes as any[]) {
    if (region === 'global') {
      if (route.isIndiaOnly) continue; // Skip strict India-only pages for global
      urls.push({
        url: `${BASE_URL}${route.path}`,
        lastModified: contentDates.get(route.path),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    } else if (region === 'india') {
      if (route.isGlobal) continue; // Skip strict Global-only pages for india
      urls.push({
        url: `${BASE_URL}/in${route.path}`,
        lastModified: contentDates.get(route.path),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }
  }

  // Fetch templates logic
  try {
    const res = await fetch(`${API_BASE_URL}/TemplateMaster/GetAllActiveTemplate?RegionId=0`, {
      method: 'GET',
      headers: {
        'zrealtyserviceapikey': DEFAULT_API_TOKEN,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 3600 }
    });

    if (res.ok) {
      const data = await res.json();
      const templates = data.templateList || [];
      for (const template of templates) {
        if (template && template.template_Id) {
          const encryptedId = encryptProjectId(template.template_Id);
          const templateLastMod = parseSafeDate(template.updatedOn);

          if (region === 'global') {
            urls.push({
              url: `${BASE_URL}/template-detail?templateId=${encryptedId}`,
              lastModified: templateLastMod,
              changeFrequency: 'weekly',
              priority: 0.8,
            });
          } else if (region === 'india') {
            urls.push({
              url: `${BASE_URL}/in/template-detail?templateId=${encryptedId}`,
              lastModified: templateLastMod,
              changeFrequency: 'weekly',
              priority: 0.8,
            });
          }
        }
      }
    }
  } catch (err) {
    console.error("Sitemap: Failed to fetch templates for sitemap generation", err);
  }

  // Blog and Campaign routes
  if (region === 'global') {
    const blogIndexItem: SitemapItem = {
      url: `${BASE_URL}/blog`,
      changeFrequency: 'daily',
      priority: 0.8,
    };
    urls.push(blogIndexItem);
    urls.push({
      url: `${BASE_URL}/design-battle`,
      changeFrequency: 'weekly',
      priority: 0.8,
    });

    // Blog items 
    try {
      const posts = await readClient.fetch<{ slug: string; publishedAt?: string; updatedAt?: string }[]>(blogPostsSitemapQuery);
      for (const post of posts) {
        const postDate = parseSafeDate(post.updatedAt) ?? parseSafeDate(post.publishedAt);
        if (postDate && (!blogIndexItem.lastModified || postDate > blogIndexItem.lastModified)) {
          blogIndexItem.lastModified = postDate;
        }
        urls.push({
          url: `${BASE_URL}/blog/${post.slug}`,
          lastModified: postDate,
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      }
    } catch (err) {
      console.error('Sitemap: Failed to fetch blog posts from Sanity', err);
    }
  }

  return urls;
}

export function generateSitemapXML(items: SitemapItem[]) {
  const urlEntries = items.map(item => `  <url>
    <loc>${item.url}</loc>
    ${item.lastModified ? `<lastmod>${item.lastModified.toISOString()}</lastmod>` : ''}
    <changefreq>${item.changeFrequency}</changefreq>
    <priority>${item.priority}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}
