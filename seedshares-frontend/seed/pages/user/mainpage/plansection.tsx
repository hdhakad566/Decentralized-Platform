import React, { useEffect, useState, CSSProperties } from 'react';
import { CheckCircle } from '@mui/icons-material'

type Plan = {
  key: string
  title: string
  price: string
  period: string
  subtitle: string
  features: string[]
  featured?: boolean
}

type FeaturedColumn = {
  heading: string
  features: string[]
}

// four plans
const legacyPlans: Plan[] = [
  {
    key: 'intro',
    title: 'SeedShares Free',
    price: '$0',
    period: '/ Forever',
    subtitle: 'A no‑cost way to get started',
    features: [
      'Easy drag-and-drop editor',
      '2M+ professionally-designed templates',
      '1000+ design types',
      '4.5M+ stock photos & graphics',
      '5GB of cloud storage',
    ],
  },
  {
    key: 'pro',
    title: 'SeedShares Pro',
    price: '$29',
    period: '/ Month',
    subtitle: 'Unlimited creativity for solopreneurs',
    features: [
      'Everything in Free, plus:',
      'Unlimited premium templates',
      '140M+ photos & graphics',
      '1TB of cloud storage',
      'Online customer support',
    ],
    featured: true,
  },
  {
    key: 'premium',
    title: 'SeedShares Premium',
    price: '$39',
    period: '/ Month',
    subtitle: 'For teams that need more power',
    features: [
      'Everything in Pro, plus:',
      'Brand Kits & approvals',
      'Collaborative workflows',
      'AI admin controls',
      'ISO 27001 & SOC 2 compliance',
    ],
  },
  {
    key: 'teams',
    title: 'SeedShares Teams',
    price: '$49',
    period: '/ Month',
    subtitle: 'Enterprise‑grade security & support',
    features: [
      'Everything in Premium, plus:',
      'SSO & SCIM provisioning',
      'Advanced admin controls',
      'Dedicated account team',
      'Custom integrations',
    ],
  },
]

// four featured lists
const featuredColumns: FeaturedColumn[] = [
  {
    heading: "Features you'll love:",
    features: [
      'Easy drag-and-drop editor',
      '2M+ professionally-designed templates',
      '1000+ design types (social posts, docs, presentations, sheets, and more)',
      '4.5M+ stock photos and graphics',
      'AI creative partner for design, image and text generation',
      'Build interactive designs and experiences with AI',
      'Bring multiple formats in one design',
      'Design printing and delivery',
      '5GB of cloud storage',
    ],
  },
  {
    heading: 'Everything in Free, plus:',
    features: [
      'Unlimited access to premium templates',
      '140M+ photos, videos, graphics, audio',
      '1000 Brand Kits to manage your brand',
      'Quickly resize and translate designs',
      'Remove backgrounds in a click',
      'Create, resize, translate and remove backgrounds at scale',
      'Boost creativity and productivity with 25+ AI tools',
      'Plan and schedule social content',
      '1TB of cloud storage',
      'Online customer support',
    ],
  },
  {
    heading: 'Everything in Pro, plus:',
    features: [
      'Scale your brand and centralize assets',
      'Ensure brand consistency with approvals',
      'Edit, comment, and collaborate in real time',
      'Generate on‑brand text and visual assets with AI',
      'Team reports and insights',
      'Import and sync data from your favourite external sources',
      'AI admin controls',
      'ISO 27001 certification and SOC 2 Type II compliance',
      '1TB of cloud storage',
      'Pay as you grow',
      'Online customer support',
    ],
  },
  {
    heading: 'Everything in Teams, plus:',
    features: [
      'Centrally manage multiple teams and brands',
      'Set individual or group design approvals',
      'Control access to platform content and templates',
      'Indemnification for AI output',
      'Advanced security and admin controls (including AI permissions)',
      'Single sign‑on (SSO)',
      'SCIM license provisioning',
      'Custom apps and integrations',
      'Priority customer support',
      'Dedicated customer success manager',
    ],
  },
]

export default function PlanSection({ isYearly }: { isYearly: boolean }) {
  const [updatedPlans, setUpdatedPlans] = useState(legacyPlans);

  useEffect(() => {
    const updated = legacyPlans.map((plan) => {
      const price = parseFloat(plan.price.replace('$', ''));
      const newPrice = isYearly ? price * 10 : price;  // Assuming yearly price is 10x of monthly price
      const newPeriod = isYearly ? '/ Year' : '/ Month';

      return {
        ...plan,
        price: `$${newPrice}`,
        period: newPeriod,
      };
    });
    setUpdatedPlans(updated);
  }, [isYearly]);  // Re-run the effect when isYearly changes
  const [selectedKey, setSelectedKey] = useState<string>('pro')

  // combine plan + featured list by index
  const columns = legacyPlans.map((plan, i) => ({
    plan,
    featured: featuredColumns[i],
  }))

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: 24,
    width: '100%',
    padding: '80px 0 40px', // extra top padding for badge space
  }

  const wrapperStyle = (isFeatured: boolean, isActive: boolean): CSSProperties => ({
    background: isFeatured
      ? 'linear-gradient(to right, #002010, #036539); '
      : '#1f1f1f',
    border: isActive ? '3px solid #ffeb3b' : '1px solid #333',
    borderRadius: 16,
    boxShadow: isFeatured
      ? '0 10px 30px rgba(149,117,205,0.4)'
      : '0 5px 15px rgba(0,0,0,0.3)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 800,
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.3s, box-shadow 0.3s',
  })

  const badgeStyleTopSale: CSSProperties = {
    position: 'absolute',
    top: 11,
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#ffeb3b',
    color: '#000',
    padding: '6px 16px',
    borderRadius: 12,
    fontWeight: 700,
    animation: 'pulse 1.5s infinite',
    zIndex: 2,
  }

  const badgeStyleTrial: CSSProperties = {
    position: 'absolute',
    top: 11,
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#d15151',
    color: '#fff',
    padding: '6px 16px',
    borderRadius: 12,
    fontWeight: 700,
    zIndex: 2,
  }

  const badgeKeyframes = `
    @keyframes pulse {
      0% { transform: translateX(-50%) scale(1); }
      50% { transform: translateX(-50%) scale(1.1); }
      100% { transform: translateX(-50%) scale(1); }
    }
  `
return (
  <>
    <style>{badgeKeyframes}</style>
    <div style={{ color: '#fff', width: '100%' }}>
      <div style={gridStyle}>
        {updatedPlans.map((plan, i) => {
          const isActive = selectedKey === plan.key;
          const isFeaturedCard = !!plan.featured;
          const featured = featuredColumns[i]; // Getting the corresponding featured list

          return (
            <div
              key={plan.key}
              style={wrapperStyle(isFeaturedCard, isActive)}
              onClick={() => setSelectedKey(plan.key)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow =
                  '0 15px 40px rgba(0,0,0,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = isFeaturedCard
                  ? '0 10px 30px rgba(149,117,205,0.4)'
                  : '0 5px 15px rgba(0,0,0,0.3)';
              }}
            >
              {/* Free Trial badge on Free plan */}
              {plan.key === 'intro' && (
                <div style={badgeStyleTrial}>7‑Day Free Trial</div>
              )}
              {/* Top Sale badge on Pro */}
              {plan.key === 'pro' && (
                <div style={badgeStyleTopSale}>Top Sale</div>
              )}

              {/* Plan section */}
              <div style={{ padding: 52, flexGrow: 1 }}>
                <h3 style={{ textAlign: 'center', margin: 0 }}>{plan.title}</h3>
                <div style={{ textAlign: 'center', margin: '8px 0' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                    {plan.price}
                  </span>{' '}
                  <span style={{ color: '#ddd' }}>{plan.period}</span>
                </div>
                <p style={{ textAlign: 'center', color: '#bbb', margin: '0 0 16px' }}>
                  {plan.subtitle}
                </p>
                <ul style={{ padding: 0, margin: '0 0 52px', listStyle: 'none' }}>
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 8,
                        color: '#e0e0e0',
                        fontSize: '0.95rem',
                      }}
                    >
                      <CheckCircle style={{ marginRight: 8, color: '#81c784' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  style={{
                    background: isActive ? '#ffeb3b' : '#168c56',
                    color: isActive ? '#000' : '#fff',
                    border: 'none',
                    borderRadius: 52,
                    padding: '12px 0',
                    fontSize: '1rem',
                    fontWeight: 600,
                    width: '100%',
                  }}
                >
                  {isActive ? 'Booked' : 'Book Demo'}
                </button>
              </div>

              {/* Featured-bullet list */}
              <div style={{ background: '#111', padding: 24 }}>
                <h4 style={{ margin: 0, marginBottom: 12, fontWeight: 600 }}>
                  {featured.heading}
                </h4>
                <ul style={{ padding: 0, listStyle: 'none' }}>
                  {featured.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 8,
                        color: '#e0e0e0',
                        fontSize: '0.95rem',
                      }}
                    >
                      <CheckCircle style={{ marginRight: 8, color: '#81c784' }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </>
);
};