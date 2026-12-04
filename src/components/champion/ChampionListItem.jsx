import { Badge } from '@/components/ui/badge'
import React from 'react'
import { useRouter } from 'next/navigation'
import { getChampImage } from '../../utils/helpers'

export const ChampionListItem = React.memo(({ champion, version }) => {
  const router = useRouter()
  const iconUrl = getChampImage(version, champion.id)

  return (
    <div
      className="lol-list-item"
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        cursor: 'pointer',
        marginBottom: '4px',
        gap: '20px',
        transition: 'all 0.2s ease',
      }}
      onClick={() => router.push(`/champions/${champion.id}`)}
    >
      {/* Container Imagine cu Border Hextech */}
      <div
        className="img-hex-wrapper"
        style={{
          width: '50px',
          height: '50px',
          padding: '2px',
          border: '1px solid #c8a84b4d',
          background: '#010a13',
        }}
      >
        <img
          src={iconUrl}
          alt={champion.name}
          className="champion-icon"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Info Campion */}
      <div className="champion-details" style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          className="champion-name"
          style={{
            display: 'block',
            color: '#f0e6d2',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontSize: '1rem',
          }}
        >
          {champion.name}
        </span>
        <span
          className="champion-title"
          style={{
            color: '#a09b8c',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            fontStyle: 'italic',
          }}
        >
          {champion.title}
        </span>
      </div>

      {/* Role Tags - Stilizat ca Badge-uri */}
      <div className="tags-container ms-auto" style={{ display: 'flex', gap: '8px' }}>
        {champion.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="tag-badge"
            style={{
              fontSize: '0.65rem',
              color: '#c8a84b',
              border: '1px solid #c8a84b4d',
              padding: '2px 8px',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              background: 'rgba(1, 10, 19, 0.6)',
            }}
          >
            {tag}
          </Badge>
        ))}
      </div>

      <style>{`
        .lol-list-item {
          background: rgba(30, 35, 40, 0.5);
          border: 1px solid transparent;
          border-left: 3px solid transparent;
        }

        .lol-list-item:hover {
          background: rgba(200, 168, 75, 0.05);
          border-color: rgba(200, 168, 75, 0.2);
          border-left: 3px solid #c8a84b;
          transform: translateX(5px);
        }

        .champion-icon {
          filter: brightness(0.8);
        }

        .lol-list-item:hover .champion-icon {
          filter: brightness(1.1);
        }
      `}</style>
    </div>
  )
})
