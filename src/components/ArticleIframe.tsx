import { useRef, useState, useEffect } from 'react'
import { LoadingSkeleton } from './LoadingSkeleton'
import type { IframeMessage } from '../types/article'
import { Button } from '@/components/ui/button'

interface ArticleIframeProps {
  url: string
  title: string
}

export function ArticleIframe({ url, title }: ArticleIframeProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isReady, setIsReady] = useState(false)
  const [height, setHeight] = useState<number>(500)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const allowedOrigin = new URL(url).origin

    const handleMessage = (event: MessageEvent) => {
      // Security: validate origin
      if (event.origin !== allowedOrigin) {
        return
      }

      const message = event.data as IframeMessage

      switch (message.type) {
        case 'READY':
          setIsReady(true)
          break
        case 'RESIZE':
          if (message.payload?.height) {
            setHeight(message.payload.height)
          }
          break
        case 'ERROR':
          setError(message.payload?.error || 'Unknown error')
          break
      }
    }

    window.addEventListener('message', handleMessage)

    // Ping the iframe until it's ready
    const pingInterval = setInterval(() => {
      if (iframeRef.current?.contentWindow && !isReady) {
        iframeRef.current.contentWindow.postMessage(
          { type: 'PING' },
          allowedOrigin
        )
      }
    }, 300)

    // Timeout after 10 seconds
    const timeout = setTimeout(() => {
      if (!isReady) {
        setError('Article failed to load. Please try again.')
        clearInterval(pingInterval)
      }
    }, 10000)

    return () => {
      window.removeEventListener('message', handleMessage)
      clearInterval(pingInterval)
      clearTimeout(timeout)
    }
  }, [url, isReady])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 min-h-[300px] bg-background">
        <p className="text-destructive mb-4 font-serif">{error}</p>
        <Button
          variant="outline"
          onClick={() => {
            setError(null)
            setIsReady(false)
          }}
          className="uppercase tracking-wider text-xs font-semibold"
        >
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="relative">
      {!isReady && (
        <div className="absolute inset-0">
          <LoadingSkeleton variant="expanded" />
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={url}
        title={title}
        className={`w-full border-0 transition-opacity duration-300 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ height: `${height}px` }}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  )
}
