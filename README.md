# HITL Task Approval Form

Professional HITL approval form displaying current date/time with an OK button for task completion

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ludwigwilhelm/hitl-task-approval-form)

## Overview

A clean, professional human-in-the-loop (HITL) task approval interface that displays the current date and time alongside an approval button. The application follows enterprise SaaS design patterns with a neutral color palette, minimal styling, and clear information hierarchy. Built on the UiPath SDK template, it demonstrates how to create Action Center task forms with real-time data display and simple approval workflows. The interface is designed to be embedded within UiPath Action Center or used as a standalone approval form for process automation workflows.

## Features

- **Real-time Clock Display**: Live date and time updates with formatted display
- **Professional UI**: Clean, corporate-appropriate design with neutral color palette
- **Task Approval Flow**: Simple OK/Approve button with loading and success states
- **Responsive Layout**: Works seamlessly across all device sizes
- **UiPath Integration Ready**: Built on official UiPath TypeScript SDK
- **OAuth Authentication**: Secure authentication flow with UiPath platform
- **Dark Mode Support**: Automatic theme switching with user preference persistence

## Technology Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - High-quality React components

### UiPath Integration
- **@uipath/uipath-typescript** - Official UiPath SDK
- **OAuth 2.0** - Secure authentication

### State Management & Utilities
- **Zustand** - Lightweight state management
- **date-fns** - Date formatting and manipulation
- **Framer Motion** - Smooth animations
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Deployment
- **Cloudflare Pages** - Edge deployment platform

## Prerequisites

- [Bun](https://bun.sh/) v1.0 or higher
- UiPath Cloud account with OAuth credentials
- Modern web browser

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd hitl-approval-form
```

2. **Install dependencies**
```bash
bun install
```

3. **Configure environment variables**

Create a `.env` file in the root directory (or update the existing one):

```env
VITE_UIPATH_BASE_URL=https://api.uipath.com
VITE_UIPATH_ORG_NAME=your-org-name
VITE_UIPATH_TENANT_NAME=your-tenant-name
VITE_UIPATH_CLIENT_ID=your-client-id
VITE_UIPATH_REDIRECT_URI=http://localhost:3000
VITE_UIPATH_SCOPE=OR.Execution
```

**Note**: For staging/development environments, use `https://staging.api.uipath.com` as the base URL.

## Development

### Start the development server

```bash
bun run dev
```

The application will be available at `http://localhost:3000`

### Build for production

```bash
bun run build
```

### Preview production build

```bash
bun run preview
```

### Lint code

```bash
bun run lint
```

## Usage

### Basic Flow

1. **Authentication**: Users are redirected to UiPath OAuth login on first access
2. **Task Display**: The form shows the current date and time with live updates
3. **Approval**: Click the OK/Approve button to complete the task
4. **Confirmation**: Success message appears after task completion

### Integration with UiPath Processes

This form is designed to be used as a HITL task interface within UiPath automation workflows:

1. **Standalone Mode**: Deploy as a web application for manual task approvals
2. **Embedded Mode**: Integrate within UiPath Action Center for process automation
3. **Custom Workflows**: Extend the form to capture additional approval data

### Customization

The form can be customized by modifying `src/pages/HomePage.tsx`:

- Update date/time formatting in the `formatDate` and `formatTime` functions
- Modify button labels and styling
- Add custom form fields for additional data capture
- Integrate with UiPath Tasks API for real task completion

## Project Structure

```
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ui/          # shadcn/ui components
│   │   └── layout/      # Layout components
│   ├── hooks/           # Custom React hooks
│   │   └── useAuth.tsx  # UiPath authentication hook
│   ├── pages/           # Application pages
│   │   └── HomePage.tsx # Main approval form
│   ├── lib/             # Utility functions
│   └── index.css        # Global styles
├── prompts/             # SDK reference documentation
├── .env                 # Environment configuration
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
└── wrangler.jsonc       # Cloudflare Pages configuration
```

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ludwigwilhelm/hitl-task-approval-form)

#### Manual Deployment

1. **Build the project**
```bash
bun run build
```

2. **Deploy to Cloudflare Pages**
```bash
npx wrangler pages deploy dist
```

3. **Configure environment variables** in Cloudflare Pages dashboard:
   - `VITE_UIPATH_BASE_URL`
   - `VITE_UIPATH_ORG_NAME`
   - `VITE_UIPATH_TENANT_NAME`
   - `VITE_UIPATH_CLIENT_ID`
   - `VITE_UIPATH_REDIRECT_URI` (set to your production URL)
   - `VITE_UIPATH_SCOPE`

#### Automatic Deployment

Connect your repository to Cloudflare Pages for automatic deployments on every push:

1. Go to Cloudflare Pages dashboard
2. Create a new project from your Git repository
3. Configure build settings:
   - **Build command**: `bun run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`
4. Add environment variables
5. Deploy

## UiPath SDK Integration

This project uses the official UiPath TypeScript SDK. Key integration points:

### Authentication
```typescript
import { useAuth } from '@/hooks/useAuth';

function Component() {
  const { sdk, isAuthenticated, login, logout } = useAuth();
  // Use sdk instance for API calls
}
```

### Available Services
- **Tasks** - Action Center task management
- **Processes** - Process execution and monitoring
- **Assets** - Configuration and credentials
- **Queues** - Work queue management
- **Entities** - Data Service operations

Refer to `prompts/sdk-reference/` for detailed API documentation.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the [UiPath SDK documentation](https://docs.uipath.com/)
- Review SDK reference files in `prompts/sdk-reference/`
- Open an issue in this repository

## Acknowledgments

- Built with [UiPath TypeScript SDK](https://www.npmjs.com/package/@uipath/uipath-typescript)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Deployed on [Cloudflare Pages](https://pages.cloudflare.com/)