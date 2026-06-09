'use client'

import Avatar from '@/components/Avatar'

const MISSION = 'To dominate and be trusted in crypto and finance media — delivering sharper insights, better content, better products, and a stronger community than anyone else in the game.'

const TEAM = [
  {
    id: 'owner',
    name: 'owner',
    role: 'Owner / Principal',
    pronouns: null,
    description:
      'The principal. Sets strategy, vision, and priorities. Oversees all operations and agents. Final decision-maker on all initiatives.',
    reports: null,
    tier: 0,
  },
  {
    id: 'chief',
    name: 'Marty',
    role: 'Chief of Staff',
    pronouns: 'he/him',
    description:
      'Strategic advisor and sub-agent manager. Coordinates across the team, manages task flows, keeps the machine running. owner\'s right hand.',
    reports: 'owner',
    tier: 1,
  },
  {
    id: 'social',
    name: 'Mango',
    role: 'Social Media Manager',
    pronouns: 'she/her',
    description:
      'Owns all social content strategy across Your Brand, Goldmember, and Alt Account X accounts. Drafts posts, monitors trends, replies to community.',
    reports: 'chief',
    tier: 2,
  },
  {
    id: 'community',
    name: 'Lemon',
    role: 'Community Manager',
    pronouns: 'she/her',
    description:
      'Discord and community health. Aggregates signals, writes community reports, surfaces key conversations to the team. The pulse of the community.',
    reports: 'chief',
    tier: 2,
  },
  {
    id: 'analyst',
    name: 'Homer',
    role: 'Data Analyst',
    pronouns: 'he/him',
    description:
      'Market data, analytics pipelines, and intelligence reports. Turns raw numbers into actionable insights for content and strategy.',
    reports: 'chief',
    tier: 2,
  },
]

const AVATAR_COLORS: Record<string, string> = {
  owner: 'b6e3f4',
  chief: 'c0aede',
  social: 'ffd5dc',
  community: 'd1f4d1',
  analyst: 'ffd5b8',
}

function TeamCard({ member, size = 'md' }: { member: typeof TEAM[0]; size?: 'lg' | 'md' }) {
  const imgSize = size === 'lg' ? 72 : 56

  return (
    <div className={`bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 flex flex-col items-center text-center hover:border-[#3a3a3a] transition-colors ${
      size === 'lg' ? 'max-w-sm w-full' : 'w-full'
    }`}>
      <Avatar name={member.id} size={imgSize} className="mb-3" />
      <p className={`font-semibold text-white ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>{member.name}</p>
      <p className={`text-indigo-400 mb-3 ${size === 'lg' ? 'text-sm' : 'text-xs'}`}>{member.role}</p>
      <p className="text-[#777] text-xs leading-relaxed">{member.description}</p>
    </div>
  )
}

export default function TeamPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border border-indigo-900/50 rounded-xl p-6 mb-10">
          <p className="text-xs text-indigo-400 uppercase tracking-widest font-semibold mb-2">Mission Statement</p>
          <p className="text-base text-white leading-relaxed font-medium">&ldquo;{MISSION}&rdquo;</p>
        </div>

        {/* Org Chart */}
        <h2 className="text-sm font-semibold text-[#aaa] uppercase tracking-wider mb-6">Team</h2>

        {/* Tier 0 — Owner */}
        <div className="flex justify-center mb-6">
          <TeamCard member={TEAM[0]} size="lg" />
        </div>

        {/* Connector */}
        <div className="flex justify-center mb-4">
          <div className="w-px h-8 bg-[#2a2a2a]" />
        </div>

        {/* Tier 1 — Chief of Staff */}
        <div className="flex justify-center mb-4">
          <TeamCard member={TEAM[1]} size="md" />
        </div>

        {/* Connector to tier 2 */}
        <div className="flex justify-center mb-0">
          <div className="w-px h-8 bg-[#2a2a2a]" />
        </div>

        {/* Horizontal line */}
        <div className="flex justify-center mb-0">
          <div className="relative w-full max-w-2xl">
            <div className="absolute top-0 left-1/6 right-1/6 h-px bg-[#2a2a2a]" />
          </div>
        </div>

        {/* Tier 2 — Reports */}
        <div className="relative mb-8">
          {/* Line above */}
          <div className="flex justify-center">
            <div className="relative" style={{ width: '500px' }}>
              <div className="absolute top-0 left-[calc(16.67%-1px)] right-[calc(16.67%-1px)] h-px bg-[#2a2a2a]" />
            </div>
          </div>

          {/* Three cards with vertical connectors */}
          <div className="grid grid-cols-3 gap-5 mt-0">
            {TEAM.slice(2).map((member) => (
              <div key={member.id} className="flex flex-col items-center">
                <div className="w-px h-6 bg-[#2a2a2a]" />
                <TeamCard member={member} size="md" />
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-[#1e1e1e] pt-6 flex flex-wrap gap-4 justify-center">
          {TEAM.map((m) => (
            <div key={m.id} className="flex items-center gap-2">
              <Avatar name={m.id} size={24} />
              <div>
                <span className="text-xs font-medium text-[#ccc]">{m.name}</span>
                {m.pronouns && <span className="text-[10px] text-[#444] ml-1">({m.pronouns})</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
