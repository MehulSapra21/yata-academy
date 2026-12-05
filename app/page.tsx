import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
import FacilitiesBento from "@/components/FacilitiesBento";
import ProgramsAndFees from "@/components/ProgramsAndFees";
import WeeklySchedule from "@/components/WeeklySchedule";
import CoachesSection from "@/components/CoachesSection";
import ResultsAndReviews from "@/components/ResultsAndReviews";
import TrialBookingForm from "@/components/TrialBookingForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <MarqueeBanner />
      <FacilitiesBento />
      <ProgramsAndFees />
      <WeeklySchedule />
      <CoachesSection />
      <ResultsAndReviews />
      <TrialBookingForm />
    </main>
  );
}