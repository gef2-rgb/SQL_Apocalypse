/* Banco fictício da Estação Aurora. SQL.js executa SQLite real no navegador. */
const DB = (() => {
  const schema = {
    moradores: ["id","nome","idade","setor","status","calorias_dia"],
    alimentos: ["id","nome","categoria","quantidade","validade","calorias_unidade"],
    medicamentos: ["id","nome","quantidade","validade","setor","status"],
    recursos: ["id","recurso","quantidade","unidade","consumo_diario"],
    funcionarios: ["id","nome","funcao","setor","ativo"],
    movimentacoes: ["id","item","tipo","quantidade","responsavel_id","data","observacao"],
    expedicoes: ["id","destino","lider_id","data","status"],
    equipamentos: ["id","nome","categoria","estado","setor"],
    logs_sistema: ["id","usuario","acao","tabela_afetada","registro_id","data_hora"]
  };
  const seed = [
    `CREATE TABLE moradores(id INTEGER PRIMARY KEY,nome TEXT,idade INTEGER,setor TEXT,status TEXT,calorias_dia INTEGER);`,
    `CREATE TABLE alimentos(id INTEGER PRIMARY KEY,nome TEXT,categoria TEXT,quantidade INTEGER,validade TEXT,calorias_unidade INTEGER);`,
    `CREATE TABLE medicamentos(id INTEGER PRIMARY KEY,nome TEXT,quantidade INTEGER,validade TEXT,setor TEXT,status TEXT);`,
    `CREATE TABLE recursos(id INTEGER PRIMARY KEY,recurso TEXT,quantidade REAL,unidade TEXT,consumo_diario REAL);`,
    `CREATE TABLE funcionarios(id INTEGER PRIMARY KEY,nome TEXT,funcao TEXT,setor TEXT,ativo INTEGER);`,
    `CREATE TABLE movimentacoes(id INTEGER PRIMARY KEY,item TEXT,tipo TEXT,quantidade INTEGER,responsavel_id INTEGER,data TEXT,observacao TEXT);`,
    `CREATE TABLE expedicoes(id INTEGER PRIMARY KEY,destino TEXT,lider_id INTEGER,data TEXT,status TEXT);`,
    `CREATE TABLE equipamentos(id INTEGER PRIMARY KEY,nome TEXT,categoria TEXT,estado TEXT,setor TEXT);`,
    `CREATE TABLE logs_sistema(id INTEGER PRIMARY KEY,usuario TEXT,acao TEXT,tabela_afetada TEXT,registro_id INTEGER,data_hora TEXT);`
  ];
  const names = ["Ana Ribeiro","Bruno Costa","Carla Souza","Diego Martins","Elisa Ferreira","Fabio Lima","Gabriela Alves","Hugo Santos","Isabela Rocha","João Mendes","Lara Oliveira","Marcos Silva","Nina Carvalho","Otávio Pereira","Paula Gomes","Rafael Torres","Sofia Mendes","Augusto Nogueira","Helena Vasconcelos","Mateus Silva"];
  const seedMore = [
    ...Array.from({length:240},(_,i)=>{const F=["Ana","Bruno","Carla","Diego","Elisa","Fabio","Gabriela","Hugo","Isabela","João","Lara","Marcos","Nina","Otávio","Paula","Rafael","Sofia","Tiago","Vera","Yuri"],L=["Ribeiro","Costa","Souza","Martins","Ferreira","Lima","Alves","Santos","Rocha","Mendes","Oliveira","Pereira","Gomes","Torres","Carvalho"];const nome=i<20?names[i]:F[i%20]+" "+L[(i*7+3)%15];const setor=["Logística","Logística","Logística","Logística","Logística","Logística","Estufa","Estufa","Estufa","Estufa","Estufa","Enfermaria","Enfermaria","Enfermaria","Enfermaria","Segurança","Segurança","Segurança","Manutenção","Manutenção"][i%20];return `INSERT INTO moradores VALUES(${i+1},'${nome}',${19+(i*7)%48},'${setor}','Ativo',${1500+((i*7)%240)*5});`}),
    ...Array.from({length:40},(_,i)=>`INSERT INTO alimentos VALUES(${i+1},'${["Arroz","Feijão","Milho","Ervilha","Aveia","Farinha","Leite em pó","Enlatado"][i%8]} ${Math.floor(i/8)+1}','${["Grãos","Enlatados","Cereais","Laticínios"][i%4]}',${[5,8,12,18,24,31,42,60][i%8]},'2027-0${(i%9)+1}-15',${[350,330,365,280,410,300,500,220][i%8]});`),
    ...Array.from({length:16},(_,i)=>`INSERT INTO medicamentos VALUES(${i+1},'${["Amoxicilina","Dipirona","Soro fisiológico","Analgésico","Antisséptico","Insulina","Antibiótico","Gaze"][i%8]}',${[3,7,12,18,22,5,9,40][i%8]},'${2025+(i%3)}-0${(i%9)+1}-20','Enfermaria','${i===0?"Crítico":"Disponível"}');`),
    `INSERT INTO recursos VALUES(1,'Água',4200,'litros',280),(2,'Diesel',680,'litros',35),(3,'Energia',78,'%',6),(4,'Sementes',125,'pacotes',3),(5,'Combustível reserva',240,'litros',12);`,
    `INSERT INTO funcionarios VALUES(1,'Helena Vasconcelos','Médica-chefe','Enfermaria',1),(2,'Rafael Torres','Chefe da Segurança','Segurança',1),(3,'Sofia Mendes','Técnica de Manutenção','Manutenção',1),(4,'Augusto Nogueira','Vice-líder do Conselho','Conselho',1),(5,'Mateus Silva','Administrador de Dados','Logística',1);`,
    `INSERT INTO movimentacoes VALUES(1,'Antibiótico','SAÍDA',12,4,'2026-11-28','Transferência sem autorização'),(2,'Munição','SAÍDA',30,4,'2026-11-29','Registro incompleto'),(3,'Arroz','ENTRADA',80,5,'2026-11-30','Doação'),(4,'Dipirona','SAÍDA',6,1,'2026-12-01','Atendimento enfermaria'),(5,'Diesel','SAÍDA',25,3,'2026-12-02','Gerador principal');`,
    `INSERT INTO expedicoes VALUES(1,'Estação ferroviária',2,'2026-11-25','Concluída'),(2,'Mercado central',2,'2026-11-27','Concluída'),(3,'Hospital municipal',2,'2026-12-01','Pendente');`,
    `INSERT INTO equipamentos VALUES(1,'Rádio portátil','Comunicação','Operacional','Segurança'),(2,'Gerador B','Energia','Manutenção','Manutenção'),(3,'Filtro de água','Hidráulica','Operacional','Estufa'),(4,'Lanterna','Iluminação','Quebrado','Segurança'),(5,'Bateria solar','Energia','Crítico','Manutenção');`,
    `INSERT INTO logs_sistema VALUES(1,'augusto','DELETE','movimentacoes',6,'2026-11-28 02:14'),(2,'rafael','SELECT','movimentacoes',2,'2026-11-29 08:30'),(3,'augusto','DELETE','movimentacoes',7,'2026-11-30 03:11'),(4,'sofia','SELECT','movimentacoes',4,'2026-12-01 10:15'),(5,'mateus','SELECT','movimentacoes',3,'2026-12-02 06:00');`
  ];
  let SQL = null;
  async function init() {
    if (!window.initSqlJs) throw new Error("Biblioteca SQL.js não carregada. Conecte-se à internet na primeira abertura ou instale a biblioteca local conforme o README.");
    SQL = await window.initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}` });
    return true;
  }
  function create() {
    const db = new SQL.Database();
    [...seed,...seedMore].forEach(q=>db.run(q));
    return db;
  }
  function run(db, query) {
    const results = db.exec(query);
    return results.map(r=>({columns:r.columns, values:r.values}));
  }
  function getSchema(){return schema;}
  return {init,create,run,getSchema};
})();