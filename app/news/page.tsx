'use client'

import { useEffect, useState, useCallback } from 'react'

interface PriceData {
  usd: number
  usd_24h_change: number
}

interface Prices {
  bitcoin?: PriceData
  ethereum?: PriceData
  solana?: PriceData
  binancecoin?: PriceData
  ripple?: PriceData
}

interface HeroStory {
  headline: string
  byline: string
  summary: string
  tag: string
  url: string
}

interface Article {
  source: string
  headline: string
  summary: string
  time: string
  tag: string
  url: string
}

const SEEDED_PRICES: Prices = {
  bitcoin: { usd: 104200, usd_24h_change: 2.4 },
  ethereum: { usd: 3840, usd_24h_change: 1.8 },
  solana: { usd: 186, usd_24h_change: -0.9 },
  binancecoin: { usd: 612, usd_24h_change: 0.4 },
  ripple: { usd: 0.84, usd_24h_change: 3.1 },
}

const HERO_STORY: HeroStory = {
  headline: 'Bitcoin Surpasses $100K Again as Institutional Demand Reaches Record Levels',
  byline: 'Intelligence Desk',
  summary:
    'Institutional inflows into Bitcoin ETFs hit $2.1B this week, pushing BTC past six figures for the third time. Analysts say this cycle is fundamentally different from 2021.',
  tag: 'Crypto',
  url: 'https://www.yoursite.com',
}

const ALL_ARTICLES: Article[] = [
  {
    source: 'CoinDesk',
    headline: 'Ethereum Staking Yield Compression Signals Maturity, Not Weakness',
    summary: 'ETH staking yields have compressed to 3.2%, a sign that the network is maturing into an institutional-grade asset class.',
    time: '1h ago',
    tag: 'Crypto',
    url: 'https://www.coindesk.com',
  },
  {
    source: 'The Block',
    headline: 'Solana DeFi TVL Hits All-Time High Amid Ecosystem Expansion',
    summary: "Solana's total value locked surpassed $18B this week as new DeFi protocols continue launching on the network.",
    time: '3h ago',
    tag: 'Crypto',
    url: 'https://www.theblock.co',
  },
  {
    source: 'Bloomberg Crypto',
    headline: 'Polymarket Volumes Surge as Traders Bet on Fed Rate Decision',
    summary: 'Prediction market volumes reached $400M this month as crypto-native tools increasingly supplement traditional forecasting.',
    time: '5h ago',
    tag: 'Prediction Markets',
    url: 'https://www.bloomberg.com/crypto',
  },
  {
    source: 'Financial Times',
    headline: 'Corporate Treasury Bitcoin Adoption Accelerates Post-MicroStrategy',
    summary: 'At least 12 publicly traded companies are reportedly evaluating BTC as a treasury reserve asset, according to sources familiar with the discussions.',
    time: '8h ago',
    tag: 'Crypto',
    url: 'https://www.ft.com',
  },
  {
    source: 'MIT Technology Review',
    headline: "AI Agents Are Starting to Manage Real Money — And It's Working",
    summary: 'A new generation of AI-powered trading systems is outperforming human managers in specific macro strategies, raising questions about the future of fund management.',
    time: '2h ago',
    tag: 'AI',
    url: 'https://www.technologyreview.com',
  },
  {
    source: 'The Information',
    headline: "OpenAI's Operator Is Reshaping How Enterprises Think About Automation",
    summary: "Following Operator's enterprise launch, adoption has been faster than GPT-4 in finance and media verticals.",
    time: '4h ago',
    tag: 'AI',
    url: 'https://www.theinformation.com',
  },
  {
    source: 'Wired',
    headline: 'The Agentic Economy: When AI Does the Work and Humans Approve',
    summary: 'From code to content to compliance, autonomous AI agents are reducing the human bottleneck in white-collar work.',
    time: '6h ago',
    tag: 'AI',
    url: 'https://www.wired.com',
  },
  {
    source: 'Reuters',
    headline: 'Anthropic Raises $3B as AI Arms Race Enters Deployment Phase',
    summary: "The Claude maker's latest funding round values the company at $40B, reflecting investor conviction that the winner-takes-most phase has begun.",
    time: '12h ago',
    tag: 'AI',
    url: 'https://www.reuters.com',
  },
  {
    source: 'Your Brand',
    headline: 'Your Creator: The Everything Code Is Playing Out Exactly as Predicted',
    summary: 'In his latest analysis, The creator argues that the liquidity cycle is in its most powerful phase, with crypto as the primary beneficiary.',
    time: '30m ago',
    tag: 'Macro',
    url: 'https://www.yoursite.com',
  },
  {
    source: 'Wall Street Journal',
    headline: 'Fed Officials Signal Two Cuts Remain on Table for 2026',
    summary: 'Minutes from the last FOMC meeting suggest broad agreement that policy restrictiveness should ease, but timing remains data-dependent.',
    time: '7h ago',
    tag: 'Macro',
    url: 'https://www.wsj.com',
  },
  {
    source: 'Bloomberg Economics',
    headline: 'Dollar Weakness Against EM Currencies Broadening, Strategists Warn',
    summary: 'The dollar index has fallen 4.2% year-to-date as de-dollarization narratives gain traction among central banks.',
    time: '9h ago',
    tag: 'Macro',
    url: 'https://www.bloomberg.com',
  },
]

const COIN_CONFIG: { id: keyof Prices; symbol: string; label: string }[] = [
  { id: 'bitcoin', symbol: 'BTC', label: 'Bitcoin' },
  { id: 'ethereum', symbol: 'ETH', label: 'Ethereum' },
  { id: 'solana', symbol: 'SOL', label: 'Solana' },
  { id: 'binancecoin', symbol: 'BNB', label: 'BNB' },
  { id: 'ripple', symbol: 'XRP', label: 'XRP' },
]

const CATEGORIES = ['All', 'Crypto', 'AI', 'Macro', 'Prediction Markets']

const TAG_COLORS: Record<string, string> = {
  Crypto: 'bg-indigo-950/60 text-indigo-300 border-indigo-800/40',
  AI: 'bg-purple-950/60 text-purple-300 border-purple-800/40',
  Macro: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/40',
  'Prediction Markets': 'bg-yellow-950/60 text-yellow-300 border-yellow-800/40',
}

function formatPrice(price: number): string {
  if (price >= 1000) return price.toLocaleString('en-US', { maximumFractionDigits: 0 })
  if (price >= 1) return price.toFixed(2)
  return price.toFixed(4)
}

function PriceTicker({ prices }: { prices: Prices }) {
  return (
    <div className="sticky top-0 z-20 bg-[#111111] border-b border-[#2a2a2a]">
      <div className="flex items-center gap-2 px-4 py-2">
        <div className="flex items-center gap-1.5 flex-shrink-0 mr-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">Live</span>
        </div>
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {COIN_CONFIG.map(({ id, symbol }) => {
            const data = prices[id]
            if (!data) return null
            const positive = data.usd_24h_change >= 0
            return (
              <div key={id} className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-semibold text-[#aaa]">{symbol}</span>
                <span className="text-xs font-mono text-white">${formatPrice(data.usd)}</span>
                <span className={`text-[11px] font-mono font-medium ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
                  {positive ? '+' : ''}{data.usd_24h_change.toFixed(2)}%
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function HeroCard({ story }: { story: HeroStory }) {
  return (
    <a
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#3a3a3a] transition-colors group"
    >
      <div className="mb-3">
        <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${TAG_COLORS[story.tag] || 'bg-[#222] text-[#888] border-[#333]'}`}>
          {story.tag}
        </span>
      </div>
      <h2 className="font-serif font-bold text-2xl text-white leading-tight mb-3 group-hover:text-indigo-200 transition-colors">
        {story.headline}
      </h2>
      <p className="text-sm text-[#888] leading-relaxed mb-4">{story.summary}</p>
      <div className="flex items-center justify-between">
        <p className="text-xs text-[#555]">{story.byline}</p>
        <span className="text-xs text-indigo-400 group-hover:text-indigo-300 transition-colors">Read more →</span>
      </div>
    </a>
  )
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col bg-[#161616] border border-[#2a2a2a] rounded-lg p-4 hover:border-[#3a3a3a] hover:bg-[#191919] transition-all group h-full"
    >
      <div className="mb-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">{article.source}</span>
      </div>
      <h3 className="font-bold text-sm text-[#ddd] leading-snug mb-2 line-clamp-2 group-hover:text-white transition-colors flex-1">
        {article.headline}
      </h3>
      <p className="text-xs text-[#666] leading-relaxed mb-3 line-clamp-2">{article.summary}</p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#444]">{article.time}</span>
          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${TAG_COLORS[article.tag] || 'bg-[#222] text-[#888] border-[#333]'}`}>
            {article.tag}
          </span>
        </div>
        <span className="text-[10px] text-[#444] group-hover:text-indigo-400 transition-colors">Read →</span>
      </div>
    </a>
  )
}

export default function NewsPage() {
  const [prices, setPrices] = useState<Prices>(SEEDED_PRICES)
  const [activeCategory, setActiveCategory] = useState('All')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchPrices = useCallback(async () => {
    try {
      const res = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,binancecoin,ripple&vs_currencies=usd&include_24hr_change=true'
      )
      if (res.ok) {
        const data = await res.json()
        setPrices(data)
        setLastUpdated(new Date())
      }
    } catch {
      // Use seeded data on failure
    }
  }, [])

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 60_000)
    return () => clearInterval(interval)
  }, [fetchPrices])

  const filteredArticles =
    activeCategory === 'All'
      ? ALL_ARTICLES
      : ALL_ARTICLES.filter((a) => a.tag === activeCategory)

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Page header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a] bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold">📰 News</h1>
          <span className="text-xs text-[#555]">Market & Macro Intelligence</span>
        </div>
        {lastUpdated && (
          <span className="text-xs text-[#555]">
            Prices updated {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </div>

      {/* Price ticker */}
      <PriceTicker prices={prices} />

      <div className="p-6 space-y-6">
        {/* Hero story */}
        <HeroCard story={HERO_STORY} />

        {/* Category filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                activeCategory === cat
                  ? 'bg-indigo-700 text-white border-indigo-600'
                  : 'bg-[#1a1a1a] text-[#888] border-[#2a2a2a] hover:text-[#ccc] hover:border-[#3a3a3a]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs text-[#444]">{filteredArticles.length} stories</span>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map((article, i) => (
            <ArticleCard key={i} article={article} />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12 text-[#555]">
            <p className="text-sm">No stories in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
