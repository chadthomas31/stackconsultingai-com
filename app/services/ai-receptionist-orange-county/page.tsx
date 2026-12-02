import type { Metadata } from "next";
import VerticalAiServicePage from "@/components/VerticalAiServicePage";
import { verticalAiServices } from "@/lib/vertical-ai-services";

const config = verticalAiServices["ai-receptionist-orange-county"];

export const metadata: Metadata = {
  title: "AI Receptionist & Answering Service in Orange County",
  description: config.description,
  alternates: {
    canonical: "https://stackconsultingai.com/services/ai-receptionist-orange-county",
  },
  openGraph: {
    title: "AI Receptionist & Answering Service in Orange County",
    description: config.description,
    url: "https://stackconsultingai.com/services/ai-receptionist-orange-county",
    type: "website",
  },
};

export default function Page() {
  return <VerticalAiServicePage config={config} />;
}
