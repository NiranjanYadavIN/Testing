import fs from 'fs';
import path from 'path';
import { TOOLS } from '../src/registry';

// Map tool IDs to component filenames in src/tools
const customMap: Record<string, string> = {
  "md5-generator": "Md5HashGenerator",
  "sha-generator": "ShaHashGenerator",
  "whatsapp-link-generator": "WhatsAppLinkGenerator",
  "youtube-timestamp": "YouTubeTimestamp",
  "css-clamp-calculator": "CssClampGenerator",
  "css-clamp-generator": "CssClampGenerator",
  "opengraph-preview": "OpenGraphPreview",
  "find-replace": "FindAndReplace",
  "reverse-text": "ReverseTextGenerator",
  "morse-translator": "MorseCodeTranslator",
  "zalgo-generator": "ZalgoTextGenerator",
  "meta-analyzer": "MetaTagAnalyzer",
  "image-to-vectorization": "ImageVectorizer",
  "amazon-fba-calculator": "AmazonFbaCalculator",
  "etsy-fee-calculator": "EtsyFeeCalculator",
  "monetization-calculator": "MonetizationCalculator",
  "svg-vector-studio": "SvgVectorStudio",
  "firebase-pricing-calculator": "FirebasePricingCalculator",
  "arpdau-calculator": "ArpdauCalculator",
  "adsterra-cpm-calculator": "AdsterraCpmCalculator",
  "monetag-cpm-calculator": "MonetagCpmCalculator",
  "unity-cpm-calculator": "UnityCpmCalculator"
};

function getComponentName(toolId: string): string {
  if (customMap[toolId]) {
    return customMap[toolId];
  }
  return toolId.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
}

// Verify every single tool file exists in src/tools
const toolsDir = path.resolve(process.cwd(), 'src/tools');
const toolImports: string[] = [];
const toolCases: string[] = [];

for (const tool of TOOLS) {
  const compName = getComponentName(tool.id);
  const filePath = path.join(toolsDir, `${compName}.tsx`);
  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: Tool component not found: ${filePath} for id ${tool.id}`);
  } else {
    toolImports.push(`const ${compName} = lazy(() => import("../tools/${compName}"));`);
    toolCases.push(`      case "${tool.id}":\n        return <${compName} />;`);
  }
}

// Handle any aliases (like css-clamp-generator and css-clamp-calculator)
if (!TOOLS.find(t => t.id === 'css-clamp-calculator')) {
  toolCases.push(`      case "css-clamp-calculator":\n        return <CssClampGenerator />;`);
}

const componentCode = `"use client";

import React, { Component, ReactNode, lazy, Suspense } from "react";
import { Sliders, RefreshCw, AlertTriangle } from "lucide-react";

// ==========================================
// 125+ Lazy-Loaded High Performance Tool Components
// ==========================================
${Array.from(new Set(toolImports)).join('\n')}

// Robust Error Boundary for Workspace Crash Prevention
interface ErrorBoundaryProps {
  children: ReactNode;
  toolId: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ToolErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error?.message || "Unknown error" };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(\`[Tool Error in \${this.props.toolId}]:\`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white rounded-2xl border border-red-200/80 shadow-lg p-8 text-center max-w-2xl mx-auto my-8">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold font-display text-slate-900 mb-2">
            Tool Encountered a Temporary Issue
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
            A client-side initialization event occurred. You can reload this tool workspace instantly.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-sm shadow-md transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Workspace</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Sleek Skeleton Loading Fallback
function ToolSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 md:p-10 animate-pulse">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-12 h-12 bg-slate-100 rounded-xl" />
        <div className="space-y-2 flex-1">
          <div className="h-5 bg-slate-100 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-4">
        <div className="h-32 bg-slate-50 rounded-xl border border-slate-100" />
        <div className="h-10 bg-slate-100 rounded-xl w-1/4" />
      </div>
    </div>
  );
}

export default function ToolRenderer({ toolId }: { toolId: string }) {
  const renderTool = () => {
    switch (toolId) {
${toolCases.join('\n')}
      default:
        return (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 text-center">
            <Sliders className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">Tool Workspace</h3>
            <p className="text-slate-500 text-sm mt-1">
              Select any tool from the navigation or directory to begin.
            </p>
          </div>
        );
    }
  };

  return (
    <ToolErrorBoundary key={toolId} toolId={toolId}>
      <Suspense fallback={<ToolSkeleton />}>
        {renderTool()}
      </Suspense>
    </ToolErrorBoundary>
  );
}
`;

fs.writeFileSync(path.resolve(process.cwd(), 'src/components/ToolRenderer.tsx'), componentCode, 'utf8');
console.log("Successfully generated src/components/ToolRenderer.tsx with full error boundary and lazy loading!");
