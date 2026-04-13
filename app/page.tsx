import dynamic from "next/dynamic";
import Hero from "../components/hero";
import Stats from "../components/stats";

const Clients = dynamic(() => import("../components/clients"), {
  loading: () => <div className="min-h-[200px]" />,
});
const WhyUs = dynamic(() => import("../components/why-us"), {
  loading: () => <div className="min-h-[400px]" />,
});
const FeaturedServices = dynamic(() => import("@/components/FeaturedServices"), {
  loading: () => <div className="min-h-[600px]" />,
});
const FeaturedReviews = dynamic(() => import("@/components/FeaturedReview"), {
  loading: () => <div className="min-h-[400px]" />,
});
const Cta = dynamic(() => import("../components/cta"), {
  loading: () => <div className="min-h-[200px]" />,
});

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Clients />
      <WhyUs />
      <FeaturedServices />
      <FeaturedReviews />
      <Cta />
      <p className="text-center text-[11px] text-gray-700 uppercase tracking-[0.2em] py-4 bg-white">
        Sitio producido por{" "}
        <a
          href="https://levelgrowthagency.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-900 transition-colors"
        >
          Level Growth
        </a>
      </p>
    </>
  );
}