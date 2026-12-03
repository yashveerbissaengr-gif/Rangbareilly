import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryBubbles } from "@/components/home/CategoryBubbles";
import { TopSellingSection } from "@/components/home/TopSellingSection";
import { ProductSection } from "@/components/home/ProductSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { InstagramReels } from "@/components/home/InstagramReels";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/lib/shopify";
import { filterByPriceTier } from "@/lib/product-filters";

export default async function Home() {
  const allProducts = await getProducts();
  
  const under199 = filterByPriceTier(allProducts, 199).slice(0, 4);
  const under299 = filterByPriceTier(allProducts, 299).slice(0, 4);
  const under399 = filterByPriceTier(allProducts, 399).slice(0, 4);
  const under499 = filterByPriceTier(allProducts, 499).slice(0, 4);

  // Dynamically show the latest products
  const topSelling = allProducts.filter(p => p.price > 0).slice(0, 8);

  return (
    <>
      <HeroBanner />
      <CategoryBubbles />
      
      {topSelling.length > 0 && (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <TopSellingSection products={topSelling as any} />
      )}
      
      <InstagramReels />
      
      {/* UNDER 499 */}
      <ProductSection 
        title="UNDER 499" 
        products={under499} 
        viewAllLink="/under-499" 
      />

      {/* UNDER 399 */}
      <ProductSection 
        title="UNDER 399" 
        products={under399} 
        viewAllLink="/under-399" 
      />

      {/* UNDER 299 */}
      <ProductSection 
        title="UNDER 299" 
        products={under299} 
        viewAllLink="/under-299" 
      />

      {/* UNDER 199 */}
      <ProductSection 
        title="UNDER 199" 
        products={under199} 
        viewAllLink="/under-199" 
      />

      <ReviewsSection />
      <Footer />
    </>
  );
}
