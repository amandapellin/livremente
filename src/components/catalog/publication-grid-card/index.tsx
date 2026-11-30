import { NavLink } from "react-router"
import { Box, Card, CardActionArea, Typography } from "@mui/material"
import type { Publication } from "@/api/generated/model"
import PublicationCover from "@/components/catalog/publication-card/publication-cover"
import TypeBadge from "@/components/catalog/publication-card/type-badge"
import { radii } from "@/theme/tokens"
import { formatPersonName } from "@/utils/format-name"

interface Props {
    publication: Publication
}

export default function PublicationGridCard({ publication }: Props) {
    return (
        <Card variant="outlined" sx={{ borderRadius: radii.card, overflow: 'hidden', height: '100%', minWidth: 0 }}>
            <CardActionArea
                component={NavLink}
                to={`/obra/${publication.id}`}
                sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', p: 1.5, gap: 1 }}
            >
                <PublicationCover title={publication.title} coverUrl={publication.coverUrl} publicationId={publication.id} variant="full" />
                <Box sx={{ alignSelf: 'flex-start' }}>
                    <TypeBadge type={publication.type} format={publication.format} />
                </Box>
                <Typography
                    variant="subtitle2"
                    sx={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        overflowWrap: 'anywhere',
                    }}
                >
                    {publication.title}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>{formatPersonName(publication.author)}</Typography>
            </CardActionArea>
        </Card>
    )
}
