import type { Metadata } from 'next';
import VirtualWalkthroughClient from '../../../[country]/products/virtual-walkthrough/VirtualWalkthroughClient';
import { client } from '@/lib/sanity/client';
import { virtualWalkthroughPageQuery } from '@/lib/sanity/queries';
import JsonLd from '@/components/common/JsonLd';
import { createPageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(virtualWalkthroughPageQuery);

  return createPageMetadata({
    title: data?.seoTitle || `Professional 360° Virtual Walkthroughs | Zlendo Realty`,
    description:
      data?.seoDescription ||
      `Create interactive 360° virtual walkthroughs, WebGL 3D free-walk previews, and shareable client tour links in your browser. Start a free trial.`,
    path: '/products/virtual-walkthrough',
    ogImage: {
      url: 'https://zlendorealty.com/assets/virtual-walkthrough/hero-walkthrough.webp',
      width: 1200,
      height: 800,
      alt: 'Zlendo Realty 360° Virtual Walkthroughs – Interactive Tour Preview',
      type: 'image/webp',
    },
  });
}

export default async function GlobalVirtualWalkthroughPage() {
  const cms = await client.fetch(virtualWalkthroughPageQuery);
  const country = 'global';

  const resolvedFaqs = cms?.faqs?.map((f: any) => ({
    q: f.question,
    a: f.answer
  })) || [
      {
        q: 'What is the difference between 360° hotspot tours, free-walk 3D, video, and VR?',
        a: 'Zlendo Realty supports four distinct walkthrough outputs: (1) 360° Panorama Hotspots let clients click room-to-room nodes in any browser; (2) Interactive 3D Free-Walk (WebGL) lets you move freely inside the 3D editor; (3) Guided Video Tours export MP4 flythroughs on paid plans; and (4) Headset VR opens published links in WebXR-compatible headsets like Meta Quest.'
      },
      {
        q: 'How do I create and share a virtual tour?',
        a: 'Start with a 3D project in Zlendo Realty’s Floor Planner (or convert a 2D plan), place or auto-arrange 360° camera nodes per room, generate the tour in the cloud (~30–90 seconds per node), and publish a private shareable link with optional viewer access controls.'
      },
      {
        q: 'Do published tours update automatically when I edit my design?',
        a: 'Live 3D workspace previews update immediately as you edit walls or furniture. Published 360° panorama tours require clicking Republish so updated camera nodes re-render cleanly—your shareable link can be refreshed or revoked at any time.'
      },
      {
        q: 'What is included in the free trial, and what are the plan limits?',
        a: 'The free trial includes interactive 3D walkthrough previews and 1 active project with no credit card required. Shareable client 360° tour links, 4K/8K panorama exports, and MP4 flythroughs require an active paid plan starting at $19/month (see /plans).'
      }
    ];

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: cms?.faqTitle || '360° Virtual Walkthrough FAQs',
    mainEntity: resolvedFaqs.map((faq: any) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  const softwareApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zlendo Realty Virtual Walkthrough',
    applicationCategory: 'DesignApplication',
    applicationSubCategory: 'Virtual Reality Architectural Visualization Software',
    operatingSystem: 'Web',
    url: 'https://zlendorealty.com/products/virtual-walkthrough',
    description:
      'Web-based 360° virtual walkthrough and 3D property tour software supporting hotspot panoramas, WebGL free-walk previews, MP4 flythroughs, and WebXR headset viewing.',
    image: 'https://zlendorealty.com/assets/virtual-walkthrough/hero-walkthrough.webp',
    softwareVersion: '1.0',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description:
        'free trial with interactive 3D walkthrough previews and 1 active project (no credit card required). Paid plans with shareable 360° client links, 4K/8K exports, and MP4 flythroughs start at $19/mo (see /plans).'
    },
    creator: {
      '@type': 'Organization',
      name: 'Zlendo Realty',
      url: 'https://zlendorealty.com'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Zlendo Realty',
      url: 'https://zlendorealty.com'
    },
    featureList: [
      '360-degree panorama hotspot tours',
      'Interactive WebGL 3D free-walk preview',
      'Guided MP4 video flythrough export',
      'WebXR headset VR compatibility',
      'Automated room camera placement',
      'Shareable client tour links with access controls'
    ]
  };

  return (
    <>
      <JsonLd schema={softwareApplicationSchema} />
      <JsonLd schema={faqSchema} />
      <VirtualWalkthroughClient cms={cms} resolvedFaqs={resolvedFaqs} country={country} />
    </>
  );
}
