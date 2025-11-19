import { WaitlistWrapper } from "@/components/box";
import { Alex_Brush } from "next/font/google";
import clsx from "clsx";
import { Metadata } from "next";

const font = Alex_Brush({
  variable: "--font-alex-brush",
  subsets: ["latin"],
  weight: "400",
});

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Manifesto | ReImagine Work In Africa Webinar Series",
  description: "Our mission and vision for the future of work in Africa",
  openGraph: {
    type: "website",
    title: "Manifesto | ReImagine Work In Africa Webinar Series",
    description: "Our mission and vision for the future of work in Africa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manifesto | ReImagine Work In Africa Webinar Series",
    description: "Our mission and vision for the future of work in Africa",
  },
};

// Static manifesto content - EDIT THESE VALUES
const manifestoContent = {
  title: "Africa's Moment Is Now",
  body: [
    "Africa's workforce is the youngest, fastest-growing on the planet. The potential is seismic. But is your organization ready to harness it?",
    "",
    "**The old rules of work are obsolete.**",
    "Move beyond theory and into action. **Join a transformative 4-part webinar series where top HR-Tech founders, CHROs, and OD experts reveal how to:**",
    "",
    "1. Leverage AI & Data to attract, retain, and predict top talent",
    "2. Build Agile Organizations that thrive in hybrid and remote models",
    "3. Launch a Skills Revolution to future-proof your workforce",
    "4. Foster Inclusive Cultures that drive innovation and resilience",
    "",
    "This isn't a generic global talk. This is a deep-dive into the unique opportunities and challenges of the African market.",
    "",
    "Are you ready to lead the change?"
  ],
  author: {
    name: "Theophilus Munashe Maposa (WeNext Africa Co-Founder) & Paul Nyausaru (Executive President - TEG)",
    role: "",
  },
};

export default function Manifesto() {
  return (
    <WaitlistWrapper>
      <div className="flex flex-col gap-4">
        <div className="text-slate-11 text-pretty text-start">
          {manifestoContent.body.map((paragraph, index) => (
            <p 
              key={index} 
              className="tracking-tight leading-[1.6] mb-3 last:mb-0"
            >
              {paragraph.split(/(\*\*.*?\*\*)/).map((part, partIndex) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  // Extract the text between ** markers and render it bold
                  const boldText = part.slice(2, -2);
                  return <strong key={partIndex}>{boldText}</strong>;
                }
                return part;
              })}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div className="border-t border-slate-6 pt-4"></div>
          <div className="flex flex-col gap-3 items-start">
            <p
              className={clsx(
                "text-slate-12 text-4xl font-medium italic transform -rotate-12 mb-2",
                font.className
              )}
            >
                          </p>
            <p className="text-slate-11 text-sm font-medium">
              Theophilus Munashe Maposa
            </p>
            <p className="text-slate-10 text-xs">
              WeNext Africa Co-Founder
            </p>
            <p className="text-slate-11 text-sm font-medium mt-2">
              Paul Nyausaru
            </p>
            <p className="text-slate-10 text-xs">
              Executive President - TEG
            </p>
          </div>
        </div>
      </div>
    </WaitlistWrapper>
  );
}
