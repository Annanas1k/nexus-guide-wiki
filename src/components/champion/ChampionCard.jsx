import { useRouter } from 'next/navigation'
import { getChampLoading } from '../../utils/helpers'

export const ChampionCard = ({ champion }) => {
  const router = useRouter()
  const cardImageUrl = getChampLoading(champion.id)

  return (
    <div
      className="champion-card-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '240px',
        height: '400px',
        background: '#010a13',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        overflow: 'hidden',
      }}
      onClick={() => router.push(`/champions/${champion.id}`)}
    >
      {/* Imaginea Champion-ului cu gradient de umbră */}
      <div
        className="champion-image-container"
        style={{ position: 'relative', width: '100%', height: '100%' }}
      >
        <img
          src={cardImageUrl}
          alt={champion.name}
          className="champion-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
        />
        <div
          className="champion-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, #010a13 0%, transparent 40%)',
          }}
        ></div>
      </div>

      {/* Numele Champion-ului cu font League */}
      <div
        className="champion-info"
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          padding: '15px',
          background: 'rgba(1, 10, 19, 0.8)',
        }}
      >
        <div className="inner-border" style={{ borderTop: '1px solid #c8a84b4d', paddingTop: '10px' }}>
          <h6
            className="champion-name"
            style={{
              margin: 0,
              color: '#f0e6d2',
              textTransform: 'uppercase',
              fontWeight: '800',
              letterSpacing: '2px',
              fontStyle: 'italic',
              fontSize: '0.9rem',
              textAlign: 'center',
            }}
          >
            {champion.name}
          </h6>
        </div>
      </div>

      {/* Stiluri injectate pentru design-ul LoL */}
      <style>{`
                    .champion-card-wrapper { /* Dimensiune optimizată pentru grid */
                        border: 1px solid #1e2328;
                    }

                    .champion-card-wrapper:hover {
                        transform: translateY(-10px);
                        border-color: #c8a84b;
                        box-shadow: 0 10px 30px rgba(200, 168, 75, 0.2);
                    }

                    .champion-card-wrapper:hover .champion-img {
                        transform: scale(1.05);
                    }
                `}</style>
    </div>
  )
}
