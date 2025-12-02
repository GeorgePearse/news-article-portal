export interface Article {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  iframeUrl: string;
}

export interface IframeMessage {
  type: 'PING' | 'READY' | 'RESIZE' | 'ERROR';
  payload?: {
    height?: number;
    error?: string;
  };
}
