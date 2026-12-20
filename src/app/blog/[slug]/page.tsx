import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaClock,
  FaDatabase,
  FaBug,
  FaServer,
  FaCode,
  FaRocket,
  FaLaptopCode,
} from "react-icons/fa";

const articles = [
  {
    id: "postgresql-challenges",
    category: "DATABASE",
    title: "My First PostgreSQL Challenges",
    subtitle:
      "Learning databases through real errors and practical experience.",
    readTime: "5 min read",
    icon: FaDatabase,
    date: "Learning Experience",
    content: [
      {
        heading: "Starting with PostgreSQL",
        paragraphs: [
          "As I continued my backend development journey, I started learning PostgreSQL to understand relational databases and how applications store and manage structured data.",
          "Initially, I focused on creating databases and tables, defining columns, using constraints, and inserting records. These fundamentals helped me understand how database structures work.",
        ],
      },
      {
        heading: "My First Database Problem",
        paragraphs: [
          "While practicing database operations, I tried to drop a database that I was currently connected to. PostgreSQL returned an error saying that the database I was trying to drop was the currently open database.",
          "After switching databases, I faced another problem: PostgreSQL reported that other users were still accessing the database.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "These errors helped me understand that database operations depend on active connections. A database cannot simply be dropped while the current session is connected to it or other sessions are using it.",
          "I also learned the importance of understanding the environment before executing destructive SQL commands.",
        ],
      },
      {
        heading: "My Key Takeaway",
        paragraphs: [
          "I realized that learning databases is not just about memorizing SQL commands. It is also about understanding how databases manage connections, constraints, and data safely.",
          "Every error became an opportunity to understand PostgreSQL more deeply.",
        ],
      },
    ],
    tags: ["PostgreSQL", "SQL", "Database", "Problem Solving"],
  },
  {
    id: "debugging-react-errors",
    category: "DEBUGGING",
    title: "When a Small Import Breaks the Build",
    subtitle: "A practical lesson about debugging React icon import errors.",
    readTime: "4 min read",
    icon: FaBug,
    date: "Development Experience",
    content: [
      {
        heading: "A Small Change, A Build Error",
        paragraphs: [
          "While working on my portfolio, I used React Icons to add icons to different components. The goal was simple: make the interface more attractive and improve the visual experience.",
          "However, after importing an icon, the Next.js build process showed an error saying that the requested export did not exist in the target module.",
        ],
      },
      {
        heading: "Understanding the Root Cause",
        paragraphs: [
          "The problem was not related to the page layout or component logic. The imported icon name was not an available export from the package I was using.",
          "This taught me that an import statement can look correct but still fail if the package does not provide that particular export.",
        ],
      },
      {
        heading: "How I Approach These Errors",
        paragraphs: [
          "Instead of randomly changing code, I started checking the package documentation and verifying the available icon names.",
          "I also learned to pay attention to the exact error message because it often points directly to the file and import that caused the problem.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "Debugging is an important part of development. A small mistake can stop an entire application from building, but understanding the root cause helps prevent similar problems in the future.",
          "Now I try to verify imports and use the correct exports before assuming that the problem is somewhere else.",
        ],
      },
    ],
    tags: ["React", "Next.js", "Debugging", "React Icons"],
  },
  {
    id: "jwt-authentication",
    category: "BACKEND",
    title: "Understanding JWT Authentication",
    subtitle: "Exploring authentication and protected backend routes.",
    readTime: "7 min read",
    icon: FaServer,
    date: "Backend Learning",
    content: [
      {
        heading: "Why Authentication Matters",
        paragraphs: [
          "Authentication is an essential part of modern backend applications. It helps an application identify users before allowing them to access protected resources.",
          "While learning backend development, I explored how JSON Web Tokens can be used to implement authentication in REST APIs.",
        ],
      },
      {
        heading: "Understanding the JWT Flow",
        paragraphs: [
          "A typical JWT authentication flow starts when a user submits their login credentials. After verifying those credentials, the server generates a signed token and sends it to the client.",
          "The client can then include that token in the Authorization header when making requests to protected endpoints.",
        ],
      },
      {
        heading: "Protected Routes",
        paragraphs: [
          "On the backend, authentication middleware checks the provided token. If the token is valid, the server can identify the user and allow the request to continue.",
          "Role-based authorization adds another layer by checking whether the authenticated user has permission to perform a particular action.",
        ],
      },
      {
        heading: "My Key Takeaway",
        paragraphs: [
          "I learned that authentication and authorization are related but different concepts. Authentication identifies the user, while authorization determines what that user is allowed to do.",
          "Understanding this difference is important when building secure backend systems.",
        ],
      },
    ],
    tags: ["Node.js", "Express.js", "JWT", "Authentication"],
  },
  {
    id: "eventhive-development",
    category: "PROJECT BUILDING",
    title: "Building My EventHive API",
    subtitle: "Developing an event management backend with PostgreSQL.",
    readTime: "6 min read",
    icon: FaCode,
    date: "Project Experience",
    content: [
      {
        heading: "Introducing EventHive",
        paragraphs: [
          "EventHive is an event management backend API where users can explore events, organizers can manage their events, and attendees can book tickets.",
          "I built this project as an opportunity to apply backend concepts in a practical application.",
        ],
      },
      {
        heading: "Technology and Architecture",
        paragraphs: [
          "The backend uses Node.js, Express.js, TypeScript, and PostgreSQL. I used the pg package to communicate with the database and JWT for authentication.",
          "The API follows a structured approach with separate routes, controllers, and middleware to keep responsibilities organized.",
        ],
      },
      {
        heading: "Authentication and Authorization",
        paragraphs: [
          "The application supports attendee and organizer roles. Protected routes use authentication middleware, while role-based authorization controls access to specific operations.",
          "Event management and booking functionality helped me understand how different users interact with backend resources.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "This project helped me practice REST API development, relational database queries, authentication, authorization, and backend error handling.",
          "It also showed me how important it is to understand project requirements before implementing an API.",
        ],
      },
    ],
    tags: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "JWT"],
  },
  {
    id: "javascript-to-typescript",
    category: "LEARNING",
    title: "Learning TypeScript After JavaScript",
    subtitle: "Understanding how types change the way I write JavaScript.",
    readTime: "5 min read",
    icon: FaLaptopCode,
    date: "Learning Experience",
    content: [
      {
        heading: "My JavaScript Foundation",
        paragraphs: [
          "JavaScript was one of the important foundations of my web development journey. I used it to understand programming logic, functions, objects, arrays, and asynchronous operations.",
          "As I moved towards more structured backend development, I started learning TypeScript.",
        ],
      },
      {
        heading: "A Different Way of Thinking",
        paragraphs: [
          "TypeScript introduced concepts such as type annotations, interfaces, generics, and utility types.",
          "At first, switching between JavaScript and TypeScript sometimes made it harder to remember the syntax and concepts I had already learned.",
        ],
      },
      {
        heading: "Learning Through Practice",
        paragraphs: [
          "I realized that simply reading about types was not enough. Writing small examples and understanding why a particular type was useful helped me improve.",
          "Gradually, I started understanding how TypeScript can make code easier to maintain and help identify mistakes earlier.",
        ],
      },
      {
        heading: "My Key Takeaway",
        paragraphs: [
          "Learning a new technology takes time. Instead of rushing through advanced concepts, I am focusing on strengthening the fundamentals and practicing consistently.",
          "My goal is to use TypeScript confidently while keeping my JavaScript foundation strong.",
        ],
      },
    ],
    tags: ["JavaScript", "TypeScript", "Programming", "Learning"],
  },
  {
    id: "backend-engineering-journey",
    category: "CAREER JOURNEY",
    title: "My Journey Towards Backend Engineering",
    subtitle:
      "From full-stack development towards backend and database engineering.",
    readTime: "6 min read",
    icon: FaRocket,
    date: "Career Journey",
    content: [
      {
        heading: "Starting as a Full Stack Developer",
        paragraphs: [
          "My development journey started with learning the fundamentals of web development and gradually exploring frontend and backend technologies.",
          "Working with React, Next.js, Node.js, and Express.js helped me understand how complete web applications are built.",
        ],
      },
      {
        heading: "Discovering Backend Engineering",
        paragraphs: [
          "As I built more projects, I became increasingly interested in what happens behind the user interface: API design, authentication, database operations, and application logic.",
          "This interest encouraged me to focus more on backend development and understand how different parts of an application communicate.",
        ],
      },
      {
        heading: "Exploring Databases and System Design",
        paragraphs: [
          "I started learning PostgreSQL, relational database design, SQL, and TypeScript to strengthen my backend foundation.",
          "I am also exploring topics such as database engineering, system architecture, Docker, and AI engineering as part of my ongoing learning journey.",
        ],
      },
      {
        heading: "Looking Ahead",
        paragraphs: [
          "My goal is to become a capable engineer who can design and build reliable backend systems, work with databases, and understand the architecture behind scalable applications.",
          "I know this journey takes consistent practice, real-world experience, and continuous learning. I am committed to improving step by step.",
        ],
      },
    ],
    tags: ["Backend Engineering", "PostgreSQL", "System Architecture", "AI"],
  },
];

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;

  const article = articles.find((item) => item.id === slug);

  if (!article) {
    notFound();
  }

  const Icon = article.icon;

  return (
    <main className="min-h-screen bg-transparent px-5 pb-24 pt-32 text-[#E6EAF2] sm:px-8 lg:px-12">
      <article className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/#blog"
          className="mb-12 inline-flex items-center gap-3 text-sm font-semibold text-gray-400 transition-colors hover:text-[#00D5E8]"
        >
          <FaArrowLeft />
          Back to Articles
        </Link>

        {/* Article Header */}
        <header className="border-b border-white/10 pb-10">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#00D5E8]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#00D5E8]">
              {article.category}
            </span>

            <span className="flex items-center gap-2 text-xs text-gray-500">
              <FaClock />
              {article.readTime}
            </span>

            <span className="text-xs text-gray-500">{article.date}</span>
          </div>

          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D5E8]/20 bg-[#00D5E8]/10">
            <Icon className="text-3xl text-[#00D5E8]" />
          </div>

          <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
            {article.subtitle}
          </p>
        </header>

        {/* Article Content */}
        <div className="py-10">
          {article.content.map((section, index) => (
            <section key={section.heading} className="mb-12">
              <div className="mb-5 flex items-center gap-4">
                <span className="text-sm font-bold text-[#00D5E8]">
                  0{index + 1}
                </span>

                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {section.heading}
                </h2>
              </div>

              <div className="space-y-5 pl-9">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="text-sm leading-8 text-gray-400 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Tags */}
        <div className="border-t border-white/10 pt-8">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-gray-400">
            Technologies & Topics
          </h3>

          <div className="flex flex-wrap gap-3">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#00D5E8]/20 bg-[#111936]/60 px-4 py-2 text-xs font-medium text-[#00D5E8]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 p-7 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-white">
            Enjoyed this article?
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Explore more articles about my development journey and learning
            experiences.
          </p>

          <Link
            href="/#blog"
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#00D5E8] px-6 py-3 text-sm font-bold text-[#0B1026] transition-colors hover:bg-[#00baca]"
          >
            Explore More Articles
            <FaArrowRight />
          </Link>
        </div>
      </article>
    </main>
  );
}
