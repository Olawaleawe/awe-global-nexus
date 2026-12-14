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
  { id: "phd-abroad", title: "The Pathway to a Fully Funded PhD Abroad", description: "A practical guide for African scholars.", price: "$19.99", url: "https://selar.com/5ve76710e5" },
  { id: "first-paper", title: "How to Publish Your First Academic Paper", description: "51 pages plus 10 ready-to-use templates.", price: "$9.99", url: "https://selar.com/90180c137k" },
  { id: "publishing-bundle", title: "The Publishing Starter Bundle", description: "3 books from first idea to published paper.", price: "$34.99", url: "https://selar.com/z1y2065857" },
];

export const shopSections: ShopSection[] = [
  {
    id: "academic",
    title: "Academic Books",
    products: [
      { id: "idea-to-published", title: "From Idea to Published", description: "101 pages, the 5P Abstract method and 10 templates.", price: "$12.99", url: SELAR_STORE },
      { id: "research-publish", title: "How to Do Research and Publish in Reputable Journals", description: "162 pages plus 20 bonus resources.", price: "$19.99", url: SELAR_STORE },
      { id: "thesis", title: "How to Write a Thesis or Dissertation", description: "A clear route through every chapter of your thesis.", price: "$14.99", url: SELAR_STORE },
      { id: "ml-insights", title: "Quick Insights on Machine Learning, 2nd Edition", description: "Includes 101 interview questions and answers.", price: "$25.99", url: SELAR_STORE },
      { id: "research-checklist", title: "The Research Success Checklist", description: "10 steps for MSc and PhD researchers.", price: "Free", url: SELAR_STORE },
    ],
  },
  {
    id: "growth",
    title: "Personal Growth Books",
    products: [
      { id: "life-you-love", title: "Build a Life You Love", description: "15 timeless principles.", price: "$12.99", url: "https://selar.com/86uq701jk8" },
      { id: "quietly-magnetic", title: "Quietly Magnetic", description: "How to be genuinely kind in a world that rewards the opposite.", price: "$11.29", url: "https://selar.com/uzi4681uia" },
      { id: "complete-manager", title: "The Complete Manager", description: "How to manage people and money effectively.", price: "$11.29", url: "https://selar.com/q9s8yv984f" },
      { id: "kingdom-greatness", title: "The Price of Kingdom Greatness", description: "Faith, purpose and the cost of lasting impact.", price: "$10.54", url: "https://selar.com/47377179j9" },
      { id: "becoming-great", title: "The Price of Becoming Great", description: "Discipline and character for young people.", price: "$11.29", url: "https://selar.com/717y719291" },
      { id: "quiet-dignity", title: "Quiet Dignity", description: "Thirteen principles for respecting yourself without losing your warmth.", price: "$9.99", url: SELAR_STORE },
      { id: "three-book-bundle", title: "The 3-Book Bundle", description: "Kingdom Greatness, Quiet Dignity and Quietly Magnetic.", price: "$24.99", url: SELAR_STORE },
    ],
  },
  {
    id: "portuguese",
    title: "Portuguese",
    products: [
      { id: "preco-tornar-grande", title: "O Preço de Se Tornar Grande", description: "Ebook em Português.", price: "$9.99", url: "https://selar.com/084872f47u" },
    ],
  },
  {
    id: "consulting",
    title: "Consulting and Mentoring",
    products: [
      { id: "consultation", title: "1:1 Research Consultation", description: "A focused 60-minute session on your research.", price: "$50", url: SELAR_STORE },
      { id: "mentorship", title: "PhD Research Mentorship", description: "Ongoing monthly guidance through your PhD.", price: "$45 / month", url: SELAR_STORE },
      { id: "clinic", title: "Research Methods and Analysis Clinic", description: "A 4-week hands-on clinic.", price: "$25", url: SELAR_STORE },
    ],
  },
];
