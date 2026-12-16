import { siteFacts } from "@/composition/web/siteFacts";
import { LandingPage } from "@/presentation/web/landing/LandingPage";

export default function HomePage() {
  return <LandingPage facts={siteFacts()} />;
}
