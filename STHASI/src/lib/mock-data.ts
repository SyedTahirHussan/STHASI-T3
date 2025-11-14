import { nanoid } from "nanoid";
import type { ChatMessage } from "@/types/chat";

// Mock data for enhanced features
export const mockSources = [
  { href: "https://web.dev/articles/vitals", title: "Web Vitals - Essential metrics for a healthy site" },
  { href: "https://react.dev/learn", title: "React Documentation - Learn React" },
  { href: "https://developer.mozilla.org/en-US/docs/Web/Performance", title: "MDN Web Performance" },
];

export const mockReasoning = {
  content: `First, I need to understand what aspects of web development the user is interested in.\n\nGiven the broad nature of the question, I should cover multiple important areas: performance, security, UX, and development practices.\n\nI'll structure the response with clear headings and bullet points for readability.\n\nEach section should be actionable and provide concrete examples rather than abstract concepts.`,
  duration: 2340, // milliseconds
};

export const mockTools = [
  {
    name: "web_search",
    description: "Search the web for current best practices",
    status: "completed" as const,
    parameters: { query: "modern web development best practices 2025" },
    result: "Found 5 relevant articles from authoritative sources",
  },
  {
    name: "code_analyzer",
    description: "Analyze code patterns and suggest improvements",
    status: "completed" as const,
    parameters: { language: "typescript", pattern: "react-hooks" },
    result: "Identified 3 optimization opportunities",
  },
];

export const initialMessages: ChatMessage[] = [
  {
    key: nanoid(),
    from: "user",
    versions: [
      {
        id: nanoid(),
        content: "What are the best practices for building modern web applications?",
      },
      {
        id: nanoid(),
        content: "Can you explain modern web development best practices?",
      },
    ],
  },
  {
    key: nanoid(),
    from: "assistant",
    versions: [
      {
        id: nanoid(),
        content: `When building modern web applications, here are some key best practices to follow:

## Performance
- **Code Splitting**: Load only what you need when you need it
- **Image Optimization**: Use modern formats like WebP and lazy loading
- **Caching Strategies**: Implement proper HTTP caching and service workers

## Security
- **HTTPS Everywhere**: Always use SSL/TLS
- **Input Validation**: Never trust user input
- **CORS Configuration**: Properly configure cross-origin requests

## User Experience
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Follow WCAG guidelines
- **Loading States**: Always show feedback to users

## Development
- **TypeScript**: Type safety prevents bugs
- **Testing**: Unit, integration, and E2E tests
- **Version Control**: Use Git with meaningful commits

Would you like me to dive deeper into any of these areas?`,
      },
      {
        id: nanoid(),
        content: `Here are the essential best practices for modern web development:

### 🚀 Performance First
Optimize your bundle size, use lazy loading, and implement proper caching strategies. Every millisecond counts!

### 🔒 Security Matters
Always use HTTPS, validate inputs, and keep dependencies updated. Security should never be an afterthought.

### 💡 Developer Experience
Use TypeScript for type safety, write comprehensive tests, and maintain clean, documented code.

### 🎨 User-Centric Design
Responsive layouts, accessibility, and intuitive interfaces should be at the core of every project.

What specific area would you like to explore?`,
      },
    ],
    sources: mockSources,
    reasoning: mockReasoning,
    tools: mockTools,
  },
];

// Mock responses with Generative UI components for demo/fallback mode
export const mockGenerativeResponses = [
  // Dashboard with stats + chart + table
  `Here's your comprehensive sales dashboard:

<<<UI:stats-grid:{"metrics":[{"label":"Total Revenue","value":"$124,589","change":23.5,"trend":"up"},{"label":"Active Users","value":"8,492","change":12.3,"trend":"up"},{"label":"Conversion Rate","value":"3.24%","change":-2.1,"trend":"down"},{"label":"Avg. Order Value","value":"$156","change":8.7,"trend":"up"}],"columns":2}>>>

<<<UI:chart:{"type":"line","title":"Revenue Trend (Last 6 Months)","data":[{"month":"Jul","revenue":85000,"orders":645},{"month":"Aug","revenue":92000,"orders":712},{"month":"Sep","revenue":88000,"orders":680},{"month":"Oct","revenue":105000,"orders":823},{"month":"Nov","revenue":118000,"orders":891},{"month":"Dec","revenue":124589,"orders":956}],"xAxisKey":"month","yAxisKeys":["revenue","orders"],"showLegend":true,"showGrid":true,"colors":["#8b5cf6","#06b6d4"]}>>>

<<<UI:table:{"title":"Top Products","columns":[{"key":"product","header":"Product"},{"key":"sales","header":"Sales"},{"key":"revenue","header":"Revenue"},{"key":"growth","header":"Growth","type":"badge"}],"rows":[{"product":"Premium Headphones","sales":"1,234","revenue":"$185,100","growth":"+23%"},{"product":"Wireless Mouse","sales":"2,891","revenue":"$86,730","growth":"+18%"},{"product":"Mechanical Keyboard","sales":"756","revenue":"$113,400","growth":"+45%"},{"product":"USB-C Hub","sales":"1,567","revenue":"$62,680","growth":"+12%"},{"product":"Laptop Stand","sales":"892","revenue":"$35,680","growth":"+8%"}],"searchable":true}>>>

The data shows strong growth across all metrics, with particularly impressive performance in Q4. Revenue is up 23.5% compared to last quarter!`,

  // Contact form
  `I'll create a contact form for you:

<<<UI:form:{"title":"Get In Touch","description":"Fill out the form below and we'll get back to you within 24 hours.","fields":[{"id":"name","name":"name","label":"Full Name","type":"text","placeholder":"John Doe","required":true},{"id":"email","name":"email","label":"Email Address","type":"email","placeholder":"john@example.com","required":true,"helperText":"We'll never share your email"},{"id":"subject","name":"subject","label":"Subject","type":"select","required":true,"options":[{"value":"general","label":"General Inquiry"},{"value":"support","label":"Technical Support"},{"value":"sales","label":"Sales Question"},{"value":"feedback","label":"Feedback"}]},{"id":"message","name":"message","label":"Message","type":"textarea","placeholder":"How can we help you?","required":true,"rows":5},{"id":"newsletter","name":"newsletter","label":"Subscribe to our newsletter","type":"checkbox"}],"submitText":"Send Message","cancelText":"Clear Form"}>>>

This form includes validation for required fields and email format. You can customize the styling and add backend integration as needed.`,

  // Analytics report
  `Here's your comprehensive analytics report:

<<<UI:report:{"title":"Q4 2025 Performance Report","subtitle":"Quarterly Business Review","sections":[{"id":"1","type":"heading","level":2,"content":"Executive Summary"},{"id":"2","type":"paragraph","content":"This quarter showed exceptional growth across all key performance indicators. Revenue increased 34% YoY, driven primarily by strong product launches and improved conversion rates."},{"id":"3","type":"stats-grid","data":{"metrics":[{"label":"Revenue","value":"$2.4M","change":34,"trend":"up"},{"label":"Customers","value":"12,450","change":28,"trend":"up"},{"label":"Retention","value":"94%","change":5,"trend":"up"}],"columns":3}},{"id":"4","type":"heading","level":2,"content":"Revenue Analysis"},{"id":"5","type":"chart","data":{"type":"bar","title":"Monthly Revenue Breakdown","data":[{"month":"Oct","revenue":780000},{"month":"Nov","revenue":820000},{"month":"Dec","revenue":800000}],"xAxisKey":"month","yAxisKeys":["revenue"]}},{"id":"6","type":"paragraph","content":"Revenue remained strong throughout the quarter with consistent month-over-month growth. December showed a slight dip due to holiday seasonality."},{"id":"7","type":"heading","level":2,"content":"Key Metrics"},{"id":"8","type":"table","data":{"columns":[{"key":"metric","header":"Metric"},{"key":"q4","header":"Q4 2025"},{"key":"q3","header":"Q3 2025"},{"key":"change","header":"Change"}],"rows":[{"metric":"Average Order Value","q4":"$193","q3":"$178","change":"+8.4%"},{"metric":"Customer Lifetime Value","q4":"$1,247","q3":"$1,089","change":"+14.5%"},{"metric":"Churn Rate","q4":"6%","q3":"8%","change":"-2.0%"}]}},{"id":"9","type":"divider"},{"id":"10","type":"heading","level":2,"content":"Recommendations"},{"id":"11","type":"paragraph","content":"1. Continue investing in customer retention programs\\n2. Expand product line in high-performing categories\\n3. Optimize pricing strategy for Q1 2026"}]}>>>

The report shows outstanding performance with strong revenue growth and customer acquisition. All key metrics trending positive!`,

  // Product pricing cards
  `Here are our pricing plans:

<<<UI:card:{"title":"Starter Plan","description":"Perfect for individuals and small projects","content":"Get started with essential features","price":"$9/month","features":["5 Projects","10 GB Storage","Email Support","Basic Analytics"],"badge":"Popular","variant":"bordered"}>>>

<<<UI:card:{"title":"Professional Plan","description":"For growing teams and businesses","content":"Everything in Starter, plus advanced features","price":"$29/month","features":["Unlimited Projects","100 GB Storage","Priority Support","Advanced Analytics","Custom Integrations","Team Collaboration"],"badge":"Best Value","variant":"elevated"}>>>

<<<UI:card:{"title":"Enterprise Plan","description":"For large organizations with custom needs","content":"Ultimate power and flexibility","price":"Custom","features":["Everything in Pro","Unlimited Storage","Dedicated Support","White Label","SLA Guarantee","Custom Development"],"badge":"Enterprise","variant":"default"}>>>

All plans include a 14-day free trial with no credit card required!`,

  // Timeline/roadmap
  `Here's our product roadmap for 2026:

<<<UI:timeline:{"title":"Product Roadmap","events":[{"id":"1","title":"Q1 2026: Mobile App Launch","date":"January 2026","description":"Release iOS and Android apps with offline support","status":"in-progress","color":"blue"},{"id":"2","title":"Q2 2026: AI Features","date":"April 2026","description":"Integrate advanced AI-powered recommendations and automation","status":"planned","color":"purple"},{"id":"3","title":"Q2 2026: API v2.0","date":"May 2026","description":"Launch completely redesigned API with GraphQL support","status":"planned","color":"green"},{"id":"4","title":"Q3 2026: Enterprise Suite","date":"August 2026","description":"Advanced security, SSO, and compliance features","status":"planned","color":"orange"},{"id":"5","title":"Q4 2026: Global Expansion","date":"October 2026","description":"Launch in 15 new countries with localization","status":"planned","color":"red"}],"orientation":"vertical"}>>>

We're excited about these upcoming features! Each release will include extensive beta testing with our community.`,

  // Feature comparison table
  `Here's a detailed comparison of our plans:

<<<UI:table:{"title":"Feature Comparison","columns":[{"key":"feature","header":"Feature"},{"key":"starter","header":"Starter"},{"key":"pro","header":"Professional"},{"key":"enterprise","header":"Enterprise"}],"rows":[{"feature":"Projects","starter":"5","pro":"Unlimited","enterprise":"Unlimited"},{"feature":"Storage","starter":"10 GB","pro":"100 GB","enterprise":"Unlimited"},{"feature":"Team Members","starter":"1","pro":"Up to 10","enterprise":"Unlimited"},{"feature":"API Access","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"Custom Domain","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"Priority Support","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"SLA","starter":"❌","pro":"❌","enterprise":"99.9%"},{"feature":"White Label","starter":"❌","pro":"❌","enterprise":"✅"}],"searchable":false}>>>

Choose the plan that best fits your needs. You can upgrade or downgrade at any time!`,
];

export const mockResponses = [
  "That's a great question! Modern web development has evolved significantly. The key is to focus on user experience while maintaining code quality and performance. Let me break this down for you with some practical examples.",
  "I'd be happy to help you understand this concept better. From my experience, the most important thing is to start with a solid foundation and build incrementally. Here's what I recommend based on current best practices.",
  "This is an interesting topic that comes up frequently in web development. The approach depends on your specific use case, but there are some universal principles we can apply. Let me explain the key considerations.",
  "Great choice of topic! This is something many developers struggle with initially. The good news is that once you understand the fundamentals, it becomes much clearer. Let's explore this together.",
  "Excellent question! There are several ways to approach this, and I'll walk you through the most effective ones. The key is understanding the tradeoffs between different solutions.",
];

export const suggestions = [
  "Show me a sales dashboard",
  "Create a contact form",
  "Generate a quarterly report",
  "Display pricing plans",
  "Show product roadmap",
  "Compare our features",
];
