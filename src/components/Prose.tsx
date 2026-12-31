import type { Block } from '../data/types'

export function Prose({ blocks, className = '' }: { blocks: Block[]; className?: string }) {
  return (
    <div className={`prose ${className}`}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2': return <h2 key={i}>{block.text}</h2>
          case 'h3': return <h3 key={i}>{block.text}</h3>
          case 'quote': return <blockquote key={i}>{block.text}</blockquote>
          case 'ul': return <ul key={i}>{block.items?.map((item) => <li key={item}>{item}</li>)}</ul>
          default: return <p key={i}>{block.text}</p>
        }
      })}
    </div>
  )
}
