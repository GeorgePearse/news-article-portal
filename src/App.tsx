import { ArticleGrid } from './components/ArticleGrid'
import type { Article } from './types/article'
import { Button } from '@/components/ui/button'

// Sample articles - these will connect to the article server
const sampleArticles: Article[] = [
  {
    id: '1',
    title: 'Building Interactive Data Visualizations',
    description: 'Learn how to create stunning charts and graphs with React and D3.',
    thumbnail: 'https://picsum.photos/seed/article1/800/600',
    iframeUrl: 'http://localhost:5174/article/1',
  },
  {
    id: '2',
    title: 'The Future of Web Development',
    description: 'Exploring emerging trends in frontend frameworks and tooling.',
    thumbnail: 'https://picsum.photos/seed/article2/800/600',
    iframeUrl: 'http://localhost:5174/article/2',
  },
  {
    id: '3',
    title: 'Machine Learning in the Browser',
    description: 'Running ML models directly in web applications with TensorFlow.js.',
    thumbnail: 'https://picsum.photos/seed/article3/800/600',
    iframeUrl: 'http://localhost:5174/article/3',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans selection:bg-zinc-100">
      <nav className="border-b border-zinc-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg tracking-tight">
            <div className="w-5 h-5 bg-zinc-950 rounded-full" />
            Portal
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
             <a href="#" className="hover:text-zinc-900 transition-colors">Technology</a>
             <a href="#" className="hover:text-zinc-900 transition-colors">Design</a>
             <a href="#" className="hover:text-zinc-900 transition-colors">Culture</a>
          </div>
          
          <div className="flex items-center gap-4">
             <Button className="bg-zinc-950 text-white hover:bg-zinc-800 rounded-full px-6">Subscribe</Button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-24">
           <h1 className="text-6xl font-bold tracking-tight text-zinc-950 mb-6 leading-[1.1]">
             The modern interface for critical thought.
           </h1>
           <p className="text-xl text-zinc-500 leading-relaxed max-w-xl">
             A curated collection of deep dives into technology, systems, and design. Uncluttered, unfettered, and uncompromising.
           </p>
        </div>

        <ArticleGrid articles={sampleArticles} />
      </main>

      <footer className="border-t border-zinc-100 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12 flex justify-between items-center text-sm text-zinc-500">
           <p>© 2025 Portal Inc.</p>
           <div className="flex gap-6">
              <a href="#" className="hover:text-zinc-900">Privacy</a>
              <a href="#" className="hover:text-zinc-900">Terms</a>
              <a href="#" className="hover:text-zinc-900">Twitter</a>
           </div>
        </div>
      </footer>
    </div>
  )
}

export default App
