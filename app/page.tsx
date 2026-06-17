import HeroLinen from "@/components/layout/HeroLinen";
import TrustBar from "@/components/layout/TrustBar";
import CategoryGrid from "@/components/layout/CategoryGrid";
import FeaturedCollection from "@/components/products/FeaturedCollection";
import BrandStory from "@/components/layout/BrandStory";
import SocialProof from "@/components/layout/SocialProof";
import Newsletter from "@/components/layout/Newsletter";
import CheckoutModal from "@/components/layout/CheckoutModal";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <HeroLinen />
      <TrustBar />
      <CategoryGrid />
      <FeaturedCollection />
      {/* <Catalog /> */}
      <BrandStory />
      <SocialProof />
      <Newsletter />
      <CheckoutModal />
      <Footer/>
     
    </>
  );
}
