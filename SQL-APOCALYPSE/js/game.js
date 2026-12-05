const Game = (() => {
  const KEY="estacao_aurora_save";
  const defaults=()=>({missionIndex:0,xp:0,health:82,security:76,morale:70,history:[],achievements:[],firstTry:{},hints:{},completed:[],efficiency:100,sound:true,dbData:null});
  let state=defaults(), campaignDB=null, sandboxDB=null, lastQuery="";
  const levels=[{xp:0,name:"Operador de Estoque"},{xp:250,name:"Gestor de Racionamento"},{xp:600,name:"Analista de Suprimentos"},{xp:1000,name:"Auditor de Segurança"},{xp:1500,name:"Administrador Supremo"}];
  function level(){let n=0;levels.forEach((l,i)=>{if(state.xp>=l.xp)n=i});return n}
  function save(){try{if(campaignDB)state.dbData=Array.from(campaignDB.export());localStorage.setItem(KEY,JSON.stringify(state))}catch(e){console.warn("Não foi possível salvar:",e)}}
  function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s)state={...defaults(),...s}}catch(e){state=defaults()}}
  function initDB(){campaignDB=DB.create();sandboxDB=DB.create();if(state.dbData){try{campaignDB.close();campaignDB=new SQL.Database(new Uint8Array(state.dbData))}catch(e){campaignDB=DB.create();state.dbData=null}}}
  function getDB(sandbox=false){return sandbox?sandboxDB:campaignDB}
  function current(){return MISSIONS[state.missionIndex]||null}
  function safeQuery(query,sandbox=false){
    const q=query.trim();if(!q)throw new Error("Digite uma consulta SQL antes de executar.");
    if(!sandbox){
      if(!/^\s*select\b/i.test(q))throw new Error("PROTOCOLO DE SEGURANÇA: Na campanha, somente consultas SELECT estão liberadas. Alterações são simuladas pelas decisões das missões.");
      if(/;[\s\S]*\S/.test(q.replace(/;\s*$/,"")))throw new Error("EXECUÇÃO BLOQUEADA: Execute uma instrução por vez.");
      if(/\b(drop|alter|truncate|attach|detach|pragma|insert|update|delete|replace|vacuum)\b/i.test(q))throw new Error("ACESSO NEGADO: comando não permitido na campanha.");
    }
    return DB.run(getDB(sandbox),q);
  }
  function check(m,q,results){try{const exp=DB.run(campaignDB,REFS[m.id]);const a=results[0],b=exp[0];if(!a||!b||a.values.length!==b.values.length||a.columns.length!==b.columns.length)return false;if((TECH[m.id]||[]).some(r=>!r.test(q)))return false;const k=r=>JSON.stringify(r.values.map(v=>v.map(x=>x===null?null:String(x))));const ordered=/order\s+by/i.test(REFS[m.id]);if(ordered)return k(a)===k(b);const s=r=>r.values.map(v=>JSON.stringify(v.map(x=>String(x)))).sort().join("|");return s(a)===s(b)}catch(e){return false}}
  function addHistory(mission,query,success,rows){state.history.unshift({mission:mission?.title||"Modo treino",query,success,rows:rows||0,time:new Date().toLocaleString("pt-BR")});state.history=state.history.slice(0,100)}
  function complete(mission,query,usedHints,firstTry){
    if(state.completed.includes(mission.id))return {already:true};
    let xp=mission.xp+(firstTry?30:0)+(!/\bselect\s+\*/i.test(query)?20:0)-usedHints*15;xp=Math.max(25,xp);
    state.xp+=xp;state.health=clamp(state.health+mission.impact.health);state.security=clamp(state.security+mission.impact.security);state.morale=clamp(state.morale+mission.impact.morale);
    state.completed.push(mission.id);state.missionIndex=Math.min(state.missionIndex+1,MISSIONS.length);
    if(state.completed.length>=1)unlock("first");if(state.completed.length>=3&&state.history.filter(x=>x.success).length>=3)unlock("clean");if(state.completed.length===MISSIONS.length&&state.health>85&&state.security>85&&state.morale>85)unlock("guardian");
    save();return {xp,level:level(),rank:rank()};
  }
  function unlock(id){if(!state.achievements.includes(id))state.achievements.push(id)}
  function rank(){const avg=(state.health+state.security+state.morale)/3;if(avg>=90&&state.completed.length===MISSIONS.length)return "S — LENDA DA LOGÍSTICA";if(avg>=80)return "A — ESTRATEGISTA";if(avg>=60)return "B — SOBREVIVENTE";return "C — NO LIMITE"}
  function clamp(n){return Math.max(0,Math.min(100,n))}
  function reset(){state=defaults();initDB();save()}
  function exportSave(){save();const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="estacao-aurora-save.json";a.click();URL.revokeObjectURL(a.href)}
  function importSave(file){return file.text().then(t=>{const data=JSON.parse(t);if(!data||typeof data.xp!=="number")throw new Error("Arquivo de partida inválido.");state={...defaults(),...data};initDB();save()})}
  function getState(){return state}
  function setLast(q){lastQuery=q}
  function getLast(){return lastQuery}
  return {initDB,load,save,current,getState,getDB,safeQuery,addHistory,complete,level,levels,rank,reset,exportSave,importSave,setLast,getLast,unlock,check};
})();