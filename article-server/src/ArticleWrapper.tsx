import { useEffect, type ReactNode } from 'react'

interface ArticleWrapperProps {
  children: ReactNode
}

export function ArticleWrapper({ children }: ArticleWrapperProps) {
  useEffect(() => {
    const sendHeight = () => {
      const height = document.documentElement.scrollHeight
      window.parent.postMessage(
        { type: 'RESIZE', payload: { height } },
        '*' // In production, specify the parent origin
      )
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'PING') {
        // Respond that we're ready
        window.parent.postMessage({ type: 'READY' }, '*')
        // Send initial height
        sendHeight()
      }
    }

    // Listen for parent messages
    window.addEventListener('message', handleMessage)

    // Watch for content size changes
    const resizeObserver = new ResizeObserver(() => {
      sendHeight()
    })
    resizeObserver.observe(document.body)

    // Watch for image loads
    const images = document.querySelectorAll('img')
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', sendHeight)
      }
    })

    // Send initial READY message
    window.parent.postMessage({ type: 'READY' }, '*')
    sendHeight()

    return () => {
      window.removeEventListener('message', handleMessage)
      resizeObserver.disconnect()
    }
  }, [])

  return <>{children}</>
}
