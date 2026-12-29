export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  codeExample?: string;
}

export interface ArticleDraft {
  id: string;
  title: string;
  category: string;
  status: 'Draft · Learning Note';
  dateLabel: string;
  readingTime: string;
  summary: string;
  sections: ArticleSection[];
}

export const ARTICLE_DRAFTS: ArticleDraft[] = [
  {
    id: 'graphic-design-visual-communication',
    title: 'Graphic Design and Visual Communication',
    category: 'Design Notes',
    status: 'Draft · Learning Note',
    dateLabel: '[ADD_PUBLICATION_DATE]',
    readingTime: '4 min read',
    summary:
      'Reflections on how typography, spacing, contrast, and deliberate color choices turn abstract ideas into clear, purposeful visual systems.',
    sections: [
      {
        heading: 'Design Is More Than Decoration',
        paragraphs: [
          'When I first started exploring graphic design, I focused mostly on making layouts look visually interesting. Over time, working on brand identity exercises taught me something far more useful: strong design is primarily about clear communication.',
          'Before choosing a color palette or opening Illustrator, the most important questions are simple. Who is this message for? What should the reader notice first? And what feeling or level of trust should the visual identity communicate?',
        ],
      },
      {
        heading: 'Hierarchy Guides the Reader',
        paragraphs: [
          'Visual hierarchy helps a viewer navigate information effortlessly. Scale, weight, contrast, and whitespace work together to create an order of attention—so headings anchor the page, supporting descriptions clarify context, and fine details stay quiet until needed.',
          'A helpful exercise is squinting slightly at a poster, packaging sleeve, or homepage layout. If the primary element and reading path remain obvious even when blurred, the hierarchy is doing its job.',
        ],
      },
      {
        heading: 'Consistency Builds Identity',
        paragraphs: [
          'In brand identity projects such as PIXELHUB, VYFIT, and coffee packaging studies, consistency mattered more than adding extra flourishes. Repeating the same type pairing, restrained palette, and spacing rhythm makes separate pieces feel like one cohesive system.',
          'Practicing design has also sharpened how I approach software interfaces. Understanding margins, alignment, and readability on paper translates directly into writing cleaner layouts in the browser.',
        ],
      },
    ],
  },
  {
    id: 'web-development-building-digital-projects',
    title: 'Web Development and the Process of Building Digital Projects',
    category: 'Web Development',
    status: 'Draft · Learning Note',
    dateLabel: '[ADD_PUBLICATION_DATE]',
    readingTime: '5 min read',
    summary:
      'A practical look at moving from an initial concept to a responsive live website—covering planning, structure, visual translation, and iteration.',
    sections: [
      {
        heading: 'Starting With Structure Before Code',
        paragraphs: [
          'Opening a blank editor too quickly often leads to messy layouts and repeated rewrites. Before building a site like PIXELHUB, NRNLOOP, VYFIT, or NEXORA COFFEE, outlining sections, navigation labels, and content flow on paper clarifies what each page actually needs.',
          'Defining the purpose of every section early prevents unnecessary clutter and makes it much easier to decide how information should stack on smaller screens.',
        ],
      },
      {
        heading: 'Translating Visual Ideas Into Working Pages',
        paragraphs: [
          'One rewarding part of combining graphic design with web development is seeing static compositions respond to real screen sizes. A layout that looks balanced on a laptop still has to remain readable and comfortable to tap on a 375px phone screen.',
          'Testing frequently during development—resizing the browser window, checking contrast, and clicking through every navigation link—catches small problems while they are still straightforward to fix.',
        ],
      },
      {
        heading: 'Learning Through Iteration',
        paragraphs: [
          'Every project I build highlights concepts I want to understand more deeply: cleaner CSS organization, better accessibility habits, and more maintainable JavaScript logic. Shipping small, real experiments and inspecting how they behave in a browser has been one of the clearest ways to keep improving.',
          'As I prepare for undergraduate study in Computer Science, I view each front-end project as both a creative exercise and a stepping stone toward deeper software engineering fundamentals.',
        ],
      },
    ],
  },
  {
    id: 'html-css-javascript-foundations',
    title: 'HTML, CSS, and JavaScript: Understanding the Foundations of the Web',
    category: 'Technical Foundations',
    status: 'Draft · Learning Note',
    dateLabel: '[ADD_PUBLICATION_DATE]',
    readingTime: '5 min read',
    summary:
      'How the three core technologies of the web divide responsibility between meaning, visual presentation, and interactive behavior.',
    sections: [
      {
        heading: 'HTML Gives Content Meaning',
        paragraphs: [
          'HTML (HyperText Markup Language) forms the skeleton of a web page. Using semantic elements such as <header>, <nav>, <main>, <section>, and <footer> does more than organize code—it helps screen readers, search engines, and browsers interpret the document accurately.',
          'Clear heading order (one primary <h1>, followed by logical <h2> and <h3> levels) and properly labeled form fields are simple habits that immediately improve accessibility.',
        ],
        codeExample: `<section aria-labelledby="projects-heading">
  <h2 id="projects-heading">Selected Works</h2>
  <p>Creative design and front-end web experiments.</p>
</section>`,
      },
      {
        heading: 'CSS Shapes Layout and Visual Rhythm',
        paragraphs: [
          'CSS (Cascading Style Sheets) controls typography, color, spacing, and responsive layout. Modern tools like Flexbox and CSS Grid make it practical to arrange multi-column compositions that gracefully collapse into single columns on mobile devices.',
          'Storing recurring values such as colors and spacing inside CSS custom properties keeps styling consistent and makes updates much easier to manage.',
        ],
        codeExample: `:root {
  --bg-primary: #f8fafc;
  --text-primary: #111827;
  --accent-blue: #2563eb;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}`,
      },
      {
        heading: 'JavaScript Adds Interactive Behavior',
        paragraphs: [
          'JavaScript enables pages to respond to user actions: toggling a mobile navigation drawer, validating form inputs before submission, filtering project categories, or opening a modal dialog. Keeping behavior focused and predictable ensures interactivity supports the content rather than distracting from it.',
          'Understanding how these three layers work independently—and together—builds a strong mental model before moving on to larger frameworks, APIs, or backend systems.',
        ],
        codeExample: `const backToTopButton = document.querySelector('#back-to-top');

backToTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});`,
      },
    ],
  },
];
