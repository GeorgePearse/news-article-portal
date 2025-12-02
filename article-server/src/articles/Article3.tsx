import { useState } from 'react'

export function Article3() {
  const [prediction, setPrediction] = useState('')
  const [inputValue, setInputValue] = useState('')

  const handlePredict = () => {
    // Simulated ML prediction
    const predictions = [
      'cat (87% confidence)',
      'dog (92% confidence)',
      'bird (78% confidence)',
      'car (95% confidence)',
      'tree (81% confidence)',
    ]
    setPrediction(predictions[Math.floor(Math.random() * predictions.length)])
  }

  return (
    <article>
      <h1>Machine Learning in the Browser</h1>
      <p className="byline">By Dr. Emily Watson | December 1, 2025</p>

      <img
        src="https://picsum.photos/seed/mlbrowser/800/400"
        alt="Machine learning visualization"
      />

      <p>
        Running machine learning models directly in the browser opens up exciting
        possibilities for privacy-preserving AI applications. With TensorFlow.js
        and ONNX Runtime Web, complex models can run entirely client-side.
      </p>

      <h2>Interactive Demo</h2>
      <p>Try our simulated image classifier:</p>

      <div className="demo-box">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter image URL or description..."
          style={{ width: '100%', marginBottom: '10px' }}
        />
        <button onClick={handlePredict}>Classify Image</button>
        {prediction && (
          <p style={{ marginTop: '10px' }}>
            <strong>Prediction:</strong> {prediction}
          </p>
        )}
      </div>

      <h2>Benefits of Client-Side ML</h2>
      <ul>
        <li><strong>Privacy</strong> - Data never leaves the user's device</li>
        <li><strong>Latency</strong> - No network round-trip for predictions</li>
        <li><strong>Offline</strong> - Works without an internet connection</li>
        <li><strong>Cost</strong> - No server infrastructure needed</li>
      </ul>

      <h2>Current Limitations</h2>
      <p>
        Browser-based ML still has constraints. Model sizes are limited by memory,
        and complex models may run slowly on older devices. However, WebGPU
        support is improving performance dramatically.
      </p>

      <h2>Getting Started</h2>
      <p>
        The easiest way to start is with pre-trained models from TensorFlow Hub.
        You can load models for image classification, object detection, pose
        estimation, and more with just a few lines of code.
      </p>
    </article>
  )
}
