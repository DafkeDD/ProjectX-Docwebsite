'use client'
import * as React from 'react'
import { createPortal } from 'react-dom'
import { CodeBlock } from '@/components/ui'

/**
 * De tekst van een pagina (HTML uit de Markdown). Elk codeblok wordt na het laden vervangen door de CodeBlock van
 * ProjectX UI: syntaxkleuren, taallabel en kopieerknop. Tot dan toont de server dezelfde opmaak zonder kleuren.
 */
export function DocsProse({ html }: { html: string }) {
    const ref = React.useRef<HTMLElement>(null)
    const [blocks, setBlocks] = React.useState<{ target: Element; code: string; language: string }[]>([])

    React.useEffect(() => {
        const found = Array.from(ref.current?.querySelectorAll('.docs-codeblock') ?? []).map(block => {
            const code = (block.querySelector('pre')?.textContent ?? '').replace(/\n$/, '')
            const language = block.getAttribute('data-lang') ?? ''
            block.replaceChildren()
            block.className = 'docs-codeblock'
            return { target: block, code, language }
        })
        setBlocks(found)
    }, [html])

    return (
        <>
            <article ref={ref} className='docs-prose' dangerouslySetInnerHTML={{ __html: html }} />
            {blocks.map(({ target, code, language }, index) =>
                createPortal(<CodeBlock code={code} language={language || undefined} />, target, index)
            )}
        </>
    )
}
