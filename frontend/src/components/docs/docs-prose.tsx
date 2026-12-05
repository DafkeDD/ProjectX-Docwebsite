'use client'
import * as React from 'react'
import { createPortal } from 'react-dom'
import { useTranslations } from 'next-intl'
import { CopyButton } from '@/components/ui'

/**
 * De tekst van een pagina (HTML uit de Markdown). Elk codeblok krijgt rechtsboven een kopieerknop: die kopieert de
 * code en toont kort een vinkje.
 */
export function DocsProse({ html }: { html: string }) {
    const ref = React.useRef<HTMLElement>(null)
    const [slots, setSlots] = React.useState<{ slot: Element; code: string }[]>([])
    const t = useTranslations('page')

    React.useEffect(() => {
        const blocks = ref.current?.querySelectorAll('.docs-codeblock') ?? []
        setSlots(
            Array.from(blocks).flatMap(block => {
                const slot = block.querySelector('.docs-copy-slot')
                const code = block.querySelector('pre')?.textContent ?? ''
                return slot ? [{ slot, code: code.replace(/\n$/, '') }] : []
            })
        )
    }, [html])

    return (
        <>
            <article ref={ref} className='docs-prose' dangerouslySetInnerHTML={{ __html: html }} />
            {slots.map(({ slot, code }, index) =>
                createPortal(
                    <CopyButton
                        value={code}
                        size='sm'
                        aria-label={t('copy')}
                        title={t('copy')}
                        className='docs-copy'
                    />,
                    slot,
                    index
                )
            )}
        </>
    )
}
