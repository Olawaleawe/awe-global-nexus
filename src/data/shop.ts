import becomingGreatCover from "@/assets/covers/becoming-great.png.asset.json";
import clinicCover from "@/assets/covers/clinic.png.asset.json";
import completeManagerCover from "@/assets/covers/complete-manager.png.asset.json";
import consultationCover from "@/assets/covers/consultation.png.asset.json";
import firstPaperCover from "@/assets/covers/first-paper.png.asset.json";
import ideaToPublishedCover from "@/assets/covers/idea-to-published.png.asset.json";
import kingdomGreatnessCover from "@/assets/covers/kingdom-greatness.png.asset.json";
import lifeYouLoveCover from "@/assets/covers/life-you-love.jpg.asset.json";
import medicalConsultationCover from "@/assets/covers/medical-consultation.png.asset.json";
import mentorshipCover from "@/assets/covers/mentorship.png.asset.json";
import mlInsightsCover from "@/assets/covers/ml-insights.png.asset.json";
import phdAbroadCover from "@/assets/covers/phd-abroad.png.asset.json";
import precoTornarGrandeCover from "@/assets/covers/preco-tornar-grande.png.asset.json";
import publishingBundleCover from "@/assets/covers/publishing-bundle.png.asset.json";
import quietDignityCover from "@/assets/covers/quiet-dignity.png.asset.json";
import quietlyMagneticCover from "@/assets/covers/quietly-magnetic.jpg.asset.json";
import researchChecklistCover from "@/assets/covers/research-checklist.png.asset.json";
import researchPublishCover from "@/assets/covers/research-publish.png.asset.json";
import thesisCover from "@/assets/covers/thesis.png.asset.json";
import threeBookBundleCover from "@/assets/covers/three-book-bundle.png.asset.json";

export const SELAR_STORE = "https://selar.com/m/olawaleawe";
export const NESTUGE_STORE = "https://nestuge.com/olawaleawe";

export type Product = {
  id: string;
  title: string;
  description: string;
  price: string;
  url: string;
  /** Cover image slot: set to an imported image URL to replace the typographic card. */
  coverImage?: string;
};

export type ShopSection = { id: string; title: string; products: Product[] };

export const featuredProducts: Product[] = [
  { id: "phd-abroad", title: "The Pathway to a Fully Funded PhD Abroad", description: "A practical guide for African scholars.", price: "$19.99", url: "https://selar.com/5ve76710e5", coverImage: phdAbroadCover.url },
  { id: "first-paper", title: "How to Publish Your First Academic Paper", description: "51 pages plus 10 ready-to-use templates.", price: "$9.99", url: "https://selar.com/90180c137k", coverImage: firstPaperCover.url },
  { id: "publishing-bundle", title: "The Publishing Starter Bundle", description: "3 books from first idea to published paper.", price: "$34.99", url: "https://selar.com/z1y2065857", coverImage: publishingBundleCover.url },
];

export const shopSections: ShopSection[] = [
  {
    id: "academic",
    title: "Academic Books",
    products: [
      { id: "idea-to-published", title: "From Idea to Published", description: "101 pages, the 5P Abstract method and 10 templates.", price: "$12.99", url: "https://selar.com/9922713124", coverImage: ideaToPublishedCover.url },
      { id: "research-publish", title: "How to Do Research and Publish in Reputable Journals", description: "162 pages plus 20 bonus resources.", price: "$19.99", url: "https://selar.com/0931r62316", coverImage: researchPublishCover.url },
      { id: "thesis", title: "How to Write a Thesis or Dissertation", description: "A clear route through every chapter of your thesis.", price: "$14.99", url: "https://selar.com/9763929l96", coverImage: thesisCover.url },
      { id: "ml-insights", title: "Quick Insights on Machine Learning, 2nd Edition", description: "Includes 101 interview questions and answers.", price: "$25.99", url: "https://selar.com/vxr8vq1246", coverImage: mlInsightsCover.url },
      { id: "research-checklist", title: "The Research Success Checklist", description: "10 steps for MSc and PhD researchers.", price: "Free", url: "https://selar.com/766166ol1x", coverImage: researchChecklistCover.url },
    ],
  },
  {
    id: "growth",
    title: "Personal Growth Books",
    products: [
      { id: "life-you-love", title: "Build a Life You Love", description: "15 timeless principles.", price: "$12.99", url: "https://selar.com/86uq701jk8", coverImage: lifeYouLoveCover.url },
      { id: "quietly-magnetic", title: "Quietly Magnetic", description: "How to be genuinely kind in a world that rewards the opposite.", price: "$11.29", url: "https://selar.com/uzi4681uia", coverImage: quietlyMagneticCover.url },
      { id: "complete-manager", title: "The Complete Manager", description: "How to manage people and money effectively.", price: "$11.29", url: "https://selar.com/q9s8yv984f", coverImage: completeManagerCover.url },
      { id: "kingdom-greatness", title: "The Price of Kingdom Greatness", description: "Faith, purpose and the cost of lasting impact.", price: "$10.54", url: "https://selar.com/47377179j9", coverImage: kingdomGreatnessCover.url },
      { id: "becoming-great", title: "The Price of Becoming Great", description: "Discipline and character for young people.", price: "$11.29", url: "https://selar.com/717y719291", coverImage: becomingGreatCover.url },
      { id: "quiet-dignity", title: "Quiet Dignity", description: "Thirteen principles for respecting yourself without losing your warmth.", price: "$9.99", url: "https://selar.com/031tv9as24", coverImage: quietDignityCover.url },
      { id: "three-book-bundle", title: "The 3-Book Bundle", description: "Kingdom Greatness, Quiet Dignity and Quietly Magnetic.", price: "$24.99", url: "https://selar.com/886o74q83y", coverImage: threeBookBundleCover.url },
    ],
  },
  {
    id: "portuguese",
    title: "Portuguese",
    products: [
      { id: "preco-tornar-grande", title: "O Preço de Se Tornar Grande", description: "Ebook em Português.", price: "$9.99", url: "https://selar.com/084872f47u", coverImage: precoTornarGrandeCover.url },
    ],
  },
  {
    id: "consulting",
    title: "Consulting and Mentoring",
    products: [
      { id: "consultation", title: "1:1 Research Consultation", description: "A focused 60-minute session on your research.", price: "$50", url: "https://selar.com/96689vabhh", coverImage: consultationCover.url },
      { id: "medical-consultation", title: "1:1 Medical Research Consultation", description: "A focused 60-minute session on a medical or health research project.", price: "$50", url: "https://selar.com/f644755663", coverImage: medicalConsultationCover.url },
      { id: "mentorship", title: "PhD Research Mentorship", description: "Ongoing monthly guidance through your PhD.", price: "$45 / month", url: "https://selar.com/651511q96v", coverImage: mentorshipCover.url },
      { id: "clinic", title: "Research Methods and Analysis Clinic", description: "A 4-week hands-on clinic.", price: "$25", url: "https://selar.com/5114u09ls3", coverImage: clinicCover.url },
    ],
  },
];
