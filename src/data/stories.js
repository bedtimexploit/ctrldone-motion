// One illustrative order, followed from a search to a branch pickup.
export const stories=[
 {
  id:'web',slug:'web-development',title:'Websites & software',line:['We build','websites.'],
  copy:'Let people buy on their phone and send paid orders straight to your team.',
  headline:'A checkout that fits in one hand.',
  detail:'A customer wants one bag of beans. They pick a size, choose pickup and pay as a guest. We connect the store to your stock and payments so the counter gets the order straight away.',
  action:'Plan a website',tint:'#f8dfd1',wash:'#f4ad88',ink:'#a03313',pop:'#ff632c',
  sub:'Build a store, booking site or custom app.'
 },{
  id:'seo',slug:'marketing',title:'Marketing & SEO',line:['We grow','brands.'],
  copy:'Bring customers to the right page and see what led to a sale.',
  headline:'From search to store.',
  detail:'Someone searches for coffee beans nearby. We build a page around that search with the blend, price and pickup options. Tracking shows which searches and ads turn into orders.',
  action:'Plan a campaign',tint:'#f7eac1',wash:'#f7c757',ink:'#87500b',pop:'#fdab13',
  sub:'Connect search and ads to actual orders.'
 },{
  id:'ai',slug:'ai-automation',title:'AI & automation',line:['We build','AI tools.'],
  copy:'Answer order questions automatically. Pass exceptions to a person.',
  headline:'“Is my order ready?”',
  detail:'The assistant checks who’s asking, looks up the order and replies with the pickup time. If the customer needs help, your team gets the whole conversation.',
  action:'Automate a task',tint:'#e5e0fa',wash:'#c2acf3',ink:'#544194',pop:'#8a62db',
  sub:'Answer FAQs and pass tricky cases to staff.'
 },{
  id:'data',slug:'data-analytics',title:'Data & analytics',line:['We make','data clear.'],
  copy:'See what’s selling, what’s left and which branch needs a refill.',
  headline:'When should we roast more?',
  detail:'Eight bags left. Two sold each day. That gives the branch four days of stock. We bring sales and inventory into one report so the manager can schedule the next roast.',
  action:'Build a dashboard',tint:'#d9ebde',wash:'#9fd8be',ink:'#126049',pop:'#37b081',
  sub:'See sales and stock in one report.'
 },{
  id:'security',slug:'cybersecurity',title:'Cybersecurity',line:['We secure','systems.'],
  copy:'Let staff update orders while keeping customer lists private.',
  headline:'The right keys for each shift.',
  detail:'A barista needs to mark an order ready. They don’t need to export customer details. We review staff accounts, set permissions by role and test that sensitive actions stay restricted.',
  action:'Review access',tint:'#dce8f8',wash:'#9ebff0',ink:'#244e92',pop:'#497cdd',
  sub:'Review staff access and protect customer data.'
 },{
  id:'network',slug:'cloud',title:'Cloud & networks',line:['We link','branches.'],
  copy:'Keep tills and cloud tools connected when a branch loses its main line.',
  headline:'The line drops. Orders still arrive.',
  detail:'When the main line fails, a backup connection takes over and the manager gets an alert. We set up the switch, test it at the branch and leave a recovery guide your team can use.',
  action:'Connect your locations',tint:'#f7dfe4',wash:'#efa7af',ink:'#8c2b48',pop:'#ef5972',
  sub:'Link branches, monitor outages and plan backups.'
 }
];
export const sequence=['seo','web','ai','data','security','network'].map(id=>stories.find(s=>s.id===id));
export const servicePath = s => '/services/' + s.slug + '/';
export const paint=s=>'--tone:'+s.tint+';--wash:'+s.wash+';--tone-ink:'+s.ink+';--pop:'+s.pop;
