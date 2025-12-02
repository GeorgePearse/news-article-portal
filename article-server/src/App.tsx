import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import { ArticleWrapper } from './ArticleWrapper'
import { Article1 } from './articles/Article1'
import { Article2 } from './articles/Article2'
import { Article3 } from './articles/Article3'

// Article registry
const articles: Record<string, React.ComponentType> = {
  '1': Article1,
  '2': Article2,
  '3': Article3,
}

function ArticlePage() {
  const { id } = useParams<{ id: string }>()
  const ArticleComponent = id ? articles[id] : null

  if (!ArticleComponent) {
    return (
      <ArticleWrapper>
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h1>Article Not Found</h1>
          <p>The requested article could not be found.</p>
        </div>
      </ArticleWrapper>
    )
  }

  return (
    <ArticleWrapper>
      <ArticleComponent />
    </ArticleWrapper>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route
          path="/"
          element={
            <div style={{ padding: '40px', textAlign: 'center' }}>
              <h1>Article Server</h1>
              <p>This server provides article content for the portal.</p>
              <p>Access articles at /article/1, /article/2, etc.</p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
