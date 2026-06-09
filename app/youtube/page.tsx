'use client'

import { useEffect, useState, useCallback } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface Guest {
  name: string
  rationale: string
  youtube?: string
  x?: string
}

interface ContentIdea {
  title: string
  tags: string[]
}

interface TopVideo {
  title: string
  views: string
  category: string
  url: string
}

interface Channel {
  id: string
  name: string
  handle: string
  url: string
  color: string
  brand: string
  ideas: ContentIdea[]
  guests: Guest[]
  trendingTopics: Record<string, string[]>
  topVideos: TopVideo[]
}

const CHANNELS: Channel[] = [
  {
    id: 'real-vision',
    name: 'Primary Channel',
    handle: '@YourBrandFinance',
    url: 'https://www.youtube.com/@YourBrandFinance',
    color: '#6366f1',
    brand: 'deep macro, global finance, geopolitics',
    ideas: [
      { title: 'The Dollar Endgame: Why Every Central Bank Is Nervous', tags: ['macro', 'USD', 'geopolitics'] },
      { title: 'Bitcoin at the Reserve Table — Institutional Adoption Explained', tags: ['bitcoin', 'institutional', 'macro'] },
      { title: 'Ray Dalio Was Right: The Debt Cycle Playbook', tags: ['debt', 'cycles', 'dalio'] },
      { title: 'Gold vs BTC: The Hard Asset Battle of 2026', tags: ['gold', 'bitcoin', 'inflation'] },
      { title: 'Why Every Sovereign Wealth Fund Is Quietly Buying Crypto', tags: ['SWF', 'crypto', 'institutions'] },
    ],
    guests: [
      { name: 'Luke Gromen', rationale: 'Dollar milkshake theory, fiscal dominance — perfect Your Brand macro.', youtube: 'https://www.youtube.com/@FFTTllc', x: 'https://x.com/LukeGromen' },
      { name: 'Felix Zulauf', rationale: 'Global macro legend, consistently prescient on rates and cycles.' },
      { name: 'Lyn Alden', rationale: 'Bridges TradFi and crypto macro beautifully. Massive audience crossover.', youtube: 'https://www.youtube.com/@LynAldenMacro', x: 'https://x.com/LynAldenMacro' },
      { name: 'Michael Pettis', rationale: 'China debt expert. Contrarian takes that spark debate.', x: 'https://x.com/michaelxpettis' },
    ],
    trendingTopics: {
      'Crypto': ['Bitcoin ETF flows hitting record highs', 'Ethereum staking yield compression', 'Solana ecosystem expansion', 'Stablecoin legislation update'],
      'AI': ['AI agents replacing analysts', 'LLM cost curves collapsing', 'OpenAI o3 benchmark results', 'AI in quantitative trading'],
      'Macro': ['Fed pause probability rising', 'Dollar weakening vs EM', 'Japan yield curve control end', 'China credit impulse watch'],
      'Prediction Markets': ['Polymarket on Fed rate cuts', 'Election betting market accuracy', 'Manifold for earnings forecasts'],
      'Geopolitics': ['De-dollarization pace', 'BRICS+ expansion signals', 'Middle East energy dynamics'],
      'Energy': ['Uranium bull case strengthening', 'Oil demand peak debate', 'Natural gas LNG exports'],
    },
    topVideos: [
      { title: 'Why Every Macro Investor Needs Bitcoin Now', views: '2.1M', category: 'Macro/Crypto', url: 'https://www.youtube.com/results?search_query=real+vision+macro+bitcoin+investor' },
      { title: 'The Dollar Endgame with Luke Gromen', views: '1.8M', category: 'Macro', url: 'https://www.youtube.com/results?search_query=real+vision+dollar+endgame+luke+gromen' },
      { title: 'Your Creator: This Is The Biggest Opportunity of Your Lifetime', views: '3.2M', category: 'Crypto/Macro', url: 'https://www.youtube.com/results?search_query=real+vision+your-creator+pal+biggest+opportunity' },
      { title: 'Bitcoin vs Gold: The Hard Asset Battle', views: '1.4M', category: 'Crypto', url: 'https://www.youtube.com/results?search_query=real+vision+bitcoin+vs+gold+hard+asset' },
    ],
  },
  {
    id: 'rpjm',
    name: 'SecondaryChannel',
    handle: '@YourSecondaryChannel',
    url: 'https://www.youtube.com/@YourSecondaryChannel',
    color: '#8b5cf6',
    brand: 'Your Creator, crypto, macro, future of money',
    ideas: [
      { title: 'The Everything Code: Why Crypto Is the Trade of the Decade', tags: ['crypto', 'macro', 'your-creator'] },
      { title: 'Ethereum: The Digital Bond Market Nobody Talks About', tags: ['ethereum', 'staking', 'macro'] },
      { title: 'Reflexivity in Crypto — George Soros Would Understand Bitcoin', tags: ['reflexivity', 'bitcoin', 'cycles'] },
      { title: 'AI + Crypto: The Convergence Play No One Is Ready For', tags: ['AI', 'crypto', 'technology'] },
      { title: 'What Happens When Gen Z Inherits the Financial System?', tags: ['demographics', 'crypto', 'future'] },
    ],
    guests: [
      { name: 'Arthur Hayes', rationale: 'Crypto liquidity and macro cycles — aligns perfectly with Everything Code thesis.', youtube: 'https://www.youtube.com/results?search_query=arthur+hayes+crypto', x: 'https://x.com/CryptoHayes' },
      { name: 'Mike Ippolito (Bankless)', rationale: 'Bankless co-host. Ethereum deep dives with broad reach.', youtube: 'https://www.youtube.com/@Bankless', x: 'https://x.com/mikeippolito_' },
      { name: 'Cathie Wood', rationale: 'Innovation + crypto convergence. Would be a big get.', youtube: 'https://www.youtube.com/@ARKInvest', x: 'https://x.com/CathieDWood' },
      { name: 'Santiago Gomez', rationale: 'SecondaryChannel macro + crypto narrative alignment. Strong personal brand.', youtube: 'https://www.youtube.com/results?search_query=santiago+macro', x: 'https://x.com/santiagomacro' },
    ],
    trendingTopics: {
      'Crypto': ['Bitcoin halving cycle positioning', 'Solana DeFi TVL surging', 'ETH ETF staking yields', 'Altcoin season signals'],
      'Personal Finance': ['Crypto allocation for retail', 'Dollar cost averaging Bitcoin', 'Self-custody guide 2026', 'Crypto tax optimization'],
      'Macro': ['Everything Code thesis update', 'Liquidity cycle timing', 'Global M2 expansion', 'Risk assets vs USD'],
      'AI': ['AI + crypto convergence', 'Tokenized AI compute', 'On-chain AI agents', 'AI prediction markets'],
      'Prediction Markets': ['Polymarket crypto calls', 'Manifold market accuracy', 'Betting on halving outcomes'],
      'Lifestyle': ['Nomadic crypto investing', 'Building while markets move', 'Mental models for cycles'],
    },
    topVideos: [
      { title: 'The Everything Code: My Full Thesis Explained', views: '1.6M', category: 'Macro/Crypto', url: 'https://www.youtube.com/results?search_query=SecondaryChannel+your-creator+pal+everything+code' },
      { title: 'How I Think About Bitcoin in 2026', views: '980K', category: 'Crypto', url: 'https://www.youtube.com/results?search_query=SecondaryChannel+your-creator+pal+bitcoin+2026' },
      { title: 'The Liquidity Cycle Nobody Is Talking About', views: '1.2M', category: 'Macro', url: 'https://www.youtube.com/results?search_query=SecondaryChannel+your-creator+pal+liquidity+cycle' },
      { title: 'AI Is the New Crypto — Here\'s Why', views: '750K', category: 'AI/Crypto', url: 'https://www.youtube.com/results?search_query=SecondaryChannel+your-creator+pal+ai+crypto' },
    ],
  },
]

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4">
      <p className="text-xs text-[#555] mb-1">{label}</p>
      <p className="text-2xl font-semibold text-white">{value}</p>
      {sub && <p className="text-xs text-[#555] mt-1">{sub}</p>}
    </div>
  )
}

const DEMO_VIEWS_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  views: Math.floor(Math.random() * 80000 + 20000),
}))

const DEMO_ENGAGEMENT_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  rate: +(Math.random() * 3 + 2).toFixed(2),
}))

interface CacheChannel {
  id: string
  subscribers: number
  totalViews: number
  avgEngagement: number
  subscriberDelta: number
  viewsPerDay: number
}

export default function YouTubePage() {
  const [activeChannel, setActiveChannel] = useState(0)
  const [cache, setCache] = useState<{ channels: CacheChannel[]; fetchedAt: string | null } | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTopic, setActiveTopic] = useState<string | null>(null)
  const channel = CHANNELS[activeChannel]

  const fetchCache = useCallback(async () => {
    const res = await fetch('/api/youtube')
    const data = await res.json()
    setCache(data)
  }, [])

  useEffect(() => {
    fetchCache()
  }, [fetchCache])

  // Reset active topic when switching channels
  useEffect(() => {
    setActiveTopic(null)
  }, [activeChannel])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetch('/api/youtube', { method: 'POST' })
    await fetchCache()
    setRefreshing(false)
  }

  const hasLiveData = cache && cache.channels && cache.channels.length > 0

  // Get cached data for current channel
  const cachedChannel = hasLiveData
    ? cache.channels.find((c: CacheChannel) => c.id === channel.id)
    : null

  const formatNum = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
    return String(n)
  }

  const topicCategories = Object.keys(channel.trendingTopics)
  const displayCategory = activeTopic || topicCategories[0]
  const displayTopics = channel.trendingTopics[displayCategory] || []

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a] sticky top-0 bg-[#0a0a0a] z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">YouTube</h1>
          <div className="flex gap-1 bg-[#1a1a1a] p-1 rounded-lg">
            {CHANNELS.map((ch, i) => (
              <button
                key={ch.id}
                onClick={() => setActiveChannel(i)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeChannel === i ? 'bg-[#2a2a2a] text-white' : 'text-[#666] hover:text-[#aaa]'
                }`}
              >
                {ch.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {cache?.fetchedAt && (
            <span className="text-xs text-[#555]">
              Updated {new Date(cache.fetchedAt).toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="text-xs px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333] rounded-md text-[#aaa] transition-colors disabled:opacity-50"
          >
            {refreshing ? 'Refreshing...' : 'Refresh Cache'}
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Channel info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: channel.color + '33', border: `1px solid ${channel.color}44` }}>
            ▶
          </div>
          <div>
            <p className="font-semibold text-white">{channel.name}</p>
            <a href={channel.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[#555] hover:text-indigo-400 transition-colors">
              {channel.handle}
            </a>
          </div>
          {!hasLiveData && (
            <span className="ml-auto text-xs text-yellow-500 bg-yellow-950/40 px-2 py-1 rounded border border-yellow-900/40">
              Demo data — no cache yet
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {cachedChannel ? (
            <>
              <StatCard label="Subscribers" value={formatNum(cachedChannel.subscribers)} sub="total" />
              <StatCard label="Avg Engagement" value={`${cachedChannel.avgEngagement}%`} sub="per video" />
              <StatCard label="Subscriber Delta" value={`+${formatNum(cachedChannel.subscriberDelta)}`} sub="last 30 days" />
              <StatCard label="Views / Day" value={formatNum(cachedChannel.viewsPerDay)} sub="30-day avg" />
            </>
          ) : (
            <>
              <StatCard label="Total Views (30d)" value="1.24M" sub="↑ 12% vs last month" />
              <StatCard label="Avg Engagement" value="4.8%" sub="↑ 0.3% vs last month" />
              <StatCard label="Subscriber Delta" value="+2,140" sub="last 30 days" />
              <StatCard label="Views / Day" value="41.3K" sub="30-day avg" />
            </>
          )}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4">
            <p className="text-xs text-[#888] mb-4">Views (last 14 days)</p>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={DEMO_VIEWS_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#555' }} />
                <YAxis tick={{ fontSize: 10, fill: '#555' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: 6 }}
                  labelStyle={{ color: '#888', fontSize: 11 }}
                  itemStyle={{ color: channel.color, fontSize: 11 }}
                />
                <Line type="monotone" dataKey="views" stroke={channel.color} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4">
            <p className="text-xs text-[#888] mb-4">Engagement Rate % (last 14 days)</p>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={DEMO_ENGAGEMENT_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#555' }} />
                <YAxis tick={{ fontSize: 10, fill: '#555' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: 6 }}
                  labelStyle={{ color: '#888', fontSize: 11 }}
                  itemStyle={{ color: '#34d399', fontSize: 11 }}
                />
                <Line type="monotone" dataKey="rate" stroke="#34d399" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Ideas */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Content Ideas</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">AI-generated</span>
          </div>
          <div className="space-y-3">
            {channel.ideas.map((idea, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-[#1e1e1e] last:border-0">
                <span className="text-[#444] text-sm mt-0.5">#{i + 1}</span>
                <div>
                  <p className="text-sm text-[#ddd]">{idea.title}</p>
                  <div className="flex gap-1 mt-1">
                    {idea.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-[#222] text-[#666] rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Topics */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Trending Topics</span>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded">live signals</span>
          </div>
          {/* Category filter */}
          <div className="flex gap-2 flex-wrap mb-4">
            {topicCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTopic(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  displayCategory === cat
                    ? 'bg-indigo-700 text-white'
                    : 'bg-[#222] text-[#888] hover:text-[#ccc] hover:bg-[#2a2a2a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {/* Scrollable pills */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-2" style={{ minWidth: 'max-content' }}>
              {displayTopics.map((topic, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333] text-xs text-[#ccc] rounded-full whitespace-nowrap hover:border-indigo-700 hover:text-indigo-300 cursor-default transition-colors"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Top Videos in Category */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Top Videos</span>
            <span className="text-[10px] text-[#555] bg-[#222] px-1.5 py-0.5 rounded">by views</span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-[10px] text-[#555] uppercase tracking-wider border-b border-[#222]">
                <th className="text-left pb-2 font-medium">Title</th>
                <th className="text-right pb-2 font-medium pr-3">Views</th>
                <th className="text-right pb-2 font-medium pr-3">Category</th>
                <th className="text-right pb-2 font-medium">Link</th>
              </tr>
            </thead>
            <tbody>
              {channel.topVideos.map((video, i) => (
                <tr key={i} className="border-b border-[#1e1e1e] last:border-0 hover:bg-[#1a1a1a] transition-colors">
                  <td className="py-2.5 pr-3">
                    <p className="text-xs text-[#ddd] leading-snug">{video.title}</p>
                  </td>
                  <td className="py-2.5 pr-3 text-right">
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded">{video.views}</span>
                  </td>
                  <td className="py-2.5 pr-3 text-right">
                    <span className="text-[10px] text-indigo-400 bg-indigo-950/30 px-1.5 py-0.5 rounded">{video.category}</span>
                  </td>
                  <td className="py-2.5 text-right">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#555] hover:text-red-400 transition-colors text-sm"
                      title="Open on YouTube"
                    >
                      ▶
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Potential Guests */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Potential Guests</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">AI-generated</span>
          </div>
          <div className="space-y-3">
            {channel.guests.map((guest, i) => (
              <div key={i} className="py-2 border-b border-[#1e1e1e] last:border-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-[#ddd]">{guest.name}</p>
                  {guest.youtube && (
                    <a
                      href={guest.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-red-400 hover:text-red-300 transition-colors bg-red-950/30 px-1.5 py-0.5 rounded"
                      title="YouTube"
                    >
                      ▶ YT
                    </a>
                  )}
                  {guest.x && (
                    <a
                      href={guest.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-[#888] hover:text-white transition-colors bg-[#222] px-1.5 py-0.5 rounded"
                      title="X / Twitter"
                    >
                      𝕏
                    </a>
                  )}
                </div>
                <p className="text-xs text-[#666]">{guest.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
