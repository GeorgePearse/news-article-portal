import { useEffect } from 'react'
import { motion } from 'framer-motion'
import type { Article } from '../types/article'
import { ArticleIframe } from './ArticleIframe'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface ExpandedArticleProps {
  article: Article
  onCollapse: () => void
}

export function ExpandedArticle({ article, onCollapse }: ExpandedArticleProps) {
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
      className="bg-white rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5 relative z-50"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 bg-white sticky top-0 z-20">
        <h2 className="font-semibold text-zinc-900 truncate pr-4">{article.title}</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onCollapse}
          className="rounded-full hover:bg-zinc-100 -mr-2"
        >
          <X className="h-5 w-5 text-zinc-500" />
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="min-h-[600px] bg-white"
      >
        <ArticleIframe url={article.iframeUrl} title={article.title} />
      </motion.div>
    </motion.article>
  )
}
