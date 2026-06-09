'use client'

import { useEffect, useState, useCallback } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface ViralPost {
  text: string
  likes: number
  retweets: number
  url: string
}

interface Narrative {
  name: string
  traction: string
  tweets: string[]
}

interface CalendarEntry {
  day: string
  time: string
  type: string
  topic: string
  rationale: string
}

interface ReplyEntry {
  account: string
  drafted: string
  suggestedReply: string
}

interface Account {
  id: string
  name: string
  handle: string
  url: string
  color: string
  brand: string
  contentPillars?: string[]
  posts: { draft: string; tags: string[] }[]
  replies: ReplyEntry[]
  trending: string[]
  viralPosts: ViralPost[]
  emergingNarratives: Narrative[]
  contentCalendar: CalendarEntry[]
}

const ACCOUNTS: Account[] = [
  {
    id: 'real-vision',
    name: 'Your Brand',
    handle: '@YourBrand',
    url: 'https://x.com/YourBrand',
    color: '#6366f1',
    brand: 'premium macro + crypto media for serious investors',
    posts: [
      { draft: 'The crypto cycle is entering Phase 2. Institutions aren\'t just watching — they\'re building. Thread on what smart money is doing right now. 🧵', tags: ['crypto', 'macro', 'institutions'] },
      { draft: 'Hot take: The "AI bubble" narrative is wrong. This time the infrastructure spending is real. Here\'s why this matters for markets.', tags: ['AI', 'markets', 'macro'] },
      { draft: 'Your Brand live: Your Creator on why the next 18 months will define a generation of wealth creation. Link in bio.', tags: ['yourbrand', 'macro', 'crypto'] },
    ],
    replies: [
      { account: '@APompliano', drafted: 'Good point on adoption curves — the team covered the institutional piece in depth last week. Worth a watch.', suggestedReply: 'The institutional adoption curve doesn\'t move in a straight line — it moves in waves. the team covered the current wave in depth last week. The data is compelling.' },
      { account: '@BalajisS', drafted: 'The network state thesis keeps getting validated. the team had a deep dive on this — what\'s your take on the timeline?', suggestedReply: 'The network state thesis keeps accumulating evidence. the team ran a full analysis on the sovereignty + capital intersection last month. The timeline question is the right one to be asking.' },
    ],
    trending: ['#Bitcoin', '#Macro2026', '#FederalReserve', '#CryptoAdoption', '#DollarWeakness'],
    viralPosts: [
      { text: "The institutions aren't coming. They're already here. Bitcoin ETF flows this week: $2.1B net inflow. This isn't speculation anymore.", likes: 4200, retweets: 1800, url: 'https://x.com/YourBrand' },
      { text: "Every macro analyst who ignored Bitcoin in 2020 is now writing about 'digital gold.' The cycle continues.", likes: 3100, retweets: 920, url: 'https://x.com/YourBrand' },
      { text: "Thread: Why the Fed's next move matters more for crypto than any halving 🧵", likes: 5600, retweets: 2400, url: 'https://x.com/YourBrand' },
      { text: "Our creator just said something on our latest interview that I can't stop thinking about. Watch it.", likes: 8900, retweets: 3200, url: 'https://x.com/YourBrand' },
      { text: "Our members got this call 6 months ago. The macro setup hasn't changed.", likes: 2800, retweets: 740, url: 'https://x.com/YourBrand' },
    ],
    emergingNarratives: [
      {
        name: 'Bitcoin as Treasury Reserve Asset',
        traction: 'Corp treasury adoption accelerating post-MicroStrategy. Polymarket odds of S&P 500 company adding BTC to balance sheet >40%.',
        tweets: [
          "The corporate treasury playbook is being rewritten in real time. Thread on who's next after MicroStrategy 🧵",
          "Bitcoin as a reserve asset isn't a meme anymore. Here's the actual framework investors are using.",
        ],
      },
      {
        name: 'AI Agent Economy',
        traction: 'OpenAI Operator launch + Anthropic Claude tools pushing "agentic economy" into mainstream finance discourse.',
        tweets: [
          "The agentic economy is here. What does it mean for labor markets, productivity, and — yes — crypto? Our take:",
          "AI agents are starting to trade. Not metaphorically. Real capital, real positions. Watch this space.",
        ],
      },
      {
        name: 'Dollar Weaponization Fatigue',
        traction: 'BRICS+ de-dollarization gaining institutional coverage. Gold + BTC narrative merging.',
        tweets: [
          "The dollar's reserve currency status isn't ending — but the hedging behavior is changing. Here's what the data shows.",
        ],
      },
    ],
    contentCalendar: [
      { day: 'Today', time: '9:00 AM', type: 'Thread', topic: 'Bitcoin ETF Flow Analysis', rationale: 'High engagement window, institutional audience active' },
      { day: 'Today', time: '4:00 PM', type: 'Quote Tweet', topic: 'Engage with Fed narrative thread', rationale: 'Afternoon macro twitter peak' },
      { day: 'Tomorrow', time: '8:00 AM', topic: 'Weekly macro positioning update', type: 'Original', rationale: 'Monday AM pre-market, highest reach' },
      { day: 'Tomorrow', time: '2:00 PM', topic: 'New video drop announcement', type: 'Promo', rationale: 'Afternoon window for video CTAs' },
      { day: 'Day 3', time: '10:00 AM', topic: 'Emerging narrative: AI Agent Economy', type: 'Thread', rationale: 'Mid-week, topic trending' },
    ],
  },
  {
    id: 'owner',
    name: 'owner',
    handle: '@goldmembrrr',
    url: 'https://x.com/goldmembrrr',
    color: '#f59e0b',
    brand: 'informal, witty, clever, meme-forward, positive — behind-the-scenes Your Brand perspective',
    contentPillars: ['Crypto Markets', 'AI Agents', 'Media Strategy', 'Prediction Markets', 'Behind the Scenes'],
    posts: [
      { draft: 'Running an AI agent team is the most interesting management problem I\'ve ever worked on. Different rules. No politics. Just output.', tags: ['AI', 'agents', 'management'] },
      { draft: 'The crypto content game has completely changed. Attention is harder to earn. Here\'s what actually works in 2026.', tags: ['crypto', 'content', 'media'] },
      { draft: 'Something I don\'t say enough: the the team is genuinely the best group of people I\'ve ever worked with.', tags: ['yourbrand', 'team'] },
    ],
    replies: [
      { account: '@naval', drafted: 'This resonates hard. The leverage from AI agents is unlike anything in the toolkit before.', suggestedReply: 'the leverage from AI agents doesn\'t show up in a spreadsheet until it\'s already compounded 10x. by the time most people model it, you\'re already past the interesting part.' },
      { account: '@SBF_FTX (other crypto founders)', drafted: 'Agree on the distribution point. The game is entirely different now.', suggestedReply: 'distribution is the moat now. the people who figured this out in 2023 are already playing a different game than everyone who\'s figuring it out in 2026.' },
    ],
    trending: ['#AIAgents', '#CryptoContent', '#YourBrand', '#Web3Media'],
    viralPosts: [
      { text: "my AI chief of staff just told me my strategy was 'suboptimal.' he's not wrong but i'm the boss here so", likes: 3200, retweets: 890, url: 'https://x.com/goldmembrrr' },
      { text: "prediction markets: statistically the only thing on the internet that's actually right\n\npolls: hold my beer", likes: 4100, retweets: 1200, url: 'https://x.com/goldmembrrr' },
      { text: "normal people: 'what if AI takes my job'\nme: 'what if I hire the AI and fire everyone else' (joke) (mostly)", likes: 5600, retweets: 1800, url: 'https://x.com/goldmembrrr' },
      { text: "crypto twitter in a bull market: everyone's a genius\ncrypto twitter in a bear market: everyone's a philosopher", likes: 7200, retweets: 2400, url: 'https://x.com/goldmembrrr' },
      { text: "the most underrated alpha in media: being the person who actually reads the research instead of just the headline", likes: 2800, retweets: 740, url: 'https://x.com/goldmembrrr' },
    ],
    emergingNarratives: [
      {
        name: 'AI Chief of Staff Era',
        traction: 'AI agents taking on management roles is getting real traction in tech/finance circles. Personal brand angle is hot.',
        tweets: [
          "my AI chief of staff just sent me a status update on himself. this is fine. everything is fine.",
          "the future of work is just you, your agent team, and the humbling experience of your AI being better at your job than you",
          "corporate org chart in 2026: CEO → AI Chief of Staff → three specialized agents → you, approving their PRs",
        ],
      },
      {
        name: 'Prediction Markets Going Mainstream',
        traction: 'Polymarket getting mainstream coverage. Big content opportunity before it\'s oversaturated.',
        tweets: [
          "polymarket is just twitter polls for people who are willing to put money where their takes are. i respect it.",
          "the funniest thing about prediction markets is they're usually right and nobody wants to talk about why",
          "imagine getting paid every time you were correct on the internet. that's polymarket. you're welcome.",
        ],
      },
      {
        name: 'Crypto Media Reinvention',
        traction: 'Legacy crypto media dying, creator-first formats winning. Your Brand positioning play.',
        tweets: [
          "crypto media circa 2021: sponsored articles about dog coins\ncrypto media 2026: actual macro analysis. we won.",
          "the bar for good crypto content got so low that clearing it feels like an achievement. we clear it daily.",
        ],
      },
    ],
    contentCalendar: [
      { day: 'Today', time: '9:00 AM', type: 'Original', topic: 'hot take about AI agents that will make 50% of people mad and 50% nod aggressively', rationale: 'morning window, high reach' },
      { day: 'Today', time: '3:00 PM', type: 'Meme', topic: 'crypto market reaction meme format', rationale: 'afternoon engagement peak, memes perform' },
      { day: 'Tomorrow', time: '8:00 AM', type: 'Thread', topic: 'prediction markets vs polls: why one is actually useful', rationale: 'topical, underserved angle' },
      { day: 'Tomorrow', time: '12:00 PM', type: 'Quote Tweet', topic: 'find something to disagree with thoughtfully', rationale: 'midday engagement, reply chains drive impressions' },
      { day: 'Day 3', time: '10:00 AM', type: 'Behind Scenes', topic: 'something wild the AI team did this week', rationale: 'authenticity content outperforms polish' },
    ],
  },
  {
    id: 'rv-intern',
    name: 'Alt Account',
    handle: '@YourAltAccount',
    url: 'https://x.com/youraltaccount',
    color: '#10b981',
    brand: 'chaotic, funny, crypto-native, unfiltered Your Brand intern persona',
    contentPillars: ['Crypto Memes', 'Macro Humor', 'Prediction Markets', 'Intern Life', 'Market Reactions'],
    posts: [
      { draft: 'me: *reads 47 macro reports before 9am*\nalso me: still doesn\'t know if I should buy or sell\n\n#cryptolife', tags: ['crypto', 'humor', 'intern'] },
      { draft: 'if you\'re not reading the our digest every morning you\'re basically a financial peasant (love you guys 🫶)', tags: ['yourbrand', 'crypto', 'intern'] },
      { draft: 'another day, another thesis, another 40% drawdown.\n\n we call this "wealth creation"\n\n(real vision taught me this)', tags: ['crypto', 'humor', 'drawdown'] },
    ],
    replies: [
      { account: '@CryptoTwitter', drafted: 'This is me every single morning lmao. At least we have Your Brand to tell us what\'s actually happening', suggestedReply: 'this is me every morning. 47 tabs open. three contradicting theses. one vibes-based conviction trade. at least Your Brand tells me what\'s actually happening.' },
      { account: 'any viral crypto meme account', drafted: 'intern spotted. we see you. we are also you.', suggestedReply: 'intern spotted. we see you. we are you. we have always been you. gm.' },
    ],
    trending: ['#CryptoTwitter', '#Intern', '#MacroBrain', '#Gm'],
    viralPosts: [
      { text: "me: [delivers perfect macro analysis]\nyour-creator: interesting. but what does bitcoin think\nme: ...", likes: 6200, retweets: 2100, url: 'https://x.com/youraltaccount' },
      { text: "polymarket has a market for everything. i checked. yes, everything.", likes: 4100, retweets: 1200, url: 'https://x.com/youraltaccount' },
      { text: "crypto twitter is just macro twitter that lost money faster", likes: 8900, retweets: 3400, url: 'https://x.com/youraltaccount' },
      { text: "intern tip: nobody knows what's happening. the ones who act like they do are just better at vibes", likes: 5400, retweets: 1800, url: 'https://x.com/youraltaccount' },
      { text: "gm to everyone except the people who said 'this time is different' in both directions", likes: 7200, retweets: 2600, url: 'https://x.com/youraltaccount' },
    ],
    emergingNarratives: [
      {
        name: 'Intern Sees Through the BS',
        traction: 'Authenticity resonates hard right now. The "junior person who gets it" persona converts to massive engagement.',
        tweets: [
          "hot take from someone who reads every macro report: none of us actually know. we just have different vibes about it.",
          "intern update: still waiting for the 'number go up' part of the macro thesis. checking in on this weekly.",
        ],
      },
      {
        name: 'Prediction Markets Are Cracked',
        traction: 'Polymarket going mainstream. Meme angle + genuine take = perfect intern content.',
        tweets: [
          "my boss uses prediction markets to make decisions and honestly? i respect it more than a 40-slide deck.",
          "polymarket just moved on the CPI print before the print. i'm starting to think this is just... better.",
        ],
      },
      {
        name: 'Crypto Meme-to-Reality Pipeline',
        traction: 'Everything that was a meme is now institutional. The arc of the joke.',
        tweets: [
          "crypto in 2019: haha internet money\ncrypto in 2026: sovereign wealth fund portfolio allocation\n\nthe arc of the meme is long but it bends toward institutions",
          "remember when 'bitcoin as reserve asset' was the unhinged take? found it.",
        ],
      },
    ],
    contentCalendar: [
      { day: 'Today', time: '8:30 AM', type: 'Meme', topic: 'Gm + market reaction meme', rationale: 'Morning gm energy, high visibility window' },
      { day: 'Today', time: '5:00 PM', type: 'Original', topic: 'End of day market hot take', rationale: 'Market close reaction content always performs' },
      { day: 'Tomorrow', time: '9:00 AM', topic: 'Intern life / macro humor post', type: 'Original', rationale: 'Relatable content hits harder at start of day' },
      { day: 'Tomorrow', time: '1:00 PM', topic: 'Reply to a viral macro take', type: 'Reply', rationale: 'Piggyback on existing viral thread' },
      { day: 'Day 3', time: '10:30 AM', topic: 'Prediction market meme', type: 'Meme', rationale: 'Trending topic, meme format gets shares' },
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

const DEMO_IMPRESSIONS = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  impressions: Math.floor(Math.random() * 200000 + 50000),
}))

const DEMO_ENGAGEMENT = Array.from({ length: 14 }, (_, i) => ({
  day: `D-${13 - i}`,
  rate: +(Math.random() * 2 + 1).toFixed(2),
}))

function formatNum(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

interface CacheAccount {
  id: string
  followers: number
  impressions: number
  engagementRate: number
  followerDelta: number
  profileVisits: number
}

const TYPE_COLORS: Record<string, string> = {
  Thread: 'bg-indigo-950/40 text-indigo-400 border-indigo-800/40',
  Original: 'bg-blue-950/40 text-blue-400 border-blue-800/40',
  Meme: 'bg-yellow-950/40 text-yellow-400 border-yellow-800/40',
  Promo: 'bg-purple-950/40 text-purple-400 border-purple-800/40',
  Reply: 'bg-emerald-950/40 text-emerald-400 border-emerald-800/40',
  'Quote Tweet': 'bg-pink-950/40 text-pink-400 border-pink-800/40',
}

export default function XPage() {
  const [activeAccount, setActiveAccount] = useState(0)
  const [cache, setCache] = useState<{ accounts: CacheAccount[]; fetchedAt: string | null } | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [expandedNarrative, setExpandedNarrative] = useState<number | null>(null)
  const [copiedTweet, setCopiedTweet] = useState<string | null>(null)
  const account = ACCOUNTS[activeAccount]

  const fetchCache = useCallback(async () => {
    const res = await fetch('/api/x')
    const data = await res.json()
    setCache(data)
  }, [])

  useEffect(() => {
    fetchCache()
  }, [fetchCache])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetch('/api/x', { method: 'POST' })
    await fetchCache()
    setRefreshing(false)
  }

  const copyTweet = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedTweet(text)
      setTimeout(() => setCopiedTweet(null), 2000)
    })
  }

  const hasLiveData = cache && cache.accounts && cache.accounts.length > 0
  const cachedAccount = hasLiveData
    ? cache.accounts.find((a: CacheAccount) => a.id === account.id)
    : null

  const calendarDays = ['Today', 'Tomorrow', 'Day 3']

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a] sticky top-0 bg-[#0a0a0a] z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">𝕏</h1>
          <div className="flex gap-1 bg-[#1a1a1a] p-1 rounded-lg">
            {ACCOUNTS.map((acc, i) => (
              <button
                key={acc.id}
                onClick={() => setActiveAccount(i)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeAccount === i ? 'bg-[#2a2a2a] text-white' : 'text-[#666] hover:text-[#aaa]'
                }`}
              >
                {acc.name}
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
        {/* Account info */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold" style={{ backgroundColor: account.color + '22', border: `1px solid ${account.color}44` }}>
            <span style={{ color: account.color }}>𝕏</span>
          </div>
          <div>
            <p className="font-semibold text-white">{account.name}</p>
            <a href={account.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[#555] hover:text-indigo-400 transition-colors">
              {account.handle}
            </a>
          </div>
          <p className="text-xs text-[#444] ml-2 italic max-w-sm">{account.brand}</p>
          {!hasLiveData && (
            <span className="ml-auto text-xs text-yellow-500 bg-yellow-950/40 px-2 py-1 rounded border border-yellow-900/40">
              Demo data — no cache yet
            </span>
          )}
        </div>

        {/* Content Pillars */}
        {account.contentPillars && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-[#555] uppercase tracking-wider font-medium">Content Pillars:</span>
            {account.contentPillars.map((pillar) => (
              <span key={pillar} className="text-[10px] px-2 py-1 bg-[#1a1a1a] border border-[#333] text-[#888] rounded-full">{pillar}</span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {cachedAccount ? (
            <>
              <StatCard label="Followers" value={formatNum(cachedAccount.followers)} sub="total" />
              <StatCard label="Engagement Rate" value={`${cachedAccount.engagementRate}%`} sub="last 7 days" />
              <StatCard label="Follower Delta" value={`+${formatNum(cachedAccount.followerDelta)}`} sub="last 7 days" />
              <StatCard label="Profile Visits" value={formatNum(cachedAccount.profileVisits)} sub="last 7 days" />
            </>
          ) : (
            <>
              <StatCard label="Impressions (7d)" value="824K" sub="↑ 18% vs last week" />
              <StatCard label="Engagement Rate" value="2.4%" sub="↑ 0.2% vs last week" />
              <StatCard label="Follower Delta" value="+318" sub="last 7 days" />
              <StatCard label="Profile Visits" value="12.1K" sub="last 7 days" />
            </>
          )}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4">
            <p className="text-xs text-[#888] mb-4">Impressions (last 14 days)</p>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={DEMO_IMPRESSIONS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#555' }} />
                <YAxis tick={{ fontSize: 10, fill: '#555' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: 6 }}
                  labelStyle={{ color: '#888', fontSize: 11 }}
                  itemStyle={{ color: account.color, fontSize: 11 }}
                />
                <Line type="monotone" dataKey="impressions" stroke={account.color} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4">
            <p className="text-xs text-[#888] mb-4">Engagement Rate % (last 14 days)</p>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={DEMO_ENGAGEMENT}>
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

        {/* Trending */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <p className="text-sm font-semibold mb-3">Trending in Crypto/Finance</p>
          <div className="flex flex-wrap gap-2">
            {account.trending.map((tag) => (
              <span key={tag} className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333] text-sm text-[#aaa] rounded-full hover:border-indigo-700 hover:text-indigo-400 cursor-pointer transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Viral Posts Feed */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Viral Posts</span>
            <span className="text-[10px] text-yellow-400 bg-yellow-950/40 px-1.5 py-0.5 rounded">top performers</span>
          </div>
          <div className="space-y-3">
            {account.viralPosts.map((post, i) => (
              <div key={i} className="p-4 bg-[#111] rounded-lg border border-[#222] hover:border-[#333] transition-colors">
                <p className="text-sm text-[#ddd] leading-relaxed whitespace-pre-line mb-3">{post.text}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-[#666] flex items-center gap-1">
                      <span>💬</span>
                      <span>{formatNum(post.likes)}</span>
                    </span>
                    <span className="text-xs text-[#666] flex items-center gap-1">
                      <span>🔁</span>
                      <span>{formatNum(post.retweets)}</span>
                    </span>
                  </div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-[#555] hover:text-indigo-400 transition-colors px-2 py-1 rounded border border-[#333] hover:border-indigo-800"
                  >
                    ↗ view account
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Posts */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Suggested Posts</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">AI-generated</span>
          </div>
          <div className="space-y-4">
            {account.posts.map((post, i) => (
              <div key={i} className="p-4 bg-[#111] rounded-lg border border-[#222]">
                <p className="text-sm text-[#ddd] leading-relaxed whitespace-pre-line mb-2">{post.draft}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-[#222] text-[#555] rounded">#{tag}</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-[#555]">{post.draft.length} chars</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emerging Narratives */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Emerging Narratives</span>
            <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded">trending signals</span>
          </div>
          <div className="space-y-3">
            {account.emergingNarratives.map((narrative, i) => (
              <div key={i} className="border border-[#2a2a2a] rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedNarrative(expandedNarrative === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#1a1a1a] transition-colors text-left"
                >
                  <div>
                    <p className="text-sm font-medium text-[#ddd]">{narrative.name}</p>
                    <p className="text-xs text-[#666] mt-0.5 leading-relaxed">{narrative.traction}</p>
                  </div>
                  <span className="text-[#555] ml-3 flex-shrink-0">{expandedNarrative === i ? '↑' : '↓'}</span>
                </button>
                {expandedNarrative === i && (
                  <div className="px-4 pb-4 border-t border-[#222] pt-3 space-y-2">
                    <p className="text-[10px] text-[#555] uppercase tracking-wider font-medium mb-2">Suggested Tweets</p>
                    {narrative.tweets.map((tweet, j) => (
                      <div key={j} className="p-3 bg-[#0d0d0d] rounded border border-[#222] flex items-start justify-between gap-2">
                        <p className="text-xs text-[#ccc] leading-relaxed flex-1">{tweet}</p>
                        <button
                          onClick={() => copyTweet(tweet)}
                          className={`text-[10px] px-2 py-1 rounded border flex-shrink-0 transition-colors ${
                            copiedTweet === tweet
                              ? 'border-emerald-700 text-emerald-400 bg-emerald-950/30'
                              : 'border-[#333] text-[#555] hover:border-[#444] hover:text-[#888]'
                          }`}
                        >
                          {copiedTweet === tweet ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Calendar */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Content Calendar</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">3-day schedule</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {calendarDays.map((day) => {
              const dayEntries = account.contentCalendar
                .filter((e) => e.day === day)
                .sort((a, b) => a.time.localeCompare(b.time))
              return (
                <div key={day}>
                  <p className="text-xs font-semibold text-[#aaa] mb-3 uppercase tracking-wider border-b border-[#222] pb-2">{day}</p>
                  <div className="space-y-2">
                    {dayEntries.map((entry, i) => (
                      <div key={i} className="p-3 bg-[#111] rounded-lg border border-[#222]">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono text-[#555]">{entry.time}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border ${TYPE_COLORS[entry.type] || 'bg-[#222] text-[#888] border-[#333]'}`}>
                            {entry.type}
                          </span>
                        </div>
                        <p className="text-xs text-[#ddd] mb-1 leading-snug">{entry.topic}</p>
                        <p className="text-[10px] text-[#555] leading-snug">{entry.rationale}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Reply Opportunities */}
        <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold">Reply Opportunities</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-950/40 px-1.5 py-0.5 rounded">AI-generated</span>
          </div>
          <div className="space-y-3">
            {account.replies.map((reply, i) => (
              <div key={i} className="p-4 bg-[#111] rounded-lg border border-[#222]">
                <p className="text-xs font-semibold text-[#888] mb-2">→ {reply.account}</p>
                <p className="text-xs text-[#555] mb-2 italic">{reply.drafted}</p>
                {reply.suggestedReply && (
                  <div className="mt-2 p-3 bg-[#0d0d0d] rounded border border-indigo-900/40">
                    <p className="text-[10px] text-indigo-400 uppercase tracking-wider font-medium mb-1.5">Suggested reply</p>
                    <p className="text-sm text-[#ddd] leading-relaxed">{reply.suggestedReply}</p>
                    <button
                      onClick={() => copyTweet(reply.suggestedReply)}
                      className={`mt-2 text-[10px] px-2 py-1 rounded border transition-colors ${
                        copiedTweet === reply.suggestedReply
                          ? 'border-emerald-700 text-emerald-400 bg-emerald-950/30'
                          : 'border-[#333] text-[#555] hover:border-[#444] hover:text-[#888]'
                      }`}
                    >
                      {copiedTweet === reply.suggestedReply ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
