import { useEffect } from 'react'
import { motion } from 'framer-motion'
import type { Article } from '../types/article'
import { ArticleIframe } from './ArticleIframe'

interface ExpandedArticleProps {
  article: Article
  onCollapse: () => void
}

export function ExpandedArticle({ article, onCollapse }: ExpandedArticleProps) {
  // Handle ESC key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCollapse()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onCollapse])

  return (
    <motion.article
      layoutId={`article-${article.id}`}
      className="bg-white rounded-xl overflow-hidden shadow-xl"
    >
      {/* Header with close button */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">{article.title}</h2>
        <button
          onClick={onCollapse}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close article"
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* iframe content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
        className="min-h-[500px]"
      >
        <ArticleIframe url={article.iframeUrl} title={article.title} />
      </motion.div>
    </motion.article>
  )
}
