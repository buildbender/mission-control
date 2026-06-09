import { NextResponse } from 'next/server'

const SEEDED_PRICES = {
  bitcoin: { usd: 104200, usd_24h_change: 2.4 },
  ethereum: { usd: 3840, usd_24h_change: 1.8 },
  solana: { usd: 186, usd_24h_change: -0.9 },
  binancecoin: { usd: 612, usd_24h_change: 0.4 },
  ripple: { usd: 0.84, usd_24h_change: 3.1 },
}

const HERO_STORY = {
  headline: 'Bitcoin Surpasses $100K Again as Institutional Demand Reaches Record Levels',
  byline: 'Intelligence Desk',
  summary:
    'Institutional inflows into Bitcoin ETFs hit $2.1B this week, pushing BTC past six figures for the third time. Analysts say this cycle is fundamentally different from 2021.',
  tag: 'Crypto',
  url: 'https://www.yoursite.com',
}

const ARTICLES = [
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
    headline: 'AI Agents Are Starting to Manage Real Money — And It\'s Working',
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

export async function GET() {
  let prices = SEEDED_PRICES

  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,binancecoin,ripple&vs_currencies=usd&include_24hr_change=true',
      { next: { revalidate: 60 } }
    )
    if (res.ok) {
      prices = await res.json()
    }
  } catch {
    // CoinGecko failed — use seeded data
  }

  return NextResponse.json({
    prices,
    hero: HERO_STORY,
    articles: ARTICLES,
  })
}
