import { ArticleGrid } from './components/ArticleGrid'
import type { Article } from './types/article'

// Sample articles - these will connect to the article server
const sampleArticles: Article[] = [
  {
    id: '1',
    title: 'Building Interactive Data Visualizations',
    description: 'Learn how to create stunning charts and graphs with React and D3.',
    thumbnail: 'https://picsum.photos/seed/article1/400/300',
    iframeUrl: 'http://localhost:5174/article/1',
  },
  {
    id: '2',
    title: 'The Future of Web Development',
    description: 'Exploring emerging trends in frontend frameworks and tooling.',
    thumbnail: 'https://picsum.photos/seed/article2/400/300',
    iframeUrl: 'http://localhost:5174/article/2',
  },
  {
    id: '3',
    title: 'Machine Learning in the Browser',
    description: 'Running ML models directly in web applications with TensorFlow.js.',
    thumbnail: 'https://picsum.photos/seed/article3/400/300',
    iframeUrl: 'http://localhost:5174/article/3',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Article Portal</h1>
          <p className="mt-1 text-gray-600">Interactive news articles in a mini display portal</p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <ArticleGrid articles={sampleArticles} />
      </main>
    </div>
  )
}

export default App
