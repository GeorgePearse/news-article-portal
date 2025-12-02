import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { Article } from '../types/article'

interface ArticleCardProps {
  article: Article
  onExpand: () => void
}

const cardVariants: Variants = {
  rest: { y: 0 },
  hover: { 
    y: -4,
    transition: { duration: 0.2, ease: "easeOut" }
  },
}

const imageVariants: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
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
      className="group cursor-pointer flex flex-col gap-4"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onExpand()
        }
      }}
    >
      <div className="aspect-[3/2] overflow-hidden rounded-xl bg-zinc-100 relative">
        <motion.img
          variants={imageVariants}
          src={article.thumbnail}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
           <span>Technology</span>
           <span className="w-0.5 h-0.5 rounded-full bg-zinc-300" />
           <span>Dec 02, 2025</span>
        </div>
        
        <h3 className="text-xl font-bold tracking-tight text-zinc-900 group-hover:underline decoration-zinc-300 underline-offset-4 decoration-2">
          {article.title}
        </h3>
        
        <p className="text-zinc-500 leading-relaxed text-sm line-clamp-2">
          {article.description}
        </p>
      </div>
    </motion.article>
  )
}
