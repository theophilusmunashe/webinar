import { WaitlistWrapper } from "@/components/box";
import { CountdownTimer } from "@/components/countdown-timer";
import { NewsletterDownloadButton } from "@/components/newsletter-download-button";
import { ClientWaitlistForm } from "@/components/waitlist-form/client-form";
import { Metadata } from "next";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Join Those Attending   | ReImagine Work Webinar Series",
  description: "Be the first to register to attend. Join our attendance list today.",
  openGraph: {
    type: "website",
    title: "Join Those Attending | ReImagine Work Webinar Series",
    description: "Be the first to register to attend. Join our attendance list today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Join Those Attending | ReImagine Work Webinar Series",
    description: "Be the first to register to attend. Join our attendance list today.",
  },
};

// Static content configuration - EDIT THESE VALUES
const waitlistContent = {
  title: "Unlock Your Organisation's Greatest Asset: Its People.",
  subtitle: "A Premier Webinar Series for Visionary Leaders. Bridge Cutting-Edge HR Technology with Human-Centric Strategy for Unstoppable Growth.",
  button: {
    idle: "Join Attendance List",
    success: "Successfully joined!",
    loading: "Joining...",
  },
};

export default function Home() {
  return (
    <WaitlistWrapper>
      {/* Countdown Timer */}
      <div className="w-full -mt-2 sm:-mt-4">
        <div className="text-center space-y-4 sm:space-y-6">
          <h3 className="text-base sm:text-lg font-semibold text-slate-12">
            🚀 ReImagine Work Webinar Series Launch
          </h3>
          <div className="bg-gradient-to-r from-orange-50 to-white dark:from-slate-800 dark:to-slate-700 rounded-2xl p-3 sm:p-6 border border-orange-200 dark:border-slate-600">
            <CountdownTimer targetDate="2025-12-02T00:00:00Z" />
          </div>
        </div>
      </div>
      
      {/* Heading */}
      <div className="space-y-1 mt-4 sm:mt-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-12 text-pretty break-words">
          {waitlistContent.title}
        </h1>
        <div className="text-sm sm:text-base text-slate-10 tracking-tight text-pretty">
          <p className="break-words">{waitlistContent.subtitle}</p>
        </div>
      </div>
      {/* Webinar Session Banner */}
      <div className="w-full mt-6 sm:mt-8">
        <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 backdrop-blur-md bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-white/20 shadow-xl">
          {/* Glass effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm"></div>
          
          {/* Content */}
          <div className="relative z-10 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">📹</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-md">
                4 Sessions • 1 Hour Each
              </h3>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-white/90">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span className="font-medium">Interactive Sessions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">💼</span>
                <span className="font-medium">Expert Led</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌐</span>
                <span className="font-medium">Google Meet Platform</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-white/80 text-sm font-medium">
                📍 Join us from anywhere • No travel required
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-0 sm:px-1 flex flex-col w-full self-stretch">
        <ClientWaitlistForm
          buttonCopy={{
            idle: waitlistContent.button.idle,
            success: waitlistContent.button.success,
            loading: waitlistContent.button.loading,
          }}
        />
        
        {/* Newsletter Download Button */}
        <div className="mt-4">
          <NewsletterDownloadButton />
        </div>
      </div>
    </WaitlistWrapper>
  );
}
