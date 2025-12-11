"use client";

import { useState, useEffect, useRef } from "react";
import Header from "@/components/header";
import SearchInput from "@/components/search-input";
import ResultsCard from "@/components/results-card";
import Footer from "@/components/footer";
import Sidebar from "@/components/side-bar";
import SuggestionBox from "@/components/suggestion-box";
import SkeletonLoader from "@/components/skeleton-loader";

const API_URL = "http://localhost:8080/api/v1/ask";

interface Response {
  id: string;
  query: string;
  result: string;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [responses, setResponses] = useState<Response[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [responses]);

  const handleAsk = async () => {
    if (!query.trim()) return;

    setIsLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: query,
      });

      if (!res.ok) {
        const errorText = await res.text();

        if (res.status === 429) {
          throw new Error(`Quota Exceeded: Please wait and try again later.`);
        } else {
          throw new Error(`API Request Failed: ${res.status} - ${errorText}`);
        }
      }

      const data = await res.text();
      setResponses((prev) => [
        ...prev,
        { id: Date.now().toString(), query, result: data },
      ]);
      setQuery("");
    } catch (error) {
      console.error("API Call Error:", error);
      setResponses((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          query,
          result: `⚠️ Error: Failed to get response. Details: ${
            (error as Error).message
          }`,
        },
      ]);
      setQuery("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setQuery("");
  };

  const handleSuggestion = (suggestion: string) => {
    setQuery(suggestion);
  };

  const handleRemoveResponse = (id: string) => {
    setResponses((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-background flex flex-col">
      <Header
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && (
  <div className="fixed left-0 top-0 h-full z-40">
    <Sidebar />
  </div>
)}

        <div
          className={`flex-1 flex flex-col overflow-hidden transition-all duration-300`}
        >
          {/* Scrollable results area that takes remaining space */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth"
          >
            {responses.length === 0 && !isLoading ? (
  <div className="flex items-center justify-center h-full">
    <div className="w-full flex justify-center px-4">
      <div className="text-center space-y-4 max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Welcome to AI Assistant
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Ask me anything and I'll help you find the answers
        </p>
      </div>
    </div>
  </div>
) : (

              <>
                {responses.length > 0 && (
                  <div className="px-4 py-6 md:py-8 space-y-4 max-w-4xl mx-auto w-full pb-32">
                    {responses.map((response, index) => (
                      <div
                        key={response.id}
                        className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <ResultsCard
                          result={response.result}
                          query={response.query}
                          onReset={() => handleRemoveResponse(response.id)}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {isLoading && (
                  <div className="px-4 py-6 md:py-8 max-w-4xl mx-auto w-full pb-32">
                    <SkeletonLoader />
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex-shrink-0 fixed bottom-0 left-0 right-0 flex flex-col items-center justify-center px-4 py-6 md:py-8 bg-gradient-to-t from-background via-background/95 to-transparent border-t border-border/20 backdrop-blur-sm z-30">
  <div className="w-full flex justify-center">
    <div className="w-full max-w-2xl space-y-4 transition-all duration-300">
      <SearchInput value={query} onChange={setQuery} onSubmit={handleAsk} isLoading={isLoading} />

      {responses.length === 0 && !isLoading && (
        <SuggestionBox onSuggestionSelect={handleSuggestion} />
      )}
    </div>
  </div>
</div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
