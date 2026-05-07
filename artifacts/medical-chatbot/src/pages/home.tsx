import React, { useState, useEffect, useRef } from "react";
import { Plus, MessageSquare, Trash2, Send, Activity, Info, Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useListOpenaiConversations, 
  useCreateOpenaiConversation,
  useGetOpenaiConversation,
  useDeleteOpenaiConversation,
  getListOpenaiConversationsQueryKey,
  getGetOpenaiConversationQueryKey
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function Home() {
  const queryClient = useQueryClient();
  const [activeConversationId, setActiveConversationId] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: conversations, isLoading: conversationsLoading } = useListOpenaiConversations();
  const createConversation = useCreateOpenaiConversation();
  const deleteConversation = useDeleteOpenaiConversation();
  
  const { data: activeConversation, isLoading: activeConversationLoading } = useGetOpenaiConversation(
    activeConversationId as number,
    { query: { enabled: activeConversationId !== null } }
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages, streamingMessage, isStreaming]);

  const handleCreateNewChat = async (initialMessage?: string) => {
    const title = initialMessage ? initialMessage.slice(0, 40) : "New Conversation";
    createConversation.mutate({ data: { title } }, {
      onSuccess: async (newConv) => {
        setActiveConversationId(newConv.id);
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        if (initialMessage) {
          await sendMessage(newConv.id, initialMessage);
        }
      }
    });
  };

  const handleDeleteConversation = (id: number) => {
    deleteConversation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        if (activeConversationId === id) {
          setActiveConversationId(null);
        }
      }
    });
  };

  const sendMessage = async (conversationId: number, content: string) => {
    setIsStreaming(true);
    setStreamingMessage("");
    
    // Optimistic user message update could go here, but since we rely on DB, 
    // the text will appear once stream completes and we invalidate. 
    // Wait, the user message is saved to DB immediately by the API.
    // We should probably just invalidate the query to get the user message immediately,
    // then stream the assistant message.
    queryClient.invalidateQueries({ queryKey: getGetOpenaiConversationQueryKey(conversationId) });

    try {
      const response = await fetch(`/api/openai/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMsg = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const text = decoder.decode(value);
        const lines = text.split("\n").filter(l => l.trim() && l.startsWith("data: "));
        
        for (const line of lines) {
          try {
            const data = JSON.parse(line.slice(6));
            if (data.done) break;
            if (data.content) {
              assistantMsg += data.content;
              setStreamingMessage(assistantMsg);
            }
          } catch (e) {
            // Ignore parsing errors for incomplete chunks
          }
        }
      }
    } catch (error) {
      console.error("Error streaming message:", error);
    } finally {
      setIsStreaming(false);
      setStreamingMessage("");
      queryClient.invalidateQueries({ queryKey: getGetOpenaiConversationQueryKey(conversationId) });
      queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    const msg = inputValue.trim();
    setInputValue("");
    
    if (!activeConversationId) {
      handleCreateNewChat(msg);
    } else {
      await sendMessage(activeConversationId, msg);
    }
  };

  const suggestedQuestions = [
    "What are the symptoms of diabetes?",
    "How do I treat a minor burn?",
    "What medications interact with blood thinners?",
    "When should I see a doctor for chest pain?"
  ];

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Activity className="h-6 w-6" />
            <span className="font-semibold text-lg text-foreground">MedBot</span>
          </div>
        </div>
        <div className="p-3">
          <Button 
            className="w-full justify-start" 
            onClick={() => setActiveConversationId(null)}
            variant={activeConversationId === null ? "secondary" : "outline"}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Chat
          </Button>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-2 pb-4">
            {conversationsLoading ? (
              <div className="flex justify-center p-4"><Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /></div>
            ) : conversations?.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No conversations yet.</p>
            ) : (
              conversations?.map((conv) => (
                <div 
                  key={conv.id} 
                  className={`group flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors ${
                    activeConversationId === conv.id ? "bg-secondary text-secondary-foreground" : "hover:bg-muted"
                  }`}
                  onClick={() => setActiveConversationId(conv.id)}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <MessageSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="text-sm truncate">{conv.title}</span>
                  </div>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-destructive/10" onClick={(e) => e.stopPropagation()}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete conversation?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete your conversation history.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.id); }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-background relative">
        {/* Medical Disclaimer Banner */}
        <div className="bg-blue-50 dark:bg-blue-950 border-b border-blue-100 dark:border-blue-900 p-2 text-center text-xs text-blue-800 dark:text-blue-300 flex items-center justify-center gap-2 shrink-0">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>MedBot provides general health information only. Always consult a licensed medical professional for diagnosis and treatment.</span>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden border-b border-border p-3 flex items-center justify-between bg-card">
          <div className="flex items-center gap-2 text-primary">
            <Activity className="h-5 w-5" />
            <span className="font-semibold text-foreground">MedBot</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => setActiveConversationId(null)}>
            <Plus className="h-4 w-4 mr-2" /> New
          </Button>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {!activeConversationId && !isStreaming ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[50vh] text-center px-4">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <Activity className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Your AI Health Assistant</h2>
                <p className="text-muted-foreground max-w-md mb-8">
                  Get clear, reliable answers to your health questions. How can I help you today?
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                  {suggestedQuestions.map((q, i) => (
                    <Button 
                      key={i} 
                      variant="outline" 
                      className="h-auto py-3 px-4 justify-start text-left whitespace-normal font-normal hover:border-primary hover:text-primary transition-colors"
                      onClick={() => {
                        setInputValue(q);
                      }}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            ) : activeConversationLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <>
                {activeConversation?.messages.map((msg, index) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                        msg.role === 'user' 
                          ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                          : 'bg-card border border-border shadow-sm rounded-tl-sm text-card-foreground'
                      }`}
                    >
                      <div className="whitespace-pre-wrap leading-relaxed text-sm">
                        {msg.content}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isStreaming && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm px-5 py-3.5 bg-card border border-border shadow-sm text-card-foreground">
                      <div className="whitespace-pre-wrap leading-relaxed text-sm">
                        {streamingMessage}
                        {streamingMessage === "" && (
                          <div className="flex space-x-1 h-5 items-center">
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} className="h-px" />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 bg-background border-t border-border">
          <div className="max-w-3xl mx-auto relative flex items-center">
            <Input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask a medical question..."
              className="pr-12 py-6 rounded-full border-border shadow-sm focus-visible:ring-primary bg-card"
              disabled={isStreaming}
            />
            <Button 
              size="icon"
              className="absolute right-1.5 h-9 w-9 rounded-full"
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isStreaming}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-center mt-2">
            <span className="text-[10px] text-muted-foreground">Responses are generated by AI and may be inaccurate.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
