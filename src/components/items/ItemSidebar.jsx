import { Checkbox } from '@/components/ui/checkbox'
import { useLanguageContext } from '../../hooks/useLanguageContext'

const FILTER_TAGS = [
  { langKey: 'filter_damage', value: 'Damage' },
  { langKey: 'filter_crit', value: 'CriticalStrike' },
  { langKey: 'filter_as', value: 'AttackSpeed' },
  { langKey: 'filter_onhit', value: 'OnHit' },
  { langKey: 'filter_armor_pen', value: 'ArmorPenetration' },
  { langKey: 'filter_ap', value: 'SpellDamage' },
  { langKey: 'filter_mana', value: 'Mana' },
  { langKey: 'filter_mag_pen', value: 'MagicPenetration' },
  { langKey: 'filter_health', value: 'Health' },
  { langKey: 'filter_armor', value: 'Armor' },
  { langKey: 'filter_mr', value: 'SpellBlock' },
  { langKey: 'filter_haste', value: 'CooldownReduction' },
  { langKey: 'filter_movement', value: 'Boots' },
  { langKey: 'filter_lifesteal', value: 'LifeSteal' },
]

export const ItemSidebar = ({ selectedTags, onTagToggle, onClear }) => {
  const { t } = useLanguageContext()

  return (
    <div
      className="item-sidebar"
      style={{ padding: '20px 16px 20px 20px', fontFamily: "'Syne', 'Rajdhani', sans-serif" }}
    >
      <style>{`
        .sidebar-clear {
          color: rgba(200,50,50,0.7);
        }

        .sidebar-clear:hover { color: #e05555; }

        .sidebar-tag-row:hover {
          background: rgba(200,170,85,0.04);
        }

        .sidebar-checkbox {
          border: 1px solid rgba(200,170,85,0.3);
          border-radius: 2px;
          background: transparent;
        }

        .sidebar-checkbox[data-state="checked"] {
          background: rgba(200,170,85,0.2);
          border-color: rgba(200,170,85,0.7);
        }

        .sidebar-tag-label {
          color: rgba(200,190,165,0.65);
        }

        .sidebar-tag-row:hover .sidebar-tag-label,
        .sidebar-tag-row.active .sidebar-tag-label {
          color: #c8aa55;
        }
      `}</style>

      <button
        className="sidebar-clear"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'none',
          border: 'none',
          fontSize: '11px',
          fontWeight: '700',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          padding: 0,
          marginBottom: '18px',
          fontFamily: 'inherit',
          transition: 'color 0.15s',
        }}
        onClick={onClear}
      >
        ✕ {t('btn_clear')}
      </button>

      <div className="sidebar-tags" style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {FILTER_TAGS.map((tag) => {
          const checked = selectedTags.has(tag.value)
          return (
            <label
              key={tag.value}
              className={`sidebar-tag-row${checked ? ' active' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                padding: '7px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer',
                transition: 'background 0.15s',
                borderRadius: '3px',
                paddingLeft: '2px',
              }}
            >
              <Checkbox
                className="sidebar-checkbox"
                checked={checked}
                onCheckedChange={() => onTagToggle(tag.value)}
              />
              <span
                className="sidebar-tag-label"
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.02em',
                  fontWeight: '500',
                  transition: 'color 0.15s',
                  lineHeight: '1',
                }}
              >
                {/* Traducem eticheta folosind cheia de limbă */}
                {t(tag.langKey)}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
