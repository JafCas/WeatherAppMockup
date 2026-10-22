import { useState } from 'react'
import { CONDITIONS, type Condition } from '../../data/weather'
import { Button } from '../atoms/Button'
import { Label } from '../atoms/Label'

export interface DevState {
  conditionOverride: Condition | null
  tempOffset: number
  slow: boolean
  [k: string]: unknown
}

interface Props {
  dev: DevState
  setDev: (d: DevState) => void
  snapshot: Record<string, unknown>
  breakpoint: { w: number; name: string }
}

const STEPS = [
  ['Open the project', 'In Antigravity: File > Open Folder, pick this repo. Open the Agent Manager side panel.'],
  ['Add MCP servers', 'Agent panel > ... > MCP Servers > Manage MCP Servers > View raw config, then paste the JSON below.'],
  ['Figma MCP', 'Pull real frames into code: "Implement node 12:34 using atoms/ and molecules/ only."'],
  ['Weather data MCP', 'Replace data/weather.ts with live data via a weather MCP or Open-Meteo (no key needed). Ask the agent to generate a typed fetcher.'],
  ['Browser agent', 'Ask Antigravity to open localhost, resize to 390px and 1280px, toggle themes, and screenshot for review.'],
  ['Context7 / docs', 'Keeps Tailwind v4 and React 19 API answers current while the agent codes.'],
  ['Playwright MCP', 'Generate visual regression tests for light and dark across both breakpoints.'],
] as const

const CONFIG = `{
  "mcpServers": {
    "figma": { "serverUrl": "https://mcp.figma.com/mcp" },
    "context7": { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
    "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] },
    "fetch": { "command": "uvx", "args": ["mcp-server-fetch"] }
  }
}`

export function DevPanel({ dev, setDev, snapshot, breakpoint }: Props) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'tools' | 'mcp'>('tools')

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="sk-raised-sm sk-press fixed bottom-5 right-5 z-50 flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 font-mono text-xs text-fg"
      >
        <span className="size-2 rounded-full bg-sage" />
        dev · {breakpoint.name} {breakpoint.w}px
      </button>
      {open && (
        <aside className="sk-raised fixed bottom-20 right-4 z-50 flex max-h-[75vh] w-[calc(100vw-2rem)] flex-col gap-4 overflow-y-auto rounded-3xl p-5 sm:w-[400px]">
          <div className="flex gap-2">
            <Button active={tab === 'tools'} onClick={() => setTab('tools')}>Tools</Button>
            <Button active={tab === 'mcp'} onClick={() => setTab('mcp')}>Antigravity + MCP</Button>
          </div>
          {tab === 'tools' ? (
            <>
              <label className="flex flex-col gap-2">
                <Label>Force condition</Label>
                <select
                  value={dev.conditionOverride ?? ''}
                  onChange={(e) => setDev({ ...dev, conditionOverride: (e.target.value || null) as Condition | null })}
                  className="sk-inset rounded-xl bg-transparent px-3 py-2 text-sm text-fg"
                >
                  <option value="">live data</option>
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <Label>Temperature offset: {dev.tempOffset}°</Label>
                <input
                  type="range" min={-20} max={20} value={dev.tempOffset}
                  onChange={(e) => setDev({ ...dev, tempOffset: +e.target.value })}
                  className="accent-[var(--accent)]"
                />
              </label>
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={dev.slow} onChange={(e) => setDev({ ...dev, slow: e.target.checked })} className="accent-[var(--accent)]" />
                Simulate slow network (2s)
              </label>
              <div>
                <Label>State inspector</Label>
                <pre className="sk-inset mt-2 max-h-48 overflow-auto rounded-xl p-3 font-mono text-[11px] leading-relaxed">{JSON.stringify({ ...snapshot, dev }, null, 2)}</pre>
              </div>
            </>
          ) : (
            <>
              <ol className="flex flex-col gap-3">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="flex gap-3 text-sm">
                    <span className="sk-inset grid size-6 shrink-0 place-items-center rounded-full font-mono text-[11px]">{i + 1}</span>
                    <span><b className="font-medium">{t}.</b> <span className="text-muted">{d}</span></span>
                  </li>
                ))}
              </ol>
              <Label>mcp_config.json</Label>
              <pre className="sk-inset overflow-auto rounded-xl p-3 font-mono text-[11px] leading-relaxed">{CONFIG}</pre>
              <button
                onClick={() => navigator.clipboard?.writeText(CONFIG)}
                className="sk-raised-sm sk-press cursor-pointer self-start rounded-full px-4 py-2 text-sm"
              >
                Copy config
              </button>
            </>
          )}
        </aside>
      )}
    </>
  )
}
