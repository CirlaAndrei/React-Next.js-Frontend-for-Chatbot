// src/components/chat/MessageBubble.tsx
'use client';

import { format } from 'date-fns';
import { User, Bot } from 'lucide-react';  // Make sure Bot is imported here

interface MessageBubbleProps {
  message: string;
  sender: 'user' | 'bot';
  timestamp?: Date;
  isStreaming?: boolean;
}

export function MessageBubble({ message, sender, timestamp = new Date(), isStreaming }: MessageBubbleProps) {
  return (
    <div className={`flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      {sender === 'bot' && (
        <div className="flex-shrink-0 mr-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
      
      <div className={`max-w-[70%] ${sender === 'user' ? 'order-1' : 'order-2'}`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            sender === 'user'
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none'
              : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
          }`}
        >
          <p className="text-sm whitespace-pre-wrap break-words">
            {message}
            {isStreaming && message && (
              <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse">▋</span>
            )}
          </p>
        </div>
        <div
          className={`text-xs text-gray-500 mt-1 ${
            sender === 'user' ? 'text-right' : 'text-left'
          }`}
        >
          {format(timestamp, 'h:mm a')}
        </div>
      </div>

      {sender === 'user' && (
        <div className="flex-shrink-0 ml-3 order-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
    </div>
  );
}