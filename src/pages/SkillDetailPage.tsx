import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductDetail } from '../components/ProductDetail';
import { useSkills } from '../context/SkillsContext';
import { usePageMeta } from '../utils/seo';

interface SkillDetailPageProps {
  fixedSlug?: string;
}

export function SkillDetailPage({ fixedSlug }: SkillDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { getSkillBySlug } = useSkills();
  const resolvedSlug = fixedSlug ?? slug ?? '';
  const product = getSkillBySlug(resolvedSlug);

  usePageMeta({
    title: product
      ? `${product.cardTitle} – ₹${product.price} | Priyank Creates`
      : 'Skill Not Found | Priyank Creates',
    description:
      product?.shortDescription ??
      'Explore AI-powered video creation skills for ₹99 at Priyank Creates.',
  });

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Skill Not Found</h1>
        <p className="mt-3 text-sm text-[#94A3B8]">
          The digital skill you requested could not be found. Browse our three official skills
          below.
        </p>
        <Link
          to="/skills"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Explore All Skills
        </Link>
      </div>
    );
  }

  return <ProductDetail product={product} />;
}
