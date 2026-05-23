import { Header } from "@/components/Header";
import {
  About,
  BlogPreview,
  Contact,
  FoodMenu,
  Gallery,
  HeroArea,
  Subscription
} from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <HeroArea />
      <Header />
      <Gallery />
      <About />
      <BlogPreview />
      <FoodMenu />
      <Subscription />
      <Contact />
    </>
  );
}
