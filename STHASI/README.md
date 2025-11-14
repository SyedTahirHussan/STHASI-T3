# STHASI

STHASI is a Next.js application designed to provide a user-friendly chat interface with a modern layout. This project utilizes Next.js 16.0.1 and incorporates a Shadcn sidebar for navigation. The application is structured to facilitate easy development and maintenance, with mock data used for all elements to simulate user interactions.

## Project Structure

The project is organized as follows:

```
STHASI
├── src
│   ├── app
│   │   ├── layout.tsx          # Main layout of the application
│   │   ├── page.tsx            # Main entry point for the application
│   │   └── globals.css         # Global CSS styles
│   ├── components
│   │   ├── ui
│   │   │   ├── sidebar.tsx     # Sidebar component using Shadcn
│   │   │   ├── button.tsx      # Reusable button component
│   │   │   ├── input.tsx       # Input component for user text entry
│   │   │   └── card.tsx        # Card component for displaying information
│   │   ├── chat
│   │   │   ├── chat-header.tsx  # Chat header component
│   │   │   ├── chat-input.tsx   # Chat input component
│   │   │   ├── chat-suggestions.tsx # Suggestions component for quick responses
│   │   │   └── message-list.tsx  # Message list component displaying chat history
│   │   └── layout
│   │       ├── app-sidebar.tsx  # Integrates the sidebar into the main layout
│   │       └── header.tsx       # Header component for navigation
│   ├── lib
│   │   ├── utils.ts             # Utility functions
│   │   └── mock-data.ts         # Mock data for chat application
│   └── types
│       └── index.ts             # TypeScript types and interfaces
├── public
│   └── favicon.ico              # Favicon for the application
├── package.json                 # npm configuration file
├── tsconfig.json                # TypeScript configuration file
├── next.config.js               # Next.js configuration settings
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── components.json              # Metadata or configuration for components
└── README.md                    # Project documentation
```

## Getting Started

To get started with the STHASI project, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd STHASI
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000` to view the application.

## Features

- Responsive design with a Shadcn sidebar for easy navigation.
- Mock data simulating user interactions in the chat application.
- Modular components for easy maintenance and scalability.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.