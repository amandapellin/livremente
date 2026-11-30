import { useMemo, useState } from "react"
import { Box, Stack, Typography } from "@mui/material"
import { colors } from "@/theme/tokens"
import { API_BASE } from "@/api/authed-fetch"

interface Props {
    title: string
    coverUrl?: string | null
    /** Id da publicação, usado para montar a URL do proxy de capa same-origin. */
    publicationId?: string | number | null
    variant?: 'thumb' | 'full'
}

export default function PublicationCover({ title, coverUrl, publicationId, variant = 'thumb' }: Props) {
    const box = variant === 'full'
        ? { width: '100%', aspectRatio: '2 / 3' as const }
        : { width: 86, height: 128, flexShrink: 0 }

    // Cadeia de fallback da capa, nesta ordem:
    //   1) URL crua da fonte (Gutenberg), como já vinha do catálogo;
    //   2) proxy de capa same-origin do backend (/api/publications/{id}/cover),
    //      que serve a imagem pela própria origem, com cache e retry;
    //   3) placeholder genérico (quando as duas falham, ex.: fonte fora do ar).
    const sources = useMemo(() => {
        const list: string[] = []
        if (coverUrl) list.push(coverUrl)
        if (publicationId != null) list.push(`${API_BASE}/api/publications/${publicationId}/cover`)
        return list
    }, [coverUrl, publicationId])

    // Começa no primeiro candidato; cada erro de carregamento avança para o próximo.
    const [index, setIndex] = useState(0)

    // Reinicia a cadeia quando a publicação muda, ajustando o estado durante o
    // render (padrão recomendado pelo React) em vez de um efeito, para não
    // disparar renders em cascata.
    const key = `${coverUrl ?? ''}|${publicationId ?? ''}`
    const [prevKey, setPrevKey] = useState(key)
    if (prevKey !== key) {
        setPrevKey(key)
        setIndex(0)
    }

    const src = sources[index]

    if (src) {
        return (
            <Box
                component="img"
                src={src}
                alt=""
                loading="lazy"
                onError={() => setIndex((i) => i + 1)}
                sx={{ ...box, objectFit: 'cover', borderRadius: 0.5, display: 'block' }}
            />
        )
    }
    return (
        <Stack sx={{
            ...box,
            minWidth: 0,
            p: 1,
            borderRadius: 0.5,
            justifyContent: 'space-between',
            overflow: 'hidden',
            bgcolor: colors.papel[800],
            color: colors.papel[200],
            borderLeft: `4px solid ${colors.leitura.surfaceEscuro}`,
        }}
        >
            <Typography sx={{ fontSize: 11, lineHeight: 1.2, overflow: 'hidden', overflowWrap: 'anywhere' }}>{title}</Typography>
            <Typography sx={{ fontSize: 8, opacity: 0.7, flexShrink: 0 }}>capa · placeholder</Typography>
        </Stack>
    )
}
