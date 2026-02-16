// src/components/chat/SourcesList.tsx
'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';

interface Source {
  documentId: string;
  documentName?: string;
  content: string;
  relevanceScore?: number;
}

interface SourcesListProps {
  sources: Source[];
}

export function SourcesList({ sources }: SourcesListProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-2 border-t pt-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center text-xs text-gray-500 hover:text-gray-700"
      >
        {isExpanded ? <ChevronUp className="w-3 h-3 mr-1" /> : <ChevronDown className="w-3 h-3 mr-1" />}
        {sources.length} source{sources.length > 1 ? 's' : ''}
      </button>
      
      {isExpanded && (
        <div className="mt-2 space-y-2">
          {sources.map((source, idx) => (
            <div key={idx} className="text-xs bg-gray-50 rounded p-2 border border-gray-100">
              <div className="flex items-center mb-1">
                <FileText className="w-3 h-3 text-gray-500 mr-1" />
                <span className="font-medium text-gray-700">
                  {source.documentName || 'Document'} 
                  {source.relevanceScore && (
                    <span className="ml-1 text-gray-500">
                      ({Math.round(source.relevanceScore * 100)}% match)
                    </span>
                  )}
                </span>
              </div>
              <p className="text-gray-600 line-clamp-2">"{source.content}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}