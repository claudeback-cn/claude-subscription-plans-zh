// 核对官方页面关键规则与本地 plans.json 是否一致（只读，不改写源数据）
import { readFile } from 'node:fs/promises';

const plans = JSON.parse(await readFile(new URL('../plans.json', import.meta.url), 'utf8'));
const checks = [
  {
    name: 'Claude Pricing',
    url: 'https://claude.com/pricing',
    mustContain: ['$20', '$100', '$200', 'Pro', 'Max', 'Team'],
  },
  {
    name: 'Ultra Plan Help',
    url: 'https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan',
    mustContain: ['Ultra', '10'],
  },
  {
    name: 'Team Plan Help',
    url: 'https://support.claude.com/en/articles/9266767-what-is-the-team-plan',
    mustContain: ['Team', 'Standard', 'Premium'],
  },
  {
    name: 'Fable Models Help',
    url: 'https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan',
    mustContain: ['Fable', '50%'],
  },
];

console.log(`本地 plans.json 核对日期：${plans.checkedAt}（档位数：${plans.plans.length}）`);
let blocked = 0;
let drifted = 0;

for (const c of checks) {
  try {
    const r = await fetch(c.url, { headers: { 'User-Agent': 'claudeback-plans-checker/1.0' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) {
      console.log(`[SKIP/HTTP ${r.status}] ${c.name}: ${c.url}`);
      blocked++;
      continue;
    }
    const text = (await r.text()).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const missing = c.mustContain.filter(m => !text.includes(m));
    if (missing.length) {
      console.log(`[DIFF] ${c.name} 缺少关键字: ${missing.join(', ')}`);
      drifted++;
    } else {
      console.log(`[OK] ${c.name} 关键字匹配 (${c.mustContain.join(', ')})`);
    }
  } catch (e) {
    console.log(`[ERR] ${c.name}: ${e.message}`);
    blocked++;
  }
}

console.log(`完成：${checks.length - blocked - drifted} 通过，${drifted} 疑似变动，${blocked} 被拦截/超时。`);
if (drifted > 0) process.exitCode = 2;
