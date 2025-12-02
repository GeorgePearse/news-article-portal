import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import type { Article } from '../types/article'
import { ArticleCard } from './ArticleCard'
import { ExpandedArticle } from './ExpandedArticle'

interface ArticleGridProps {
  articles: Article[]
}

export function ArticleGrid({ articles }: ArticleGridProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const expandedArticle = articles.find((a) => a.id === expandedId)

  return (
    <LayoutGroup>
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {articles.map((article) => (
            <motion.div
              key={article.id}
              layout
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={expandedId === article.id ? 'col-span-full' : ''}
            >
              {expandedId === article.id && expandedArticle ? (
                <ExpandedArticle
                  article={expandedArticle}
                  onCollapse={() => setExpandedId(null)}
                />
              ) : (
                <ArticleCard
                  article={article}
                  onExpand={() => setExpandedId(article.id)}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  )
}
