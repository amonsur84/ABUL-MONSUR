import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import AwardsSection from './components/AwardsSection';
import BackToTopButton from './components/BackToTopButton';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import OwnerGuideModal from './components/OwnerGuideModal';
import QualificationsSection from './components/QualificationsSection';
import ResourcesSection from './components/ResourcesSection';
import SkillsSection from './components/SkillsSection';
import TrainingSection from './components/TrainingSection';
import { Language, PortfolioState } from './types/portfolio';
import {
  loadPortfolioState,
  resetPortfolioState,
  savePortfolioState,
} from './utils/storage';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [state, setState] = useState<PortfolioState>(() => loadPortfolioState());
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    savePortfolioState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
  }, [language]);

  return (
    <div className="min-h-screen bg-[#F4F8FD] text-[#0B2240]">
      <Navbar language={language} />

      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          state={state}
          onUpdatePortrait={(portraitUrl) =>
            setState((prev) => ({ ...prev, portraitUrl }))
          }
          onUpdateCv={(cvFileDataUrl, cvFileName) =>
            setState((prev) => ({ ...prev, cvFileDataUrl, cvFileName }))
          }
          onOpenGuide={() => setGuideOpen(true)}
        />

        <AboutSection
          language={language}
          paragraphsBn={state.aboutParagraphsBn}
          onUpdateParagraphsBn={(aboutParagraphsBn) =>
            setState((prev) => ({ ...prev, aboutParagraphsBn }))
          }
        />

        <QualificationsSection
          language={language}
          qualifications={state.qualifications}
        />

        <ExperienceSection language={language} />

        <TrainingSection
          language={language}
          trainings={state.trainings}
          onUpdateTrainings={(trainings) =>
            setState((prev) => ({ ...prev, trainings }))
          }
        />

        <SkillsSection language={language} />

        <AwardsSection
          language={language}
          awards={state.awards}
          onUpdateAwards={(awards) => setState((prev) => ({ ...prev, awards }))}
        />

        <ResourcesSection
          language={language}
          resources={state.resources}
          onUpdateResources={(resources) =>
            setState((prev) => ({ ...prev, resources }))
          }
        />

        <GallerySection
          language={language}
          gallery={state.gallery}
          onUpdateGallery={(gallery) =>
            setState((prev) => ({ ...prev, gallery }))
          }
        />

        <ContactSection
          language={language}
          contact={state.contact}
          onUpdateContact={(contact) =>
            setState((prev) => ({ ...prev, contact }))
          }
        />
      </main>

      <Footer
        language={language}
        contact={state.contact}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <BackToTopButton />

      <OwnerGuideModal
        open={guideOpen}
        language={language}
        onClose={() => setGuideOpen(false)}
        onResetAll={() => setState(resetPortfolioState())}
      />
    </div>
  );
}
