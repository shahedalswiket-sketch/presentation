// The order of the presentation. Each slide has its own file, grouped by chapter.
// To change a presenter, edit PRESENTERS in src/data/team.js.
import { PRESENTERS as P } from "../data/team.js";

import TitleSlide from "./opening/TitleSlide.jsx";
import Outline from "./opening/Outline.jsx";

import Background from "./ch1/Background.jsx";
import ProblemStatement from "./ch1/ProblemStatement.jsx";
import AimObjectives from "./ch1/AimObjectives.jsx";
import MotivationScope from "./ch1/MotivationScope.jsx";

import StudySelection from "./ch2/StudySelection.jsx";
import PublicationYears from "./ch2/PublicationYears.jsx";
import KeyTakeaways from "./ch2/KeyTakeaways.jsx";
import ResearchGap from "./ch2/ResearchGap.jsx";
import ExistingApps from "./ch2/ExistingApps.jsx";
import Justification from "./ch2/Justification.jsx";

import ResearchApproach from "./ch3/ResearchApproach.jsx";
import { PhaseA, PhaseB, PhaseC } from "./ch3/Workflow.jsx";
import DatasetSource from "./ch3/DatasetSource.jsx";
import Preprocessing from "./ch3/Preprocessing.jsx";
import Tools from "./ch3/Tools.jsx";
import Algorithms from "./ch3/Algorithms.jsx";
import FunctionalRequirements from "./ch3/FunctionalRequirements.jsx";
import NonFunctionalRequirements from "./ch3/NonFunctionalRequirements.jsx";

import Architecture from "./ch4/Architecture.jsx";
import WhyArchitecture from "./ch4/WhyArchitecture.jsx";
import { PredictionFlow, RecommendationFlow } from "./ch4/SequenceDiagram.jsx";
import PrototypeAbout from "./ch4/PrototypeAbout.jsx";
import PrototypeLive from "./ch4/PrototypeLive.jsx";
import Evaluation from "./ch4/Evaluation.jsx";
import Gantt from "./ch4/Gantt.jsx";
import Conclusion from "./ch4/Conclusion.jsx";

import References from "./closing/References.jsx";
import ThankYou from "./closing/ThankYou.jsx";

export const SLIDES = [
  // Shared
  { id: "title", chapter: 0, title: "Title", component: TitleSlide, bare: true },
  { id: "outline", chapter: 0, title: "Outline", component: Outline },

  // Chapter 1 – Introduction
  { id: "background", chapter: 1, title: "Introduction & Background", presenter: P.fatima, component: Background },
  { id: "problem", chapter: 1, title: "Problem Statement", presenter: P.fatima, component: ProblemStatement },
  { id: "aim", chapter: 1, title: "Aim & Objectives", presenter: P.raghad, component: AimObjectives },
  { id: "motivation", chapter: 1, title: "Motivation & Main Contribution", presenter: P.hawraa, component: MotivationScope },

  // Chapter 2 – Literature Review
  { id: "selection", chapter: 2, title: "Selection and classification", presenter: P.jood, component: StudySelection },
  { id: "years", chapter: 2, title: "Publication years", presenter: P.jood, component: PublicationYears },
  { id: "takeaways", chapter: 2, title: "What the closest studies show", presenter: P.jood, component: KeyTakeaways },
  { id: "gap", chapter: 2, title: "Research Gap", presenter: P.remas, component: ResearchGap },
  { id: "existing-apps", chapter: 2, title: "Existing Applications & Their Limitations", presenter: P.remas, component: ExistingApps },
  { id: "justification", chapter: 2, title: "Justification", presenter: P.remas, component: Justification },

  // Chapter 3 – Methodology and Requirements
  { id: "approach", chapter: 3, title: "Development and Research Approach", presenter: P.zahraK, component: ResearchApproach },
  { id: "phase-a", chapter: 3, title: "Workflow · Phase A", presenter: P.zahraK, component: PhaseA },
  { id: "phase-b", chapter: 3, title: "Workflow · Phase B", presenter: P.zahraK, component: PhaseB },
  { id: "phase-c", chapter: 3, title: "Workflow · Phase C", presenter: P.zahraK, component: PhaseC },
  { id: "dataset", chapter: 3, title: "Dataset Source and Description", presenter: P.shahad, component: DatasetSource },
  { id: "preprocessing", chapter: 3, title: "Data Preprocessing and Splitting", presenter: P.shahad, component: Preprocessing },
  { id: "tools", chapter: 3, title: "Tools & Technologies", presenter: P.fajer, component: Tools },
  { id: "algorithms", chapter: 3, title: "Algorithms", presenter: P.fajer, component: Algorithms },
  { id: "fr", chapter: 3, title: "Main Functional Requirements", presenter: P.rahma, component: FunctionalRequirements },
  { id: "nfr", chapter: 3, title: "Key Non-Functional Requirements", presenter: P.rahma, component: NonFunctionalRequirements },

  // Chapter 4 – System Design
  { id: "architecture", chapter: 4, title: "System Architecture", presenter: P.zahraA, component: Architecture },
  { id: "why-architecture", chapter: 4, title: "Why This Architecture?", presenter: P.zahraA, component: WhyArchitecture },
  { id: "seq-prediction", chapter: 4, title: "Delay Prediction Flow", presenter: P.fatimah, component: PredictionFlow },
  { id: "seq-recommendation", chapter: 4, title: "Travel Recommendation Flow", presenter: P.fatimah, component: RecommendationFlow },
  { id: "prototype", chapter: 4, title: "The Prototype", presenter: P.shahed, component: PrototypeAbout },
  { id: "prototype-live", chapter: 4, title: "Live Prototype", presenter: P.shahed, component: PrototypeLive },
  { id: "evaluation", chapter: 4, title: "Evaluation Plan", presenter: P.yamna, component: Evaluation },
  { id: "gantt", chapter: 4, title: "Project Timeline (Gantt Chart)", presenter: P.yamna, component: Gantt },
  { id: "conclusion", chapter: 5, title: "Conclusion", presenter: P.yamna, component: Conclusion },

  // Shared
  { id: "references", chapter: 6, title: "References", component: References },
  { id: "thanks", chapter: 6, title: "Thank you", component: ThankYou, bare: true },
];
