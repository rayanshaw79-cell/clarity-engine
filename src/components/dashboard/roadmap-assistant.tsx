'use client';

import { useChat } from '@ai-sdk/react';
import { TextStreamChatTransport } from 'ai';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const QUICK_ACTIONS = [
    { label: '📅 What should I do today?', prompt: 'Based on my current month in the plan, what should I focus on today? Be specific with action items.' },
    { label: '📊 Am I on track?', prompt: 'Help me check if I\'m on track with my execution plan. Ask me what I\'ve completed so far.' },
    { label: '🔧 Break down next action', prompt: 'Break down the next major action item from my plan into smaller, concrete sub-tasks I can start right now.' },
    { label: '💡 I\'m stuck', prompt: 'I\'m feeling stuck and not making progress. Help me identify the blocker and suggest a way forward based on my plan.' },
];

export function RoadmapAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { messages, sendMessage, status } = useChat({
        transport: new TextStreamChatTransport({ api: '/api/chat' }),
    });

    const isStreaming = status === 'streaming' || status === 'submitted';

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSend = (text: string) => {
        if (!text.trim() || isStreaming) return;
        sendMessage({ role: 'user', parts: [{ type: 'text', text: text.trim() }] });
        setInputValue('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSend(inputValue);
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white text-2xl transition-all duration-300 hover:scale-110"
                style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    boxShadow: '0 4px 24px rgba(99, 102, 241, 0.4)',
                }}
                aria-label={isOpen ? 'Close assistant' : 'Open AI assistant'}
            >
                {isOpen ? '✕' : '🤖'}
            </button>

            {/* Chat Panel */}
            {isOpen && (
                <div
                    className="fixed bottom-24 right-6 z-50 w-[400px] max-h-[600px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
                    style={{
                        background: 'rgba(15, 15, 25, 0.95)',
                        backdropFilter: 'blur(20px)',
                        borderColor: 'rgba(99, 102, 241, 0.2)',
                    }}
                >
                    {/* Header */}
                    <div
                        className="px-5 py-4 border-b flex items-center gap-3"
                        style={{ borderColor: 'rgba(99, 102, 241, 0.15)' }}
                    >
                        <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
                            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
                        >
                            🤖
                        </div>
                        <div>
                            <p className="font-semibold text-sm text-white">Clarity Coach</p>
                            <p className="text-xs text-gray-400">Your AI execution partner</p>
                        </div>
                        <div className="ml-auto flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs text-green-400">Online</span>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-[300px] max-h-[400px]">
                        {messages.length === 0 ? (
                            <div className="space-y-3">
                                <p className="text-sm text-gray-300 text-center mb-4">
                                    I know your entire roadmap. Ask me anything about executing your plan.
                                </p>
                                <div className="grid grid-cols-1 gap-2">
                                    {QUICK_ACTIONS.map((action) => (
                                        <button
                                            key={action.label}
                                            onClick={() => handleSend(action.prompt)}
                                            className="text-left text-xs px-3 py-2.5 rounded-lg border transition-all duration-200 hover:scale-[1.02]"
                                            style={{
                                                borderColor: 'rgba(99, 102, 241, 0.2)',
                                                background: 'rgba(99, 102, 241, 0.05)',
                                                color: '#c4b5fd',
                                            }}
                                        >
                                            {action.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${message.role === 'user'
                                            ? 'text-white'
                                            : 'text-gray-200'
                                            }`}
                                        style={{
                                            background:
                                                message.role === 'user'
                                                    ? 'linear-gradient(135deg, #3b82f6, #6366f1)'
                                                    : 'rgba(255, 255, 255, 0.06)',
                                            borderBottomRightRadius: message.role === 'user' ? '4px' : undefined,
                                            borderBottomLeftRadius: message.role === 'assistant' ? '4px' : undefined,
                                        }}
                                    >
                                        <div className="whitespace-pre-wrap break-words">
                                            {message.parts.map((part: { type: string; text?: string }, i: number) =>
                                                part.type === 'text' ? <span key={i}>{part.text}</span> : null
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}

                        {isStreaming && messages[messages.length - 1]?.role === 'user' && (
                            <div className="flex justify-start">
                                <div
                                    className="rounded-2xl px-4 py-3 text-sm"
                                    style={{ background: 'rgba(255, 255, 255, 0.06)' }}
                                >
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={handleSubmit}
                        className="px-4 py-3 border-t flex items-center gap-2"
                        style={{ borderColor: 'rgba(99, 102, 241, 0.15)' }}
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask about your roadmap..."
                            className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none px-3 py-2 rounded-lg"
                            style={{ background: 'rgba(255, 255, 255, 0.05)' }}
                            disabled={isStreaming}
                        />
                        <Button
                            type="submit"
                            size="sm"
                            disabled={isStreaming || !inputValue.trim()}
                            className="h-8 px-3 text-xs rounded-lg"
                            style={{
                                background: inputValue.trim() ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : undefined,
                            }}
                        >
                            Send
                        </Button>
                    </form>
                </div>
            )}
        </>
    );
}
