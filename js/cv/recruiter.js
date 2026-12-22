import {defaultConfig} from './config.js';
// Source-derived editorial preset. It never adds a result, title or credential.
export function recruiterDraft(draft) {
  const next=JSON.parse(JSON.stringify(draft));next.overrides={...next.overrides};next.excluded=[...next.excluded];next.concise=false;
  next.config={...defaultConfig(),preset:'senior-qa',targetRole:'Senior QA Engineer',sectionOrder:['Professional Experience','Selected Achievements','Technical Skills','Key Projects','Education','Certifications'],contactLabels:{'contact.linkedin':'LinkedIn','contact.github':'GitHub / Portfolio'},headingLabels:{Certifications:'Certifications & Training'}};
  next.style={...next.style,rendererVersion:2,fontSize:10.5,lineHeight:1.2,margin:45.35,pageLimit:2,sectionSpacing:9,itemSpacing:5,bulletSpacing:2,datePlacement:'inline'};delete next.style.locked;
  const hide=field=>{if(!next.excluded.includes(field.key))next.excluded.push(field.key);};
  const rewrite=(field,value)=>{if(!Object.hasOwn(next.overrides,field.key))next.overrides[field.key]=value;};
  for(const field of next.fields){
    if(field.optional)hide(field);
    if(field.key==='summary'&&/API test automation/i.test(field.text)&&/performance/i.test(field.text)&&/CI\/CD/i.test(field.text))rewrite(field,'Quality Assurance Engineer focused on API test automation, performance testing, and CI/CD workflows. Experience with enterprise software testing and AI-assisted QA workflows.');
    if(field.group?.startsWith('job.')){
      const group=next.fields.filter(x=>x.group===field.group),intern=group.some(x=>x.kind==='itemTitle'&&/intern/i.test(x.text));
      if(field.kind==='paragraph')hide(field);
      if(intern&&field.kind==='bullet'&&group.filter(x=>x.kind==='bullet').indexOf(field)>=2)hide(field);
      if(field.kind==='bullet'&&/API Automation.*Postman.*GitHub Actions/.test(field.text))rewrite(field,'Built a Postman API testing workflow integrated with GitHub Actions.');
      if(field.kind==='bullet'&&/Performance Testing.*JMeter/.test(field.text))rewrite(field,'Executed JMeter load and stress tests to validate system performance.');
      if(field.kind==='bullet'&&/AI-Powered QA.*Prompt engineering/.test(field.text))rewrite(field,'Used prompt engineering and AI-assisted workflows for QA tasks.');
      if(field.kind==='bullet'&&/Mentored 5 members/.test(field.text))rewrite(field,'Mentored 5 QA team members across Middle, Junior, and Fresher levels.');
    }
    if(field.kind==='skill')rewrite(field,(field.brief||field.text).replace(/\b Tool\b/g,'').replace(/Jmeter/g,'JMeter').replace(/Test Document(?:ation)?\b/g,'Test planning & documentation').replace(/Jira - Project Management And Issue Tracking(?: Tool)?/g,'Jira').replace(/GitHub Actions - CI\/CD Automation/g,'GitHub Actions').replace(/Windows Scheduler - Automation Scheduling/g,'Windows Task Scheduler').replace(/Programming Languages: JavaScript, Database [—-] SQL \/ SQL Server/g,'Languages & Databases: JavaScript, SQL / SQL Server').replace(/n8n - Workflow Automation/g,'n8n'));
    if(field.group?.startsWith('project.')&&field.kind==='paragraph')rewrite(field,field.brief||field.text.split(/\n\n/)[0].match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim()||field.text);
    if(field.group?.startsWith('project.')&&/\.impact\.[1-9]\d*$/.test(field.key))hide(field);
    if(field.group?.startsWith('cert.')&&field.kind==='itemTitle'){
      let course=false;try{const host=new URL(field.link).hostname;course=host==='udemy.com'||host.endsWith('.udemy.com');}catch{}
      if(course&&/ISTQB/i.test(field.text)&&!/^Course completion:/i.test(field.text))rewrite(field,`Course completion: ${field.text.replace(/^ISTQB Certified Tester\s*-\s*/i,'ISTQB ').replace(/\s*\(Vietnamese\)/g,'')}`);
      if(/Educator|Vibe Coding/i.test(field.text))hide(field);
    }
    if(field.key.startsWith('achievement.')){
      if(/CI\/CD Pipeline/.test(field.text)&&/GitHub Actions/.test(field.text))rewrite(field,'Automated API tests and email reports through a GitHub Actions CI/CD pipeline.');
      if(/Performance Benchmark/.test(field.text)&&/200,000/.test(field.text))rewrite(field,'Collaborated with Backend, Database, and DevOps teams on JMeter load and stress testing; the system handled 200,000+ records within 2 seconds in the reported benchmark.');
      if(/Bug Hunter 2025/.test(field.text))rewrite(field,'Received the Bug Hunter 2025 annual recognition award for defect detection and quality assurance contributions.');
    }
    if(field.kind==='bullet'&&/all AI chatbot conversation paths/.test(field.text))rewrite(field,'Tested AI chatbot conversation paths, including fallback, escalation, and edge case scenarios.');
    if(field.kind==='bullet'&&/Identified and remediated 12 security vulnerabilities/.test(field.text))rewrite(field,'Identified 12 security vulnerabilities before launch.');
    if(field.key.startsWith('degree.')&&field.kind==='paragraph')hide(field);
  }
  const projects=[...new Set(next.fields.filter(x=>x.group?.startsWith('project.')).map(x=>x.group))];
  next.fields.filter(x=>x.kind==='itemTitle'&&x.group?.startsWith('project.')&&projects.indexOf(x.group)>=2).forEach(hide);
  const achievements=next.fields.filter(x=>x.key.startsWith('achievement.'));achievements.slice(3).forEach(hide);
  const certificates=next.fields.filter(x=>x.kind==='itemTitle'&&x.group?.startsWith('cert.')).sort((a,b)=>Number(/ISTQB|test|quality|automation/i.test(b.text))-Number(/ISTQB|test|quality|automation/i.test(a.text)));
  certificates.slice(4).forEach(hide);
  return next;
}

const leadProjectOrder = {
  lead: [/AI-Assisted QA Workflow/i, /CRM System/i, /Promotion Claim Automation/i],
  automation: [/API Automation & AI Reporting/i, /Communication Hub/i],
  validation: [/CRM System/i, /API Automation & AI Reporting/i],
};

export function qaLeadDraft(draft, focus = 'lead') {
  const next = recruiterDraft({...draft, excluded: []});
  next.config.preset = 'qa-lead';
  next.config.targetRole = focus==='automation' ? 'Quality Assurance Lead - API Automation'
    : focus==='validation' ? 'Quality Assurance Lead - Performance and Security'
    : 'Quality Assurance Lead';
  next.config.sectionOrder = ['Professional Experience', 'Technical Skills', 'Key Projects', 'Selected Achievements', 'Education', 'Certifications'];
  Object.assign(next.style, {fontSize: 11, lineHeight: 1.22, margin: 48.2, headerAlignment: 'center'});
  const excluded = new Set([...next.excluded, 'contact.linkedin', 'contact.github']);
  const fields = next.fields;
  const groupFor = (prefix, pattern) => fields.find(field =>
    field.kind === 'itemTitle' && field.group?.startsWith(prefix) && pattern.test(field.text)
  )?.group;
  const write = (field, value) => {
    if (field && !Object.hasOwn(draft.overrides ?? {}, field.key)) next.overrides[field.key] = value;
  };
  const tools = fields.find(field => field.kind==='skill' && /^Frameworks & Tools:/i.test(field.brief ?? field.text));
  if(tools && next.overrides[tools.key])write(tools,next.overrides[tools.key].replace('AI Tools - ', ''));
  const lead = groupFor('job.', /^(Quality Assurance|QA) Lead$/i);
  const job = fields.filter(field => lead && field.group === lead);
  const description = job.find(field => field.kind === 'paragraph')?.text ?? '';
  const bullet = pattern => job.find(field => field.kind === 'bullet' && pattern.test(field.text));
  const team = bullet(/QA Team Leadership.*more than 10 QA engineers/i);
  const delivery = bullet(/QA Delivery.*more than 15 products and projects/i);
  if (team && delivery) {
    write(fields.find(field => field.key === 'summary'), 'Quality Assurance Lead managing more than 10 QA engineers across more than 15 products and projects. Tailors development processes to each project and builds AI tools for testing and reporting.');
  }
  if (team) write(team, team.text.replace(/^QA Team Leadership\s*[—–-]\s*/, ''));
  if (delivery) write(delivery, delivery.text.replace(/^QA Delivery\s*[—–-]\s*/, ''));
  const ai = bullet(/AI Framework Development/i);
  if (ai && /Jira MCP and Teamwork CLI/i.test(description) && /Postman CLI and Newman/i.test(description)) {
    write(ai, 'Co-develop an AI framework with Jira MCP and Teamwork CLI. Use AI agents to summarize Postman CLI and Newman regression reports.');
  }
  const performance = bullet(/Performance Testing.*JMeter/i);
  if (performance) write(performance, performance.text.replace(/^Performance Testing\s*[—–-]\s*/, '').replace(/within two seconds/i,'within 2 seconds'));
  for (const label of ['Security Testing','Team Development']) {
    const field=job.find(value=>value.kind==='bullet'&&value.text.startsWith(label));
    if(field)write(field,field.text.slice(label.length).replace(/^\s*[—–-]\s*/,''));
  }
  const security=bullet(/^Security Testing/i);
  // Editorial rules for the lead application. Match evidence, not legacy item IDs.
  if (focus === 'lead' && team && delivery) {
    if (/junior to senior/i.test(team.text) && /workload/i.test(team.text))
      write(team, 'Lead more than 10 QA engineers from junior to senior level, assigning work based on technical experience and capacity.');
    if (/my manager/i.test(delivery.text) && /deployment planning/i.test(delivery.text))
      write(delivery, 'Own deployment planning and ETA tracking across more than 15 products and projects. Report progress and release risks to management.');
    const process = job.find(x => x.kind === 'paragraph');
    if (process && /requirements review to deployment/.test(description) && /client demo/.test(description)) {
      const summary = fields.find(x => x.key === 'summary');
      if (performance && security && /Postman CLI and Newman/.test(description) && bullet(/^Team Development.*coach/i)) {
        write(summary, 'Quality Assurance Lead focused on risk-based test strategy, release readiness and team development. Combines hands-on API automation, performance testing and security testing with coaching and cross-functional release planning.');
      }
      excluded.delete(process.key);
      write(process, 'Adapt the QA process to each project, from requirements review and test planning to client demos and deployment checks. Partner with product and engineering to prioritize defects before release.');
    }
    const coaching = bullet(/^Team Development.*monthly training.*one-on-one/i);
    const training = fields.find(x => x.key.startsWith('achievement.') && /monthly training on test design, API automation, estimation/i.test(x.text));
    if (coaching && training) write(coaching, 'Run monthly training in test design, API automation and estimation. Use one-on-one meetings to gather feedback and coach individual engineers.');
    const automation = bullet(/^API Automation.*Postman CLI and Newman/i);
    if (automation && ai && /Postman CLI and Newman/.test(next.overrides[ai.key] || '') && !Object.hasOwn(draft.overrides ?? {}, automation.key))
      excluded.add(automation.key);
    for (const field of fields) {
      const text = field.text;
      if (field.kind === 'skill') {
        if (/^Testing Skills:.*regression.*exploratory.*end-to-end/i.test(text))
          write(field, 'Testing: Functional, integration, regression, exploratory, end-to-end and API testing');
        if (/^Programming Languages: JavaScript.*SQL Server/i.test(text))
          write(field, 'Languages and Databases: JavaScript, SQL, SQL Server');
        if (/^AI Workflow.*Jira MCP.*Teamwork CLI/i.test(text))
          write(field, 'AI Workflows: Test design, defect reporting, log analysis, Jira MCP and Teamwork CLI');
      }
      if (field.group?.startsWith('job.') && field.group !== lead && field.kind === 'bullet')
        write(field, text.replace(/^(Manual Testing|Bug Reporting)\s*[—–-]\s*/, ''));
      if (field.key.startsWith('achievement.')) {
        if (/Bug Hunter 2025.*critical defects/i.test(text)) write(field, 'Received the 2025 Bug Hunter award for identifying critical defects before production.');
        if (/AI-Driven QA.*40%.*Trained QA engineers and business analysts/i.test(text)) {
          excluded.delete(field.key);
          write(field, 'Trained QA engineers and business analysts in AI-assisted test design. Testing productivity increased by 40%.');
        }
      }
      if (!field.group?.startsWith('project.')) continue;
      if (field.kind === 'meta') {
        if (/^Key Contributor · AI Framework Design & Development/.test(text)) write(field, 'Key contributor, AI framework design and development');
        if (/^Middle Quality Assurance — Kraft Heinz/.test(text)) write(field, 'Mid-level QA Engineer');
        if (/^Senior Quality Assurance — Internal Product/.test(text)) write(field, 'Senior QA Engineer');
      }
      if (/^CRM System - SiliconStack$/.test(text)) write(field, 'Automotive CRM System - Silicon Stack');
      if (field.key.endsWith('.domain')) {
        if (/shared testing guides.*workflow rules/.test(text)) write(field, 'Co-developed AI workflows that use project requirements and shared QA guidelines to draft test cases and defect reports.');
        if (/service history.*scheduled reminders/.test(text)) write(field, 'Tested service reminders and customer campaigns for an automotive CRM, focusing on security and performance under load.');
        if (/invoice data.*Kraft Heinz/i.test(text)) write(field, 'Built API regression tests for invoice extraction and verified tax calculations across PDF and Excel formats.');
      }
      if (/^Load tests validated.*50,000|^Test coverage reached 95%/.test(text)) excluded.delete(field.key);
      if (/^Analysts and engineers can review/.test(text)) write(field, 'Linked requirements to test evidence and results for joint reviews by analysts and engineers.');
    }
  }
  const priorities=(focus==='lead'?[team,delivery,bullet(/^Team Development/i),ai,performance,security]:focus==='automation'?[team,ai,delivery]:focus==='validation'?[team,performance,security]:[])
    .filter(Boolean);
  if(priorities.length){
    const ordered=[...new Set([...priorities,...job.filter(field=>field.kind==='bullet')])];
    let index=0;
    next.fields=fields.map(field=>field.group===lead&&field.kind==='bullet'?ordered[index++]:field);
  }
  const employer = job.find(field => field.kind === 'company');
  const date = job.find(field => field.kind === 'date');
  if (employer?.text === 'Silicon Stack' && date && /^Aug 2021\s*[—–-]\s*Present$/i.test(date.text) &&
      !['owner_confirmed', 'externally_verified'].includes(date.factStatus)) {
    write(date, `Company tenure: ${date.text}`);
  }
  const projects = fields.filter(field => field.kind === 'itemTitle' && field.group?.startsWith('project.'));
  const preferred = (leadProjectOrder[focus] ?? leadProjectOrder.lead)
    .map(pattern => groupFor('project.', pattern)).filter(Boolean);
  if (preferred.length) {
    next.config.groupOrder = [...new Set([...preferred, ...projects.map(field => field.group)])].slice(0, Math.max(2, preferred.length));
    for (const project of projects) {
      if (next.config.groupOrder.includes(project.group)) excluded.delete(project.key);
      else excluded.add(project.key);
    }
  }
  // Keep the stronger scoped benchmark in Experience when it is already present there.
  if (/200,000\+ records/i.test(performance?.text ?? '')) {
    fields.filter(field => /^Performance Benchmark\b/.test(field.text)).forEach(field => excluded.add(field.key));
  }
  next.excluded = [...excluded];
  return next;
}
