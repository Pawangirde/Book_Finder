"use client"

import { useState } from "react"
import SearchBar from "./components/SearchBar"
import BookGrid from "./components/BookGrid"
import SearchTabs from "./components/SearchTab"

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchType, setSearchType] = useState("title")
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (query) => {
    if (!query.trim()) return

    setLoading(true)
    setHasSearched(true)

    try {
      let url = ""

      switch (searchType) {
        case "title":
          url = `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20`
          break
        case "author":
          url = `https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=20`
          break
        case "isbn":
          url = `https://openlibrary.org/search.json?isbn=${encodeURIComponent(query)}&limit=20`
          break
        case "keyword":
          url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`
          break
      }

      const response = await fetch(url)
      const data = await response.json()

      const formattedBooks = (data.docs || []).map((doc) => ({
        key: doc.key,
        title: doc.title,
        author: doc.author_name?.[0] || "Unknown Author",
        authors: doc.author_name || [],
        year: doc.first_publish_year,
        cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
        isbn: doc.isbn?.[0],
        pages: doc.number_of_pages_median,
        description: doc.first_sentence?.[0],
      }))

      setBooks(formattedBooks)
    } catch (error) {
      console.error("Search error:", error)
      setBooks([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border/50 bg-white/50 backdrop-blur-sm dark:bg-card/50">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <span className="text-lg font-bold text-primary-foreground">📚</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">BookFinder</h1>
          </div>
         
         
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search Section */}
        <div className="mb-12 space-y-6">
          <SearchTabs searchType={searchType} onSearchTypeChange={setSearchType} />
          <SearchBar onSearch={handleSearch} loading={loading} searchType={searchType} />
        </div>

        {/* Results Section */}
        {hasSearched && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                {loading ? "Searching..." : `Found ${books.length} books`}
              </h2>
            </div>
            <BookGrid books={books} loading={loading} />
          </div>
        )}

        {/* Empty State */}
        {!hasSearched && !loading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-card/50 py-20 text-center">
            <div className="mb-4 text-5xl">📖</div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">Start Your Search</h3>
            <p className="text-muted-foreground">
              Search by title, author, ISBN, or keyword to find your next great read
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
