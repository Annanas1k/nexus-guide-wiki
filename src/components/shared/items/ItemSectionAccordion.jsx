import { useTranslation } from 'react-i18next'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ItemGrid } from './ItemGrid'

export const ItemSectionAccordion = ({ section, version, isOpen, onToggle, allItemsMap }) => {
  const { t } = useTranslation()
  return (
    <Collapsible
      className="section-accordion"
      style={{ borderBottom: '1px solid rgba(200,170,85,0.1)' }}
      open={isOpen}
      onOpenChange={onToggle}
    >
      <style>{`
        .section-trigger {
          color: #e8e0cc;
        }

        .section-trigger:hover {
          color: #c8aa55;
        }

        .section-trigger.open {
          color: #c8aa55;
        }

        .section-gold-bar {
          opacity: 0;
        }

        .section-trigger.open .section-gold-bar,
        .section-trigger:hover .section-gold-bar {
          opacity: 1;
        }

        .section-chevron {
          opacity: 0.4;
        }

        .section-trigger.open .section-chevron {
          transform: rotate(180deg);
          opacity: 0.8;
        }

        .section-body[data-state="open"] {
          animation: item-section-open 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        .section-body[data-state="closed"] {
          animation: item-section-close 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        @keyframes item-section-open {
          from { height: 0; }
          to { height: var(--radix-collapsible-content-height); }
        }

        @keyframes item-section-close {
          from { height: var(--radix-collapsible-content-height); }
          to { height: 0; }
        }
      `}</style>

      <CollapsibleTrigger
        className={`section-trigger${isOpen ? ' open' : ''}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '14px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: '600',
          transition: 'color 0.2s',
          textAlign: 'left',
        }}
      >
        <span className="section-trigger-left" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="section-gold-bar"
            style={{
              width: '3px',
              height: '14px',
              background: '#c8aa55',
              borderRadius: '2px',
              transition: 'opacity 0.2s',
            }}
          />
          {section.header}
          <span
            className="section-count"
            style={{
              fontSize: '10px',
              color: 'rgba(200,170,85,0.5)',
              fontWeight: '400',
              letterSpacing: '0.05em',
              marginLeft: '4px',
            }}
          >
            ({section.items.length})
          </span>
        </span>
        <svg
          className="section-chevron"
          style={{ transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)', flexShrink: 0 }}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CollapsibleTrigger>

      <CollapsibleContent className="section-body" style={{ overflow: 'hidden' }}>
        <div className="section-body-inner" style={{ padding: '4px 0 20px 0' }}>
          {section.items.length === 0 ? (
            <div
              className="section-empty"
              style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.2)',
                letterSpacing: '0.05em',
                padding: '8px 0',
                fontStyle: 'italic',
              }}
            >
              {t('items_empty', { defaultValue: 'No items match current filters' })}
            </div>
          ) : (
            <ItemGrid items={section.items} version={version} allItemsMap={allItemsMap} />
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
