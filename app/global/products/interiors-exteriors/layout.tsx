import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
    title: 'Interior & Exterior Design Software | Zlendo Realty',
    description: 'Design unified interiors, exterior facades, and region-aware landscapes in 3D. Preview lighting and materials with a 14-day free trial.',
    path: '/products/interiors-exteriors',
    ogImage: {
        url: 'https://zlendorealty.com/images/products/interiors-exteriors.webp',
        width: 2000,
        height: 1327,
        alt: 'Zlendo Realty Interior & Exterior Design Software – Unified 3D Residence Preview',
        type: 'image/webp',
    },
});

export default function InteriorsExteriorsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
