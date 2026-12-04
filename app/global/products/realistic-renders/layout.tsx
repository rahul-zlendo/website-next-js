import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
    title: 'Photorealistic 3D Renders & Visualization | Zlendo Realty',
    description: 'Generate photorealistic 1080p, 4K, and 8K architectural renders in the cloud with Zlendo Realty. No high-end GPU or complex software required.',
    path: '/products/realistic-renders',
    ogImage: {
        url: 'https://zlendorealty.com/images/products/luxury-modern-interior.webp',
        width: 2400,
        height: 1600,
        alt: 'Zlendo Realty Realistic Renders – Photorealistic 3D Architectural Visualization',
        type: 'image/webp',
    },
});

export default function RealisticRendersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
