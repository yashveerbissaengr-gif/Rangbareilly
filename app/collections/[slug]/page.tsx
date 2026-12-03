import type { Metadata } from "next";
import { getCollection, getProducts } from "@/lib/shopify";
import { ProductCard } from "@/components/product/ProductCard";
import { Footer } from "@/components/layout/Footer";
import {
  CATEGORIES,
  filterByCategory,
  filterByPriceTier,
  normalizeCategorySlug,
  normalizePriceSlug,
} from "@/lib/product-filters";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonical = normalizeCategorySlug(slug);
  if (canonical && CATEGORIES[canonical]) {
    return {
      title: `${CATEGORIES[canonical].title} | Rangbareilly`,
      description: CATEGORIES[canonical].description,
    };
  }
  const price = normalizePriceSlug(slug);
  if (price !== null) {
    return {
      title: `Under ${price} | Rangbareilly`,
      description: `Shop beautiful artificial jewelry under ₹${price}.`,
    };
  }
  const title = slug === "all" ? "All Products" : slug.replace(/-/g, " ").toUpperCase();
  return {
    title: `${title} | Rangbareilly`,
    description: `Shop our exclusive ${title} collection at Rangbareilly.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const all = await getProducts();

  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let title = slug.replace(/-/g, " ").toUpperCase();
  let description: string | undefined;

  const canonical = normalizeCategorySlug(slug);
  const price = normalizePriceSlug(slug);

  if (canonical && CATEGORIES[canonical]) {
    // 1. Category tab (Rings, Bag Charms, Stainless Steel, Earrings, Bracelets, Necklace, Arm Cuffs)
    const { filtered } = filterByCategory(all, canonical);
    products = filtered;
    title = CATEGORIES[canonical].title;
    description = CATEGORIES[canonical].description;
  } else if (price !== null) {
    // 2. Price tab (under-199, under-299, under-399, under-499)
    products = filterByPriceTier(all, price);
    title = `Under ${price}`;
    description = `Shop exquisite jewellery under ₹${price}.`;
  } else if (slug === "all") {
    products = all;
    title = "All Products";
    description = "Discover our complete collection of everyday elegance.";
  } else if (slug === "hot-selling") {
    products = all.filter((p) => p.isBestSeller);
    title = "Hot Selling";
    description = "Trending favourites and customer top picks.";
  } else if (slug === "new") {
    products = all.slice(0, 10);
    title = "New Arrivals";
    description = "Freshly launched designs and latest handcrafted pieces.";
  } else {
    // Check Shopify collection
    try {
      products = await getCollection(slug);
    } catch {
      products = [];
    }
  }

  return (
    <>
      <div className="container mx-auto px-4 py-16 min-h-screen">
        <h1 className="text-4xl font-accent text-center text-gray-800 mb-3 capitalize">
          {title}
        </h1>
        {description && (
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-4">
            {description}
          </p>
        )}
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#E63956] mb-10">
          {products.length} product{products.length === 1 ? "" : "s"}
        </p>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-xl">No products found in this category.</p>
            <p className="text-sm text-gray-400 mt-2">New designs arriving soon!</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
