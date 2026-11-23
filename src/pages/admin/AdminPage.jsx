import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell, { EmptyState } from '../../components/common/PageShell.jsx';
import { TextInput, TextArea, Select, FormAlert, SubmitButton } from '../../components/common/Form.jsx';
import useResource from '../../hooks/useResource.js';
import useApi from '../../hooks/useApi.js';
import { adminService } from '../../services/adminService.js';
import { notificationService } from '../../services/notificationService.js';
import { membershipService } from '../../services/membershipService.js';
import { refreshMembership } from '../../features/membership/useMembership.js';
import { useToast } from '../../context/ToastContext.jsx';

const fmt = (v, money) => (money ? `₹${Math.round(v).toLocaleString('en-IN')}` : Number.isInteger(v) ? v.toLocaleString('en-IN') : v.toFixed(1));
const isMoney = (label) => /revenue|amount|sales|income|₹/i.test(label);

export default function AdminPage() {
  const dash = useResource('admin:dashboard', (a) => adminService.dashboard(a), { fallback: [] });
  const stats = useResource('admin:stats', (a) => adminService.statistics(a), { fallback: [] });
  const revenue = useResource('admin:revenue', (a) => adminService.revenue(a), { fallback: { series: [], kpis: [] }, accept: (d) => d?.series?.length || d?.kpis?.length });
  const occ = useResource('admin:occupancy', (a) => adminService.occupancy(a), { fallback: [] });
  const kpis = [...(dash.data || []), ...(stats.data || [])].filter((k, i, all) => all.findIndex((x) => x.key === k.key) === i).slice(0, 12);
  const heritage = useResource('admin:heritage', (a) => adminService.heritageStats(a), { fallback: [] });
  const incubator = useResource('admin:incubator', (a) => adminService.incubatorStats(a), { fallback: [] });
  const elderly = useResource('admin:elderly', (a) => adminService.elderlyDiyStats(a), { fallback: [] });
  const aiCost = useResource('admin:ai-cost', (a) => adminService.aiCostStats(a), { fallback: [] });
  const flagship = [['Heritage restoration', heritage], ['DIY incubator', incubator], ['Elderly DIY', elderly], ['AI design cost', aiCost, true]];
  const anyError = [dash, stats, revenue, occ].find((r) => r.error)?.error;

  return (
    <PageShell title="Admin dashboard" eyebrow="Weekend-Live admin" crumbs={[[null, 'Admin']]}
      actions={<div className="row-btns"><Link className="btn btn-primary btn-small" to="/admin/ai-visualizations">AI review queue</Link><button type="button" className="btn btn-outline btn-small" onClick={() => [dash, stats, revenue, occ, heritage, incubator, elderly, aiCost].forEach((r) => r.reload())}>↻ Refresh</button></div>}>
      {anyError && <p className="f-alert f-alert-error">{anyError}</p>}
      <section aria-label="Key figures">
        {dash.loading || stats.loading ? <div className="kpi-grid">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton kpi" />)}</div>
          : kpis.length ? <div className="kpi-grid">{kpis.map((k) => <div key={k.key} className="kpi card"><span className="kpi-label">{k.label}</span><b className="kpi-value">{fmt(k.value, isMoney(k.label))}</b></div>)}</div>
            : <EmptyState icon="📊" title="No dashboard data yet" />}
      </section>
      <section className="admin-flagship" aria-labelledby="admin-flagship-h">
        <h2 id="admin-flagship-h">Flagship programmes</h2>
        <div className="admin-flagship-grid">
          {flagship.map(([title, r, money]) => (
            <div key={title} className="card admin-flag-card">
              <h3>{title}</h3>
              {r.loading ? <div className="skeleton kpi" /> : r.data?.length ? (
                <dl>{r.data.slice(0, 6).map((k) => <div key={k.key}><dt>{k.label}</dt><dd>{fmt(k.value, money || isMoney(k.label) || /cost/i.test(k.label))}</dd></div>)}</dl>
              ) : <p className="muted">No data yet.</p>}
            </div>
          ))}
        </div>
      </section>
      <div className="admin-charts">
        <BarChart title="Revenue" subtitle="By period" data={revenue.data?.series || []} money loading={revenue.loading} />
        <BarChart title="Campaign occupancy" subtitle="Share of seats booked" data={(occ.data || []).map((r) => ({ ...r, value: r.value <= 1 && r.value > 0 ? r.value * 100 : r.value }))} percent horizontal loading={occ.loading} />
      </div>
      <div className="admin-tools">
        <NotificationTool />
        <AssignMembershipTool />
        <GrantCreditsTool />
      </div>
    </PageShell>
  );
}

// Single-series bar chart: one amber hue (validated), 4px rounded data ends,
// hairline grid, hover/focus tooltip, and a table view.
function BarChart({ title, subtitle, data, money = false, percent = false, horizontal = false, loading }) {
  const [hover, setHover] = useState(null);
  const [table, setTable] = useState(false);
  const show = (v) => (percent ? `${Math.round(v)}%` : fmt(v, money));
  const max = Math.max(percent ? 100 : 0, ...data.map((d) => d.value), 1);
  const peak = data.reduce((m, d, i) => (d.value > (data[m]?.value ?? -1) ? i : m), 0);

  return (
    <figure className="card chart">
      <figcaption className="chart-head">
        <div><h3>{title}</h3><span className="muted">{subtitle}</span></div>
        {data.length > 0 && <button type="button" className="link-btn" onClick={() => setTable((t) => !t)} aria-pressed={table}>{table ? 'Show chart' : 'Show table'}</button>}
      </figcaption>
      {loading ? <div className="skeleton chart-skel" /> : !data.length ? <p className="muted">No data yet.</p> : table ? (
        <table className="data-table"><thead><tr><th>{horizontal ? 'Campaign' : 'Period'}</th><th>{percent ? 'Occupancy' : 'Value'}</th>{horizontal && <th>Booked / seats</th>}</tr></thead>
          <tbody>{data.map((d) => <tr key={d.label}><td>{d.label}</td><td>{show(d.value)}</td>{horizontal && <td>{Number.isFinite(d.booked) ? `${d.booked} / ${d.capacity ?? '—'}` : '—'}</td>}</tr>)}</tbody></table>
      ) : horizontal ? (
        <ul className="hbars" onMouseLeave={() => setHover(null)}>
          {data.map((d, i) => (
            <li key={d.label} className="hbar" tabIndex={0} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} aria-label={`${d.label}: ${show(d.value)}`}>
              <span className="hbar-label">{d.label}</span>
              <span className="hbar-track"><span className="hbar-fill" style={{ width: `${(d.value / max) * 100}%` }} /></span>
              <span className={`hbar-value${i === peak || hover === i ? '' : ' faint'}`}>{show(d.value)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="vbars" role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${show(d.value)}`).join(', ')}`} onMouseLeave={() => setHover(null)}>
          <div className="vbars-grid" aria-hidden="true">{[1, 0.5, 0].map((t) => <span key={t} style={{ bottom: `${t * 100}%` }}><em>{show(max * t)}</em></span>)}</div>
          <div className="vbars-plot">
            {data.map((d, i) => (
              <button type="button" key={d.label} className="vbar-col" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} aria-label={`${d.label}: ${show(d.value)}`}>
                <span className="vbar" style={{ height: `${(d.value / max) * 100}%` }} />
                <span className="vbar-label">{d.label}</span>
                {(hover === i) && <span className="chart-tip" role="tooltip"><b>{show(d.value)}</b><small>{d.label}</small></span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </figure>
  );
}

function NotificationTool() {
  const [v, setV] = useState({ channel: 'whatsapp', to: '', subject: '', title: '', message: '', audience: 'all' });
  const send = useApi((a) => notificationService.send(a));
  const { toast } = useToast();
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!v.message.trim() || (v.channel !== 'push' && !v.to.trim())) return;
    const res = await send.execute(v);
    if (res.success) { toast(`${v.channel === 'push' ? 'Push notification' : v.channel.toUpperCase()} sent`); setV({ ...v, message: '', subject: '', title: '' }); }
  };
  return (
    <form className="card form-card notify" onSubmit={submit} noValidate>
      <h2>Send a notification</h2>
      <p className="muted">Reminders, booking updates or announcements. Messages are sent from the Weekend-Live backend.</p>
      <div className="f-row">
        <Select label="Channel" options={[['whatsapp', 'WhatsApp'], ['sms', 'SMS'], ['email', 'Email'], ['push', 'Push (app users)']]} value={v.channel} onChange={set('channel')} />
        {v.channel === 'push'
          ? <Select label="Audience" options={[['all', 'All users'], ['members', 'Members'], ['upcoming', 'Booked for upcoming workshops']]} value={v.audience} onChange={set('audience')} />
          : <TextInput label={v.channel === 'email' ? 'To (email)' : 'To (phone)'} type={v.channel === 'email' ? 'email' : 'tel'} value={v.to} onChange={set('to')} />}
      </div>
      {v.channel === 'email' && <TextInput label="Subject" value={v.subject} onChange={set('subject')} />}
      {v.channel === 'push' && <TextInput label="Title" value={v.title} onChange={set('title')} />}
      <TextArea label="Message" rows={3} maxLength={v.channel === 'sms' ? 320 : 2000} value={v.message} onChange={set('message')} hint={v.channel === 'sms' ? `${v.message.length}/320` : undefined} />
      <FormAlert>{send.error}</FormAlert>
      <SubmitButton loading={send.loading} loadingText="Sending…" disabled={!v.message.trim() || (v.channel !== 'push' && !v.to.trim())}>Send</SubmitButton>
    </form>
  );
}

// Admin only (route is wrapped in RequireAuth admin). Never shown to normal users.
/** Plans an admin can assign (dbo.MembershipPlans, seed 007): code, name, monthly AI credits. */
export const ASSIGNABLE_PLANS = [
  ['FREE', 'Free', 1], ['EXPLORER', 'Explorer', 5], ['MAKER', 'Maker', 15], ['CREATOR', 'Creator', 50],
  ['BRONZE', 'Bronze', 5], ['SILVER', 'Silver', 15], ['GOLD', 'Gold', 30], ['CORPORATE', 'Corporate', 100],
];

/** Find a member by email (or user ID), see their plan and credits, and assign a new plan. */
function AssignMembershipTool() {
  const [term, setTerm] = useState('');
  const [plan, setPlan] = useState('');
  const [confirming, setConfirming] = useState(false);
  const lookup = useApi((a) => membershipService.lookupUser(a));
  const assign = useApi((a) => membershipService.assignMembership(a));
  const { toast } = useToast();
  const user = lookup.data;
  const termOk = /^\d+$/.test(term.trim()) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(term.trim());
  const planName = (code) => ASSIGNABLE_PLANS.find(([c]) => c === code)?.[1] || code || 'No plan';

  const find = async (e) => {
    e.preventDefault();
    if (!termOk) return;
    assign.reset(); setConfirming(false); setPlan('');
    await lookup.execute({ term });
  };
  const doAssign = async () => {
    if (!user || !plan) return;
    const res = await assign.execute({ userId: user.userId, planCode: plan });
    setConfirming(false);
    if (res.success) {
      toast(`${user.email} is now on ${planName(plan)}`);
      refreshMembership();
      lookup.execute({ term: String(user.userId) });
    }
  };

  return (
    <form className="card form-card" onSubmit={find} noValidate>
      <h2>Assign membership</h2>
      <p className="muted">Find a member, check their plan and AI credits, then assign a plan. Used credits are kept; the welcome credit is given only once.</p>
      <div className="f-row">
        <TextInput label="Email or user ID" value={term} onChange={(e) => setTerm(e.target.value)} autoComplete="off"
          error={term && !termOk ? 'Enter an email address or a numeric user ID.' : ''} />
      </div>
      <SubmitButton loading={lookup.loading} loadingText="Finding…" disabled={!termOk}>Find user</SubmitButton>
      <FormAlert>{lookup.error}</FormAlert>

      {user && (
        <div className="assign-user">
          <dl className="assign-facts">
            <div><dt>User</dt><dd>{user.displayName || 'N/A'} <span className="muted">(ID {user.userId})</span></dd></div>
            <div><dt>Email</dt><dd>{user.email}</dd></div>
            <div><dt>Status</dt><dd>{user.isActive ? 'Active' : 'Inactive'}{user.role ? ` · ${user.role}` : ''}</dd></div>
            <div><dt>Current plan</dt><dd>{user.planCode ? planName(user.planCode) : 'No active plan'}</dd></div>
            <div><dt>AI credits left</dt><dd>{user.remaining} <span className="muted">of {user.allocated}</span></dd></div>
          </dl>
          {!user.isActive && <p className="f-alert f-alert-info">This account is inactive. The plan can be assigned, but the user can't sign in until the account is activated.</p>}
          <Select label="New plan" value={plan} onChange={(e) => { setPlan(e.target.value); setConfirming(false); }}
            options={[['', 'Choose a plan'], ...ASSIGNABLE_PLANS.map(([c, n, credits]) => [c, `${n} · ${credits} credit${credits === 1 ? '' : 's'} a month${c === user.planCode ? ' (current)' : ''}`])]} />
          {!confirming ? (
            <button type="button" className="btn btn-primary" disabled={!plan || assign.loading} onClick={() => setConfirming(true)}>Assign plan</button>
          ) : (
            <div className="assign-confirm" role="alertdialog" aria-label="Confirm plan change">
              <p>Change <b>{user.email}</b> from <b>{user.planCode ? planName(user.planCode) : 'no plan'}</b> to <b>{planName(plan)}</b>?</p>
              <div className="row-btns">
                <button type="button" className="btn btn-primary" disabled={assign.loading} onClick={() => void doAssign()}>{assign.loading ? 'Assigning…' : 'OK, assign'}</button>
                <button type="button" className="btn btn-outline" disabled={assign.loading} onClick={() => setConfirming(false)}>Cancel</button>
              </div>
            </div>
          )}
          <FormAlert>{assign.error}</FormAlert>
          {assign.data && (
            <p className="f-alert f-alert-success" role="status">
              Assigned {assign.data.planName || planName(assign.data.planCode)}: {assign.data.monthlyCredits} monthly credit{assign.data.monthlyCredits === 1 ? '' : 's'}
              {assign.data.welcomeCredits ? ` + ${assign.data.welcomeCredits} welcome` : ''} · {assign.data.remaining} left.
            </p>
          )}
        </div>
      )}
    </form>
  );
}

function GrantCreditsTool() {
  const [v, setV] = useState({ userId: '', credits: '', reason: '' });
  const grant = useApi((a) => membershipService.grantBonusCredits(a));
  const { toast } = useToast();
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const userOk = Number.isInteger(Number(v.userId)) && Number(v.userId) > 0;
  const creditsOk = Number.isInteger(Number(v.credits)) && Number(v.credits) > 0;
  const submit = async (e) => {
    e.preventDefault();
    if (!userOk || !creditsOk) return;
    const res = await grant.execute(v);
    if (res.success) { toast(`Granted ${v.credits} bonus credit${Number(v.credits) === 1 ? '' : 's'} to user ${v.userId}`); refreshMembership(); setV({ userId: '', credits: '', reason: '' }); }
  };
  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2>Grant bonus AI credits</h2>
      <p className="muted">Adds credits to a member's AI Design Studio balance (e.g. promotions or goodwill).</p>
      <div className="f-row">
        <TextInput label="User ID" inputMode="numeric" value={v.userId} onChange={set('userId')} error={v.userId && !userOk ? 'Enter a numeric user ID.' : ''} />
        <TextInput label="Credits" type="number" min="1" step="1" value={v.credits} onChange={set('credits')} error={v.credits && !creditsOk ? 'Enter a whole number above 0.' : ''} />
      </div>
      <TextInput label="Reason" value={v.reason} onChange={set('reason')} optional maxLength={200} hint="e.g. Promotion" />
      <FormAlert>{grant.error}</FormAlert>
      <SubmitButton loading={grant.loading} loadingText="Granting…" disabled={!userOk || !creditsOk}>Grant credits</SubmitButton>
    </form>
  );
}
