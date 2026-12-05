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
            // De code staat ook in data-code: zo werkt dit ook als het effect twee keer draait (React Strict Mode in dev).
            const code = (block.getAttribute('data-code') ?? '').replace(/\n$/, '')
            const language = block.getAttribute('data-lang') ?? ''
            // Enkel de eerste keer leegmaken: daarna staat de CodeBlock erin (het effect draait opnieuw na Strict Mode of
            // wanneer Next de pagina terug zichtbaar maakt, en mag die dan niet weggooien).
            if (!block.hasAttribute('data-ready')) {
                block.replaceChildren()
                block.setAttribute('data-ready', '')
            }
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
