/* Integration checks against the isolated kafka-from-scratch Compose project.
   Resets course practice topics. Never point BOOTSTRAP_SERVERS at another cluster. */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';import {writeFixes} from './case-fixes.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),cwd=path.join(root,'labs');
const suite=process.argv[2]||'core',log=[];fs.mkdirSync(path.join(root,'.qa'),{recursive:true});
function docker(args,{allowFailure=false,match=null,timeout=90000}={}){const r=spawnSync('docker',['compose',...args],{cwd,encoding:'utf8',timeout,maxBuffer:8*1024*1024});const out=(r.stdout||'')+(r.stderr||'');log.push({args,status:r.status,output:out});fs.writeFileSync(path.join(root,'.qa',`labs-${suite}.json`),JSON.stringify(log,null,2));if(r.error)throw r.error;if(!allowFailure&&r.status!==0)throw new Error(`docker compose ${args.join(' ')} failed:\n${out}`);if(match&&!match.test(out))throw new Error(`Missing ${match} in:\n${out}`);console.log(`${r.status===0?'PASS':'EXPECTED FAILURE'} ${args.join(' ')}`);return out;}
const lab=(...a)=>docker(['run','--rm','lab',...a.map(String)]);
const expect=(args,pattern)=>docker(['run','--rm','lab',...args.map(String)],{match:pattern});
const failure=(args,pattern)=>{const out=docker(['run','--rm','lab',...args.map(String)],{allowFailure:true,match:pattern});if(log.at(-1).status===0)throw new Error('Expected nonzero exit');return out;};
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function eventually(fn,predicate,ms=45000){const end=Date.now()+ms;let out;do{try{out=fn();if(predicate(out))return out;}catch(err){out=String(err);}await pause(2000);}while(Date.now()<end);throw new Error('Condition not reached: '+out);}
if(suite==='core'){
  expect(['cluster'],/id: 3/);
  for(const n of [0,1,2,3,4,5,8,9,11,12,13,15,16,17,18,19,20,21,23,24,26,28,29,34])lab('prepare',n);
  for(const n of [2,3,4,5,8,11]){lab('seed',n);expect(['read',n],new RegExp('RECORDS '+([4,8,11].includes(n)?6:3)));}
  expect(['read',2],/RECORDS 3/);expect(['read',3],/event-type=OrderPlaced,trace-id=course-demo/);
  lab('expand',5,4);lab('seed',5);expect(['read',5],/RECORDS 6/);
  lab('prepare',6);expect(['benchmark',6,0,1024],/ACKNOWLEDGED 2000/);expect(['benchmark',6,20,65536],/ACKNOWLEDGED 2000/);expect(['offsets',6],/end=4000/);
  lab('seed',9);expect(['consume',9,'bookmarks'],/PROCESSED 3/);expect(['consume',9,'bookmarks'],/PROCESSED 0/);expect(['lag',9,'bookmarks'],/lag=0/);lab('reset',9,'bookmarks');expect(['consume',9,'bookmarks'],/PROCESSED 3/);
  lab('compact-seed',16);expect(['table',16],/TABLE \{A=30\}/);
  lab('seed',17);failure(['delivery','crash'],/INTENTIONAL CRASH/);lab('delivery','resume');expect(['read-topic','lab17-effects'],/RECORDS 4/);
  lab('duplicate',18);expect(['read',18],/RECORDS 2/);expect(['dedup',18],/APPLY event-E42[\s\S]*SKIP event-E42/);
  lab('transactions',19);expect(['read',19,'read_uncommitted'],/RECORDS 2/);expect(['read',19,'read_committed'],/RECORDS 1/);lab('seed',19);lab('eos',19);expect(['eos',19],/NO REMAINING INPUT/);
  expect(['schema','compatible'],/^COMPATIBLE/m);expect(['schema','incompatible'],/^INCOMPATIBLE/m);lab('put',20,'order-1','not-avro');expect(['read',20],/value=not-avro/);
  lab('seed',29);lab('reset',29,'ops');lab('consume',29,'ops');const lag=lab('lag',29,'ops');if((lag.match(/lag=0/g)||[]).length!==3)throw new Error('Lag did not reach zero on all partitions');
  lab('prepare',7);const modes=expect(['send-modes',7],/SYNC key=order-2 partition=\d offset=\d+ thread=main[\s\S]*CLOSED/);if(!/ASYNC key=order-3 partition=\d offset=\d+ thread=kafka-producer-network-thread/.test(modes))throw new Error('The callback did not run on the I/O thread');expect(['read',7],/RECORDS 3/);expect(['benchmark',7,20,65536],/ACKNOWLEDGED 2000[\s\S]*record-error-total=0\.0/);
  lab('prepare',10);lab('seed',10);expect(['consume',10,'loop'],/PROCESSED 3/);expect(['consume',10,'loop'],/PROCESSED 0/);expect(['seek',10,1],/offset=1 [\s\S]*offset=2 [\s\S]*SEEK partition=0 from=1 records=2 committed=nothing/);expect(['lag',10,'loop'],/committed=3 end=3 lag=0/);
  {const name='kafka-course-qa-loop';try{docker(['run','-d','--name',name,'lab','watch','10','loop']);await eventually(()=>lab('describe-group','loop'),s=>s.includes('lab10-0'));spawnSync('docker',['kill','-s','INT',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['wait',name],{encoding:'utf8',timeout:20000});const out=spawnSync('docker',['logs',name],{encoding:'utf8',timeout:20000});if(!/ASSIGNED \[lab10-0\][\s\S]*STOPPED by wakeup\(\)/.test((out.stdout||'')+(out.stderr||'')))throw new Error('watch did not stop through wakeup');expect(['describe-group','loop'],/members=,/);}finally{spawnSync('docker',['rm','-f',name],{encoding:'utf8',timeout:20000});}}
  {const tool=(name,...a)=>docker(['exec','kafka1','/opt/kafka/bin/'+name,'--bootstrap-server','kafka1:9092',...a]);const has=(out,pattern)=>{if(!pattern.test(out))throw new Error('Missing '+pattern+' in:\n'+out);};
    expect(['prepare',31],/READY lab31 does not exist now/);
    try{tool('kafka-topics.sh','--create','--if-not-exists','--topic','lab31','--partitions','3','--replication-factor','3');has(tool('kafka-topics.sh','--describe','--topic','lab31'),/PartitionCount: 3\s+ReplicationFactor: 3/);
      docker(['exec','-T','kafka1','sh','-c',"printf 'order-1:created\\norder-1:paid\\norder-2:created\\n' | /opt/kafka/bin/kafka-console-producer.sh --bootstrap-server kafka1:9092 --topic lab31 --reader-property parse.key=true --reader-property key.separator=:"]);
      const read=tool('kafka-console-consumer.sh','--topic','lab31','--group','cli-readers','--from-beginning','--max-messages','3','--formatter-property','print.key=true');has(read,/order-1\tcreated[\s\S]*order-1\tpaid/);has(read,/order-2\tcreated/);has(read,/Processed a total of 3 messages/);
      const rows=o=>o.split(/\r?\n/).filter(x=>/^cli-readers\s+lab31\s/.test(x)).map(x=>x.trim().split(/\s+/));
      const before=rows(tool('kafka-consumer-groups.sh','--describe','--group','cli-readers'));if(before.length!==3||!before.every(r=>r[5]==='0'))throw new Error('Tool lag after reading: '+JSON.stringify(before));
      const reset=rows(tool('kafka-consumer-groups.sh','--group','cli-readers','--topic','lab31','--reset-offsets','--to-earliest','--execute'));if(reset.length!==3||!reset.every(r=>r[3]==='0'))throw new Error('Reset rows: '+JSON.stringify(reset));
      has(tool('kafka-configs.sh','--entity-type','topics','--entity-name','lab31','--alter','--add-config','retention.ms=3600000'),/Completed updating config for topic lab31/);has(tool('kafka-configs.sh','--entity-type','topics','--entity-name','lab31','--describe'),/retention\.ms=3600000/);
    }finally{docker(['exec','kafka1','/opt/kafka/bin/kafka-consumer-groups.sh','--bootstrap-server','kafka1:9092','--delete','--group','cli-readers'],{allowFailure:true});docker(['exec','kafka1','/opt/kafka/bin/kafka-topics.sh','--bootstrap-server','kafka1:9092','--delete','--if-exists','--topic','lab31'],{allowFailure:true});}
    await eventually(()=>tool('kafka-topics.sh','--list'),s=>!/lab31/.test(s));}
  lab('prepare',14);{const errs=lab('send-errors',14);for(const p of [/MISSING-TOPIC TimeoutException retriable=true after_ms=[45]\d{3}\b/,/CLIENT-LIMIT RecordTooLargeException retriable=false[\s\S]*max\.request\.size/,/BROKER-LIMIT RecordTooLargeException retriable=false[\s\S]*max message size the server will accept/,/NORMAL ACK/])if(!p.test(errs))throw new Error('send-errors: missing '+p+' in:\n'+errs);}
  lab('poison-seed',14);expect(['poison',14],/READ offset=1 value=20[\s\S]*POISON lab14-numbers-0 offset=2 RecordDeserializationException[\s\S]*STUCK offset=2[\s\S]*SKIPPED offset=2[\s\S]*READ offset=3 value=40[\s\S]*DONE read=3 sum=70 skipped=1/);expect(['read-topic','lab14-dlq'],/value=not-a-number[\s\S]*RECORDS 1/);
  docker(['run','--rm','tests'],{match:/Tests run: 6, Failures: 0, Errors: 0, Skipped: 0[\s\S]*BUILD SUCCESS/,timeout:600000});docker(['run','--rm','tests','-Dtest=ProducerTest'],{match:/PASS MockProducer[\s\S]*Tests run: 2, Failures: 0/});
  lab('prepare',32);lab('seed',32);expect(['read',32],/RECORDS 3/);
  lab('seed',34);lab('eos',34,'abort');expect(['read-topic','lab34-output','read_committed'],/RECORDS 0/);lab('eos',34);expect(['eos',34],/NO REMAINING INPUT/);expect(['verify',34],/PASS: six unique/);
}
else if(suite==='failures'){
  lab('prepare',12);lab('seed',12);lab('prepare',13);lab('seed',13);
  try{docker(['stop','kafka3']);await eventually(()=>lab('describe',13),s=>{const isr=s.match(/isr=(.*?), elr=/)?.[1]||'';return isr.includes('id: 1')&&isr.includes('id: 2')&&!isr.includes('id: 3');});failure(['seed',13],/NotEnoughReplicas|Timeout/);expect(['read',12],/RECORDS 3/);}finally{docker(['up','-d','--wait'],{timeout:180000});}
  await eventually(()=>lab('seed',13),s=>s.includes('ACK'));
  try{docker(['stop','kafka1']);expect(['verify',34],/PASS: six unique/);}finally{docker(['up','-d','--wait'],{timeout:180000});}
  lab('prepare',15);lab('seed',15);await pause(2200);lab('seed',15);await eventually(()=>lab('offsets',15),s=>/beginning=[1-9]/.test(s),50000);
  const names=['kafka-course-qa-member-a','kafka-course-qa-member-b'];
  try{docker(['run','-d','--name',names[0],'lab','watch','8','qa-members']);await eventually(()=>lab('describe-group','qa-members'),s=>s.includes('lab8-0'));docker(['run','-d','--name',names[1],'lab','watch','8','qa-members']);await eventually(()=>lab('describe-group','qa-members'),s=>(s.match(/consumer-qa-members/g)||[]).length>=2);}
  finally{for(const name of names){spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm',name],{encoding:'utf8',timeout:10000});}}
}
else if(suite==='integrations'){
  lab('prepare',21);docker(['--profile','connect','up','-d','connect']);try{await eventually(()=>docker(['run','--rm','lab','connect-status'],{allowFailure:true}),s=>s.includes('RUNNING'));docker(['exec','connect','sh','/course/connect/append.sh']);await eventually(()=>lab('read',21),s=>s.includes('OrderPlaced from the file'));}finally{docker(['--profile','connect','stop','connect']);}
  lab('prepare',23);docker(['--profile','database','up','-d','--wait','postgres'],{timeout:180000});try{lab('outbox','create');failure(['outbox','crash'],/INTENTIONAL CRASH/);lab('outbox','relay');expect(['read',23],/RECORDS 2/);}finally{docker(['--profile','database','stop','postgres']);}
  for(const n of [24,26]){
    lab('prepare',n);const name='kafka-course-qa-stream-'+n;
    try{docker(['run','-d','--name',name,'lab',n===24?'streams':'windows',String(n)]);await pause(5000);const sent=lab(n===24?'seed':'window-seed',n);if(n===26&&!/t=4 s goes to the window \[0 s, 10 s\)/.test(sent))throw new Error('window-seed does not say the windows:\n'+sent);await eventually(()=>lab('read-topic',n===24?'lab24-counts':'lab26-windows','read_committed'),s=>s.includes('value=2'));
      if(n===24){spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm',name],{encoding:'utf8',timeout:10000});docker(['run','-d','--name',name,'lab','streams','24']);await pause(5000);lab('seed',24);await eventually(()=>lab('read-topic','lab24-counts','read_committed'),s=>s.includes('value=4'));}
      if(n===26){spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm',name],{encoding:'utf8',timeout:10000});docker(['run','-d','--name',name,'lab','windows','26','25']);await eventually(()=>lab('read-topic','lab26-other-grace','read_committed'),s=>/RECORDS 5/.test(s)&&/value=3/.test(s));const five=lab('read-topic','lab26-windows','read_committed');if(!/RECORDS 4/.test(five)||/value=3/.test(five))throw new Error('Windows with 5 seconds of grace: '+five);}
    }finally{spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm',name],{encoding:'utf8',timeout:10000});}
  }
  {const logs=n=>{const r=spawnSync('docker',['logs',n],{encoding:'utf8',timeout:20000});return (r.stdout||'')+(r.stderr||'');};const drop=n=>{spawnSync('docker',['stop',n],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm','-f',n],{encoding:'utf8',timeout:20000});};
    {const name='kafka-course-qa-paid';try{docker(['run','-d','--name',name,'lab','paid','24']);await pause(5000);lab('put',24,'order-3','PAID:150');lab('put',24,'order-4','PENDING:80');
    await eventually(()=>lab('read-topic','lab24-paid','read_committed'),s=>/RECORDS 1/.test(s)&&/key=order-3 value=150/.test(s));await eventually(()=>lab('describe-group','course-paid-24'),s=>s.includes('lab24-0'));
    const topics=docker(['exec','kafka1','/opt/kafka/bin/kafka-topics.sh','--bootstrap-server','kafka1:9092','--list']);if(/course-paid-24-/.test(topics))throw new Error('paid created an internal topic:\n'+topics);
    const shown=spawnSync('docker',['logs',name],{encoding:'utf8',timeout:20000});if(!/KSTREAM-FILTER-\d+ \(stores: \[\]\)[\s\S]*KSTREAM-MAPVALUES-\d+ \(stores: \[\]\)/.test((shown.stdout||'')+(shown.stderr||'')))throw new Error('paid: the description is not the one of the lesson');
  }finally{spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm',name],{encoding:'utf8',timeout:10000});}}
  lab('prepare',25);lab('join-seed',25);const joins='kafka-course-qa-joins';
    try{docker(['run','-d','--name',joins,'lab','joins','25']);await eventually(()=>lab('read-topic','lab25-totals','read_committed'),s=>/RECORDS 4/.test(s)&&/key=c1 value=300/.test(s)&&/key=c3 value=70/.test(s),90000);
      const joined=lab('read-topic','lab25-enriched','read_committed');if(!/RECORDS 3/.test(joined)||!/Ana ordered 100/.test(joined)||!/Ana ordered 200/.test(joined)||!/Beto ordered 50/.test(joined))throw new Error('Joined orders: '+joined);
      await eventually(()=>logs(joins),s=>s.includes('QUERY spend-by-customer {c1=300, c2=50, c3=70}'));
      lab('join-seed',25,'more');await eventually(()=>lab('read-topic','lab25-enriched','read_committed'),s=>/RECORDS 4/.test(s)&&/key=o5 value=Caro ordered 30/.test(s));await eventually(()=>logs(joins),s=>s.includes('QUERY spend-by-customer {c1=300, c2=50, c3=100}'));
    }finally{drop(joins);}
    lab('prepare',27);lab('task-seed',27);const a='kafka-course-qa-tasks-a',b='kafka-course-qa-tasks-b';const threads=s=>(s.match(/^THREAD .*$/gm)||[]);
    try{docker(['run','-d','--name',a,'lab','tasks','27','2']);await eventually(()=>logs(a),s=>{const t=threads(s).slice(-2);return t.length===2&&['0_0','0_1','0_2'].every(x=>t.some(l=>l.split(' standby=')[0].includes(x)));},90000);
      await eventually(()=>lab('read-topic','lab27-sums','read_committed'),s=>/RECORDS 6/.test(s)&&/key=sensor-0 value=50/.test(s)&&/key=sensor-2 value=90/.test(s));
      docker(['run','-d','--name',b,'lab','tasks','27','1']);await eventually(()=>logs(b),s=>/^THREAD StreamThread-1 active=\[0_\d\] standby=\[0_\d, 0_\d\]$/m.test(threads(s).slice(-1)[0]||''),120000);
      lab('put',27,'sensor-0','not-a-number');await eventually(()=>lab('dlq',27),s=>/RECORDS 1/.test(s)&&/DLQ key=sensor-0 value=not-a-number .*SerializationException .*__streams\.errors\.topic=lab27/.test(s));
      lab('task-seed',27);await eventually(()=>lab('read-topic','lab27-sums','read_committed'),s=>/key=sensor-0 value=100/.test(s)&&/key=sensor-2 value=180/.test(s));
    }finally{drop(a);drop(b);}}
  {const rest=(...a)=>docker(['run','--rm','http','-s',...a]);const url='http://workers:8083/connectors/';const put=(file,name)=>rest('-X','PUT','-H','Content-Type:application/json','--data','@/connect/'+file,url+name+'/config');const json=t=>{const a=t.indexOf('{');for(let b=t.lastIndexOf('}');a>=0&&b>a;b=t.lastIndexOf('}',b-1)){try{return JSON.parse(t.slice(a,b+1));}catch(err){}}return {};};const state=name=>json(rest(url+name+'/status'));const task=s=>s.tasks&&s.tasks[0]?s.tasks[0].state:'';
    lab('prepare',22);docker(['--profile','connect','up','-d','workers']);
    try{await eventually(()=>docker(['run','--rm','http','-s','http://workers:8083/connector-plugins'],{allowFailure:true}),s=>s.includes('FileStreamSourceConnector')&&s.includes('MirrorSourceConnector'),120000);
      put('file-source.json','orders-file');await eventually(()=>state('orders-file'),s=>s.connector&&s.connector.state==='RUNNING'&&task(s)==='RUNNING');
      docker(['exec','workers','sh','/course/connect/append-orders.sh']);await eventually(()=>lab('read',22),s=>/value=\{"line":"order placed at [^"]+","origin":"orders\.txt"\}/.test(s));
      rest('-X','PUT',url+'orders-file/pause');await eventually(()=>state('orders-file'),s=>s.connector&&s.connector.state==='PAUSED'&&task(s)==='PAUSED');rest('-X','PUT',url+'orders-file/resume');await eventually(()=>state('orders-file'),s=>task(s)==='RUNNING');
      put('file-sink.json','orders-sink');await eventually(()=>state('orders-sink'),s=>task(s)==='RUNNING');lab('put',22,'order-1','not-json');
      await eventually(()=>state('orders-sink'),s=>s.connector&&s.connector.state==='RUNNING'&&task(s)==='FAILED'&&/Tolerance exceeded in error handler/.test(s.tasks[0].trace||''));
      put('file-sink-tolerant.json','orders-sink');await eventually(()=>state('orders-sink'),s=>task(s)==='RUNNING');
      await eventually(()=>lab('dlq',22),s=>/RECORDS 1/.test(s)&&/DLQ key=order-1 value=not-json .*__connect\.errors\.topic=lab22 .*__connect\.errors\.stage=VALUE_CONVERTER .*DataException/.test(s));
    }finally{docker(['--profile','connect','stop','workers']);}}
  {const tool=(...a)=>docker(['exec','kafka1','/opt/kafka/bin/kafka-consumer-groups.sh','--bootstrap-server','kafka1:9092',...a],{allowFailure:true});const members=()=>tool('--describe','--group','workers','--members').split(/\r?\n/).filter(x=>/^workers\s/.test(x)).map(x=>x.trim().split(/\s+/));const ids=()=>spawnSync('docker',['compose','--profile','deploy','ps','-q','worker'],{cwd,encoding:'utf8',timeout:20000}).stdout.split(/\r?\n/).filter(Boolean);const logs=id=>{const r=spawnSync('docker',['logs',id],{encoding:'utf8',timeout:20000});return (r.stdout||'')+(r.stderr||'');};
    lab('prepare',33);
    try{docker(['--profile','deploy','up','-d','--scale','worker=2','worker']);await eventually(()=>members(),m=>m.length===2&&m.reduce((a,r)=>a+Number(r[5]),0)===3,90000);
      docker(['--profile','deploy','up','-d','--scale','worker=4','worker']);await eventually(()=>members(),m=>m.length===4&&m.map(r=>r[5]).sort().join('')==='0111'&&m.every(r=>/^worker-/.test(r[2])&&r[2]===r[4]),90000);
      const all=ids();if(all.length!==4)throw new Error('Expected four worker containers');const moves=id=>(logs(id).match(/^(ASSIGNED|REVOKED) .*$/gm)||[]).join('|');
      // The lines of the scale-up can still be arriving: the comparison starts when two readings, four seconds apart, agree.
      for(let last='',i=0;i<15;i++){const now=all.map(moves).join('#');if(now===last)break;last=now;await pause(4000);}
      // Which one is busy is read only now: while the group settles, a partition can still move to the last one in.
      const settled=members(),busy=all.find(id=>settled.some(r=>r[5]==='1'&&r[2]==='worker-'+id.slice(0,12)));if(!busy)throw new Error('No busy worker in '+JSON.stringify(settled));const others=all.filter(id=>id!==busy);
      const before=others.map(moves);
      spawnSync('docker',['restart',busy],{encoding:'utf8',timeout:60000});await eventually(()=>logs(busy),s=>/STOPPED by wakeup\(\)[\s\S]*ASSIGNED \[lab33-\d\]/.test(s),60000);
      const after=others.map(moves);if(JSON.stringify(after)!==JSON.stringify(before))throw new Error('Restarting a static member moved partitions on the other instances: '+JSON.stringify({before,after}));
      const again=members();if(again.length!==4||again.map(r=>r[5]).sort().join('')!=='0111')throw new Error('Members after the restart: '+JSON.stringify(again));
    }finally{docker(['--profile','deploy','rm','-sf','worker']);}}
  docker(['--profile','security','up','-d','--wait','secure'],{timeout:180000});try{lab('acl','setup');expect(['acl','write','cashier'],/ACK/);expect(['acl','read','kitchen'],/order-42[\s\S]*RECORDS [1-9]/);failure(['acl','write','kitchen'],/TopicAuthorizationException/);failure(['acl','read','cashier'],/GroupAuthorizationException/);}finally{docker(['--profile','security','stop','secure']);}
}else if(suite==='evidence'){
  // Every "See the evidence" of the lessons: the steps before it, then its command as the page gives it, through a shell.
  const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'assets/curriculum.js'),'utf8'),ctx);const lessons=ctx.window.KAFKA_COURSE.lessons,done=new Set();
  const proof=(slug,step,test)=>{const x=lessons.find(l=>l.slug===slug).lab[step-1].evidence;const r=spawnSync(x.command,{cwd,shell:true,encoding:'utf8',timeout:60000,maxBuffer:32*1024*1024});const out=(r.stdout||'')+(r.stderr||'');log.push({args:[x.command],status:r.status,output:out});done.add(slug+step);if(r.status!==0||!test(out))throw new Error('Evidence of '+slug+', step '+step+' does not show what it says:\n'+out.slice(-3000));console.log('EVIDENCE '+slug+' '+step);};
  const has=(...p)=>o=>p.every(x=>x.test(o)),times=(re,n)=>o=>(o.match(re)||[]).length===n,both=(...f)=>o=>f.every(g=>g(o)),count=o=>Number(/ count: (\d+)/.exec(o)?.[1]||0);
  lab('prepare',2);lab('seed',2);proof('event-log',2,times(/^\| offset/gm,3));
  lab('prepare',3);lab('seed',3);lab('seed',3);proof('record',4,has(/offset: 0 .*"eventId":"E1"/,/offset: 3 .*"eventId":"E1"/));
  lab('prepare',4);lab('seed',4);proof('partitions',3,has(/lab4-0/,/lab4-1/,/lab4-2/));
  lab('prepare',5);lab('seed',5);lab('expand',5,4);lab('seed',5);proof('keys-order',4,o=>{const [,one,two]=o.split(/^Dumping /m);return /lab5-1/.test(one)&&(one.match(/key: order-1/g)||[]).length===2&&/lab5-2/.test(two)&&(two.match(/key: order-1/g)||[]).length===2;});
  {let few=0;lab('prepare',6);lab('benchmark',6,0,1024);proof('producer',2,o=>(few=count(o))>0&&/compresscodec: lz4/.test(o));lab('benchmark',6,20,65536);proof('producer',3,o=>count(o)>few);}
  lab('prepare',9);lab('seed',9);lab('consume',9,'bookmarks');proof('offsets',3,has(/"group":"bookmarks","topic":"lab9","partition":0.*"offset":3/));
  lab('prepare',12);lab('seed',12);proof('replication',2,times(/^\| offset/gm,3));
  lab('prepare',13);lab('seed',13);try{docker(['stop','kafka3']);await eventually(()=>lab('describe',13),x=>{const isr=x.match(/isr=(.*?), elr=/)?.[1]||'';return isr&&!isr.includes('id: 3');});failure(['seed',13],/NotEnoughReplicas|NOT_ENOUGH_REPLICAS|Timeout/);proof('durability',4,times(/^\| offset/gm,3));}finally{docker(['up','-d','--wait'],{timeout:180000});}
  lab('prepare',14);lab('poison-seed',14);lab('poison',14);proof('errors-retries',4,has(/offset: 2 .*payload: not-a-number/));
  lab('prepare',15);lab('seed',15);await pause(2500);lab('seed',15);proof('retention',3,has(/^0{20}\.log/m,/^0{19}3\.log/m));await pause(32000);proof('retention',4,o=>!/^0{20}\.log/m.test(o));
  lab('prepare',16);lab('compact-seed',16);await pause(2500);lab('put',16,'A','40');await pause(60000);proof('compaction',4,both(o=>!/^\| offset: [01] /m.test(o),has(/offset: 2 .*key: A payload: 30/,/offset: 3 .*valueSize: -1 .*key: B/)));
  lab('prepare',17);lab('seed',17);failure(['delivery','crash'],/INTENTIONAL CRASH/);lab('delivery','resume');proof('delivery',4,has(/offset: 0 .*"eventId":"E1"/,/offset: 1 .*"eventId":"E1"/));
  lab('prepare',18);lab('duplicate',18);proof('idempotence',2,o=>{const ids=[...o.matchAll(/baseSequence: (\d+) .*?producerId: (\d+)/g)];return ids.length===2&&ids[0][1]==='0'&&ids[1][1]==='1'&&ids[0][2]===ids[1][2];});
  lab('prepare',19);lab('transactions',19);proof('transactions',2,has(/offset: 1 .*endTxnMarker: COMMIT/,/offset: 3 .*endTxnMarker: ABORT/,/isControl: true/,/offset: 2 .*payload: ABORTED/));
  lab('seed',19);lab('eos',19);lab('eos',19);proof('transactions',4,has(/"group":"eos-19","topic":"lab19".*"offset":7[\s\S]*endTxnMarker: COMMIT/));
  lab('prepare',20);lab('put',20,'order-1','not-avro');proof('schemas',4,has(/payload: not-avro/));
  lab('prepare',23);docker(['--profile','database','up','-d','--wait','postgres'],{timeout:180000});try{lab('outbox','create');failure(['outbox','crash'],/INTENTIONAL CRASH/);lab('outbox','relay');proof('cdc-outbox',5,times(/"eventId":"outbox-E42"/g,2));}finally{docker(['--profile','database','stop','postgres']);}
  lab('prepare',24);{const name='kafka-course-qa-evidence';try{docker(['run','-d','--name',name,'lab','streams','24']);await pause(6000);lab('seed',24);await eventually(()=>lab('read-topic','lab24-counts','read_committed'),x=>/RECORDS 3/.test(x));proof('streams',3,has(/lab24-0/,/lab24-counts-0/,/course-count-24-order-counts-changelog-0/));}finally{spawnSync('docker',['stop',name],{encoding:'utf8',timeout:20000});spawnSync('docker',['rm','-f',name],{encoding:'utf8',timeout:10000});}}
  docker(['--profile','security','up','-d','--wait','secure'],{timeout:180000});try{lab('acl','setup');proof('security',3,has(/"principal":"User:cashier"/,/"principal":"User:kitchen"/));}finally{docker(['--profile','security','stop','secure']);}
  lab('prepare',34);lab('seed',34);lab('eos',34,'abort');proof('capstone',3,has(/payload: ready:/,/endTxnMarker: ABORT/));
  const all=lessons.flatMap(l=>l.lab.flatMap((x,i)=>x.evidence?[l.slug+(i+1)]:[])),missing=all.filter(x=>!done.has(x));if(missing.length)throw new Error('No test for the evidence of '+missing.join(', '));
  console.log('PASS: '+all.length+' evidences');
}else if(suite==='scripts'){
  // The text of the scripts of lesson 31 against the ones of the image, without license header or empty lines. It needs no cluster.
  const ctx={window:{}};for(const f of ['curriculum','scripts'])vm.runInNewContext(fs.readFileSync(path.join(root,'assets',f+'.js'),'utf8'),ctx);
  const image='apache/kafka:'+ctx.window.KAFKA_COURSE.kafka,clean=s=>s.split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith('#')).join('\n');
  for(const s of Object.values(ctx.window.KAFKA_SCRIPTS)){const r=spawnSync('docker',['run','--rm','--entrypoint','cat',image,'/opt/kafka/bin/'+s.name],{encoding:'utf8',timeout:60000});if(r.status!==0||clean(r.stdout)!==clean(s.text))throw new Error(s.name+' is not the one of '+image+':\n'+r.stdout+(r.stderr||''));console.log('PASS '+s.name);}
}else if(suite==='spring'){
  expect(['prepare',35],/READY lab35 partitions=3/);
  docker(['--profile','spring','up','-d','--wait','spring'],{timeout:180000});
  try{
    const received=async()=>{const r=await fetch('http://127.0.0.1:18080/received');if(!r.ok)throw new Error('HTTP '+r.status);return r.json();};
    async function waitReceived(count){for(let attempt=0;attempt<25;attempt++){const records=await received();if(records.length>=count)return records;await pause(400);}throw new Error('Listener did not receive expected records');}
    const initial=await received();
    const post=['run','--rm','http','--fail-with-body','-i','-X','POST','http://spring:8080/orders/order-42','-H','Content-Type:application/json','--data-binary','@/requests/order.json'];
    docker(post,{match:/HTTP\/1.1 202[\s\S]*"topic":"lab35"/});
    let records=await waitReceived(initial.length+1);let first=records.at(-1);
    if(first.key!=='order-42'||first.event.eventId!=='evt-spring-42'||first.event.quantity!==2)throw new Error('Key or typed payload mismatch');
    docker(post,{match:/HTTP\/1.1 202/});records=await waitReceived(initial.length+2);let second=records.at(-1);
    if(first.partition!==second.partition||first.offset===second.offset)throw new Error('Duplicate send partition/offset mismatch');
    docker(['run','--rm','http','--fail-with-body','http://spring:8080/received'],{match:/evt-spring-42/});
    await eventually(()=>docker(['exec','kafka1','/opt/kafka/bin/kafka-consumer-groups.sh','--bootstrap-server','kafka1:9092','--group','spring-kitchen','--describe']),s=>{const rows=s.split('\n').filter(x=>x.startsWith('spring-kitchen')).map(x=>x.trim().split(/\s+/));return rows.length===3&&rows.every(r=>r[5]==='0'||(r[3]==='-'&&r[4]==='0'));});
    docker(['restart','spring']);docker(['--profile','spring','up','-d','--wait','spring'],{timeout:180000});
    await pause(1500);if((await received()).length!==0)throw new Error('Committed records replayed on restart');
    docker(post,{match:/HTTP\/1.1 202/});await waitReceived(1);
    const invalid=await fetch('http://127.0.0.1:18080/orders/invalid',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"eventId":"bad","item":"espresso","quantity":0}'});
    if(invalid.status!==400)throw new Error('Invalid input was not rejected');
    docker(['logs','--tail','20','spring'],{match:/RECEIVED key=order-42/});
    console.log('PASS typed JSON, Kafka key, broker acknowledgment, duplicate sends, no outstanding group work, restart offsets, post-restart consumption and invalid input');
  }finally{docker(['--profile','spring','stop','spring']);}
}else if(suite==='visor'){
  // The live viewer: it serves its page, only reads, follows records and bookmarks, and shows a broker failure.
  // VISOR_URL points the suite at a viewer on another port, for a test project beside a lab in use.
  const VISOR=process.env.VISOR_URL||'http://127.0.0.1:18090';
  const state=async()=>{const r=await fetch(VISOR+'/api/state');if(!r.ok)throw new Error('HTTP '+r.status);return r.json();};
  async function until(predicate,ms=60000){const end=Date.now()+ms;let s;do{try{s=await state();if(predicate(s))return s;}catch(err){s=String(err);}await pause(1000);}while(Date.now()<end);throw new Error('Viewer condition not reached: '+JSON.stringify(s).slice(0,600));}
  const topic=(s,name)=>s.topics.find(x=>x.name===name);
  docker(['up','-d','visor'],{timeout:600000});
  try{
    await until(s=>s.ok&&s.brokers.filter(b=>b.up).length===3&&s.controller>0);
    const page=await (await fetch(VISOR+'/')).text();if(!page.includes('visor.js'))throw new Error('Viewer page missing');
    if((await fetch(VISOR+'/api/state',{method:'POST'})).status!==405)throw new Error('Viewer accepted a POST');
    lab('prepare',8);lab('seed',8);
    await until(s=>{const t=topic(s,'lab8');return t&&t.partitions.length===3&&t.partitions.every(p=>p.end===2&&p.records.length===2&&p.records[0].h.length===2);});
    await until(s=>topic(s,'lab8').partitions.every(p=>p.replicas.every(b=>p.copies[b]&&p.copies[b][0]>0&&p.copies[b][1]===0)));
    lab('prepare',6);expect(['benchmark',6,0,1024],/ACKNOWLEDGED 2000/);
    await until(s=>{const p=topic(s,'lab6').partitions[0];return s.window===50&&p.end===2000&&p.records.length===50&&p.records[0].o===1950&&p.records[49].o===1999;});
    expect(['consume',8,'kitchen'],/PROCESSED 6/);
    await until(s=>{const g=s.groups.find(x=>x.id==='kitchen');return g&&g.offsets.length===3&&g.offsets.every(o=>o[2]===2)&&s.events.some(e=>e.code==='commit'&&e.group==='kitchen');});
    const groups=docker(['exec','kafka1','/opt/kafka/bin/kafka-consumer-groups.sh','--bootstrap-server','kafka1:9092','--list']);if(/visor/i.test(groups))throw new Error('The viewer created a consumer group');
    const topics=docker(['exec','kafka1','/opt/kafka/bin/kafka-topics.sh','--bootstrap-server','kafka1:9092','--list']);if(/visor/i.test(topics))throw new Error('The viewer created a topic');
    lab('prepare',12);lab('seed',12);
    // While the broker is down the rest of the cluster answers, and the viewer has to say so.
    const false_=[];let watching=true;const watch=(async()=>{while(watching){try{const s=await state();if(!s.ok)false_.push(s.error);}catch{}await pause(300);}})();
    try{docker(['stop','kafka1']);
      await until(s=>!s.brokers.find(b=>b.id===1).up&&s.events.some(e=>e.code==='brokerDown'&&e.broker===1));
      await until(s=>{const p=topic(s,'lab12').partitions[0];return p.leader>1&&!p.isr.includes(1)&&!p.copies[1]&&p.copies[p.leader]&&p.copies[p.leader][0]>0;});
      expect(['read',12],/RECORDS 3/);await pause(12000);
      if(false_.length)throw new Error('With two brokers up, the viewer said that the cluster does not answer: '+false_.join(','));
    }finally{watching=false;await watch;docker(['up','-d','--wait'],{timeout:180000});}
    await until(s=>s.brokers.every(b=>b.up)&&topic(s,'lab12').partitions[0].isr.length===3,120000);
    // The separate broker of the security lesson: apart, only while it runs, with its permissions.
    if((await state()).secure!==null)throw new Error('The viewer shows a secure broker that is not running');
    docker(['--profile','security','up','-d','--wait','secure'],{timeout:180000});
    try{
      lab('acl','setup');
      const kept=(await until(s=>s.ok&&s.brokers.length===3&&s.secure&&s.secure.topics.length===1&&s.secure.topics[0][0]==='lab28-secured'&&JSON.stringify(s.secure.acls)===JSON.stringify([['User:cashier','WRITE','TOPIC','lab28-secured','ALLOW'],['User:kitchen','READ','TOPIC','lab28-secured','ALLOW'],['User:kitchen','READ','GROUP','lab28-kitchen','ALLOW']]))).secure.topics[0][1];
      expect(['acl','write','cashier'],/ACK/);failure(['acl','write','kitchen'],/TopicAuthorizationException/);
      await until(s=>s.secure&&s.secure.topics[0][1]===kept+1);
    }finally{docker(['--profile','security','stop','secure']);}
    await until(s=>s.ok&&s.secure===null);
    console.log('PASS viewer page, read-only HTTP, brokers and controller, records with headers, the size and lag of each copy, the last fifty records, group bookmarks, no groups or topics of its own, broker failure without a false alarm, leader change and recovery, and the permissions of the secure broker');
  }finally{docker(['stop','visor']);}
}else if(suite==='kafbat'){
  // The console lesson (30): Kafbat UI in read-only mode reports the same lag as the Kafka tool,
  // refuses writes, and browsing messages creates no group and moves no bookmark.
  // KAFBAT_URL points the suite at a console on another port, for a test project beside a lab in use.
  const api=(process.env.KAFBAT_URL||'http://127.0.0.1:18081')+'/api/clusters';
  const json=async(u)=>{const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status+' '+u);return r.json();};
  async function until(fn,predicate,ms=120000){const end=Date.now()+ms;let v;do{try{v=await fn();if(predicate(v))return v;}catch(err){v=String(err);}await pause(2000);}while(Date.now()<end);throw new Error('Console condition not reached: '+JSON.stringify(v).slice(0,600));}
  const tool=(...a)=>docker(['exec','kafka1','/opt/kafka/bin/'+a[0],'--bootstrap-server','kafka1:9092',...a.slice(1)]);
  const groups=()=>tool('kafka-consumer-groups.sh','--list').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).sort().join(',');
  lab('prepare',30);lab('seed',30);expect(['reset',30,'kitchen'],/RESET kitchen/);
  docker(['up','-d','kafbat'],{timeout:600000});
  try{
    await until(()=>json(api),c=>c.length===1&&c[0].name==='course'&&c[0].status==='ONLINE'&&c[0].readOnly===true&&c[0].brokerCount===3);
    const before=groups();
    const g=await until(()=>json(api+'/course/consumer-groups/kitchen'),x=>x.consumerLag===6);
    if(g.partitions.length!==3||!g.partitions.every(p=>p.topic==='lab30'&&p.currentOffset===0&&p.endOffset===2&&p.consumerLag===2))throw new Error('Console lag per partition: '+JSON.stringify(g.partitions));
    const rows=tool('kafka-consumer-groups.sh','--describe','--group','kitchen').split(/\r?\n/).filter(x=>/^kitchen\s+lab30\s/.test(x)).map(x=>x.trim().split(/\s+/));
    if(rows.length!==3||!rows.every(r=>r[3]==='0'&&r[4]==='2'&&r[5]==='2'))throw new Error('Tool lag per partition: '+JSON.stringify(rows));
    for(const [method,url,body] of [['POST','/course/topics',{name:'lab30-console',partitions:1,replicationFactor:3}],['POST','/course/consumer-groups/kitchen/offsets',{resetType:'EARLIEST',topic:'lab30'}],['DELETE','/course/topics/lab30']]){
      const r=await fetch(api+url,{method,headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined});
      if(r.status!==405)throw new Error(method+' '+url+' was not refused: HTTP '+r.status);
    }
    if(/lab30-console/.test(tool('kafka-topics.sh','--list')))throw new Error('The console created a topic');
    const stream=await (await fetch(api+'/course/topics/lab30/messages/v2?mode=EARLIEST&limit=10')).text();
    if((stream.match(/"type":"MESSAGE"/g)||[]).length!==6)throw new Error('The console did not show six records');
    if(groups()!==before)throw new Error('Browsing changed the consumer groups: '+before+' -> '+groups());
    if((await json(api+'/course/consumer-groups/kitchen')).consumerLag!==6)throw new Error('Browsing moved the group kitchen');
    console.log('PASS read-only console: three brokers, lag 2+2+2 in console and tool, writes refused with 405, six records browsed, no new group, bookmark unchanged');
  }finally{docker(['stop','kafbat']);}
}else if(suite==='case'){
  // The case of lesson 34: tickets verify against the kitchen of the kit and four fixes, three wrong
  // and one right. KITCHEN_DIR mounts each one; the file of the kit is never touched.
  const kitchen=dir=>{if(dir)process.env.KITCHEN_DIR=dir;else delete process.env.KITCHEN_DIR;docker(['--profile','case','up','-d','--force-recreate','kitchen'],{timeout:180000});};
  const kitFile=path.join(cwd,'case','KitchenApi.java'),before=fs.readFileSync(kitFile,'utf8');
  const fixes=writeFixes(kitFile,path.join(root,'.qa','case'));
  lab('prepare',34);docker(['--profile','case','rm','-sf','kitchen']);failure(['tickets','list'],/The kitchen does not answer[\s\S]*docker compose --profile case up -d kitchen/);
  try{
    kitchen();failure(['tickets','verify'],/lab34-output has 0 committed events[\s\S]*steps 1 to 4/);
    lab('seed',34);lab('eos',34,'abort');expect(['read-topic','lab34-output','read_committed'],/RECORDS 0/);lab('eos',34);expect(['eos',34],/NO REMAINING INPUT/);expect(['verify',34],/PASS: six unique/);
    // Step 7, as the lesson gives it.
    failure(['tickets','crash'],/ticket=1 event=E1 order=order-0[\s\S]*INTENTIONAL CRASH/);expect(['tickets','resume'],/ticket=2 event=E1[\s\S]*ticket=7 event=E6[\s\S]*COMMITTED/);expect(['tickets','list'],/7 tickets for 6 events\. Events with more than one ticket: E1 \(1 and 2\)\./);
    failure(['tickets','verify'],/^FAIL: E1 has 2 tickets \(1 and 2\)\. The kitchen printed again/m);
    kitchen(fixes.byOrder);failure(['tickets','verify'],/^FAIL: order-0 has 1 ticket for 2 events \(E1, E4\): E4 was lost\./m);
    // Eight, unless the machine starts one of the requests after the first ticket is out.
    kitchen(fixes.twoMoments);failure(['tickets','verify'],/^FAIL: 8 simultaneous requests for one event got [2-8] tickets\./m);
    kitchen(fixes.refuses);failure(['tickets','verify'],/^FAIL: the retry of E1 got HTTP 409, not its ticket\./m);
    // The right one passes twice in a row: verify empties the kitchen first.
    kitchen(fixes.good);for(let i=0;i<2;i++)expect(['tickets','verify'],/^PASS: six tickets for six events, the retry of E1 got ticket 1 again, 8 simultaneous requests got one ticket, zero lag\./m);
    if(fs.readFileSync(kitFile,'utf8')!==before)throw new Error('labs/case/KitchenApi.java changed during the suite');
    console.log('PASS the kitchen of the kit and three wrong fixes fail, each with its message, and the right one passes. Left up: the cluster, with the topics of lesson 34; the kitchen is removed');
  }finally{delete process.env.KITCHEN_DIR;docker(['--profile','case','rm','-sf','kitchen']);}
}else throw new Error('Suite must be core, failures, integrations, spring, visor, kafbat or case');
console.log(`SUITE ${suite} PASSED (${log.length} operations). Evidence: .qa/labs-${suite}.json`);
