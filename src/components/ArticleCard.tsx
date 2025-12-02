import { motion } from 'framer-motion'
import type { Article } from '../types/article'

interface ArticleCardProps {
  article: Article
  onExpand: () => void
}

const cardVariants = {
  rest: {
    scale: 1,
    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  },
  hover: {
    scale: 1.03,
    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    transition: { duration: 0.2, ease: 'easeOut' },
  },
}

const thumbnailVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.1,
    transition: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
  },
}

export function ArticleCard({ article, onExpand }: ArticleCardProps) {
  return (
    <motion.article
      layoutId={`article-${article.id}`}
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={onExpand}
      className="bg-white rounded-xl overflow-hidden cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onExpand()
        }
      }}
      aria-label={`Expand article: ${article.title}`}
    >
      {/* Thumbnail with zoom effect */}
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          variants={thumbnailVariants}
          src={article.thumbnail}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {article.title}
        </h2>
        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
          {article.description}
        </p>
      </div>
    </motion.article>
  )
}
