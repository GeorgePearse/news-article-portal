import { useState } from 'react'

export function Article1() {
  const [count, setCount] = useState(0)

  return (
    <article>
      <h1>Building Interactive Data Visualizations</h1>
      <p className="byline">By Sarah Chen | December 1, 2025</p>

      <img
        src="https://picsum.photos/seed/dataviz/800/400"
        alt="Data visualization example"
      />

      <p>
        Data visualization is one of the most powerful tools for communicating
        complex information. When done well, a single chart can convey insights
        that would take paragraphs of text to explain.
      </p>

      <h2>Interactive Demo</h2>
      <p>This article includes interactive elements. Try clicking the button below:</p>

      <div className="demo-box">
        <p>You clicked {count} times</p>
        <button onClick={() => setCount((c) => c + 1)}>Click me!</button>
      </div>

      <h2>Key Principles</h2>
      <ul>
        <li><strong>Clarity</strong> - Remove unnecessary visual elements</li>
        <li><strong>Accuracy</strong> - Ensure data is represented truthfully</li>
        <li><strong>Efficiency</strong> - Help users find insights quickly</li>
        <li><strong>Aesthetics</strong> - Make it visually appealing</li>
      </ul>

      <p>
        Modern JavaScript libraries like D3.js, Chart.js, and Recharts make it
        easier than ever to create stunning visualizations. React's component
        model pairs particularly well with these tools.
      </p>

      <h2>Getting Started</h2>
      <p>
        To begin creating your own visualizations, start with simple bar charts
        and line graphs. As you become more comfortable, you can explore more
        complex chart types like treemaps, force-directed graphs, and geographic
        visualizations.
      </p>
    </article>
  )
}
