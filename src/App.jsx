import { useMemo, useState } from 'react'

import CourseList from './components/CourseList.jsx'
import QuoteBox from './components/QuoteBox.jsx'
import SearchBar from './components/SearchBar.jsx'
import { courses } from './data/courses.js'

export default function App() {
  const [query, setQuery] = useState('')

  const filteredCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return courses

    return courses.filter((course) => {
      const searchable = `${course.title} ${course.category} ${course.description}`.toLowerCase()
      return searchable.includes(normalizedQuery)
    })
  }, [query])

  const quotesApiUrl ='https://dummyjson.com/quotes/random'

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <header className="mx-auto max-w-5xl mb-4">
        <h1 className="text-2xl font-bold tracking-tight">Course Finder</h1>
        <p className="text-sm text-zinc-600 mt-1">Search courses and read a motivational quote.</p>
      </header>

      <main className="mx-auto max-w-5xl grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <section className="bg-white border border-zinc-200 rounded-xl p-4">
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <h2 className="text-sm font-bold">Courses</h2>
            <span className="text-xs text-zinc-500">{filteredCourses.length} found</span>
          </div>

          <SearchBar value={query} onChange={setQuery} placeholder="Search by title, category, or description..." />
          <CourseList courses={filteredCourses} />
        </section>

        <section className="bg-white border border-zinc-200 rounded-xl p-4">
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <h2 className="text-sm font-bold">Motivational Quote</h2>
            <span className="text-xs text-zinc-500">Public API</span>
          </div>

          <QuoteBox apiUrl={quotesApiUrl} />
        </section>
      </main>
    </div>
  )
}
