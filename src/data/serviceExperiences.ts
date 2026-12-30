/** Illustrative scenarios, not client cases or measured results. */
export const SERVICE_EXPERIENCES: Record<string, {headline:string, outcome:string, deliverables:string[], demo:string, action:string}> = {
  ai: {
    headline: 'Give routine work to a system.',
    outcome: 'Route requests, update records and connect the tools you already use. Keep human review where it matters.',
    deliverables: ['Workflow mapping', 'Connected automations', 'AI agents with review steps'],
    demo:'Request routing', action:'Run workflow'
  },
  security: {
    headline: 'Find weaknesses before they become incidents.',
    outcome: 'Find the gaps that matter, prioritise them and get a plan to fix them. Agree the scope before testing starts.',
    deliverables: ['Authorised security testing', 'Prioritised findings', 'Remediation guidance'],
    demo:'Security review', action:'Run sample checks'
  },
  web: {
    headline: 'Build software people actually want to use.',
    outcome: 'Company websites, web apps and internal tools. Designed for the people who use them, engineered for your existing systems.',
    deliverables: ['Responsive design', 'Web apps and dashboards', 'Backend and integrations'],
    demo:'Responsive workspace', action:'Switch to mobile'
  },
  data: {
    headline: 'Make the next decision clearer.',
    outcome: 'Bring scattered data together and make it clear enough for your team to act on.',
    deliverables: ['Data integration', 'Custom dashboards', 'Reporting and analytics'],
    demo:'Business overview', action:'View monthly'
  },
  seo: {
    headline: 'Make the right pages easier to find.',
    outcome: 'Fix technical issues, improve the pages people search for and track where enquiries come from.',
    deliverables: ['Technical site audit', 'Search-ready pages', 'Conversion tracking'],
    demo:'Search preview', action:'Apply improvements'
  },
  network: {
    headline: 'Keep your systems connected.',
    outcome: 'Build networks and cloud infrastructure with monitoring, clear configurations and a plan for failure.',
    deliverables: ['Network and cloud design', 'Monitoring and configuration', 'Handover documentation'],
    demo:'Request routing', action:'Simulate failover'
  },
};
