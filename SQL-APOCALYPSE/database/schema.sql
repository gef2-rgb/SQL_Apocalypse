-- Esquema do banco de dados fictício da Estação Aurora
CREATE TABLE moradores(id INTEGER PRIMARY KEY,nome TEXT,idade INTEGER,setor TEXT,status TEXT,calorias_dia INTEGER);
CREATE TABLE alimentos(id INTEGER PRIMARY KEY,nome TEXT,categoria TEXT,quantidade INTEGER,validade TEXT,calorias_unidade INTEGER);
CREATE TABLE medicamentos(id INTEGER PRIMARY KEY,nome TEXT,quantidade INTEGER,validade TEXT,setor TEXT,status TEXT);
CREATE TABLE recursos(id INTEGER PRIMARY KEY,recurso TEXT,quantidade REAL,unidade TEXT,consumo_diario REAL);
CREATE TABLE funcionarios(id INTEGER PRIMARY KEY,nome TEXT,funcao TEXT,setor TEXT,ativo INTEGER);
CREATE TABLE movimentacoes(id INTEGER PRIMARY KEY,item TEXT,tipo TEXT,quantidade INTEGER,responsavel_id INTEGER,data TEXT,observacao TEXT);
CREATE TABLE expedicoes(id INTEGER PRIMARY KEY,destino TEXT,lider_id INTEGER,data TEXT,status TEXT);
CREATE TABLE equipamentos(id INTEGER PRIMARY KEY,nome TEXT,categoria TEXT,estado TEXT,setor TEXT);
CREATE TABLE logs_sistema(id INTEGER PRIMARY KEY,usuario TEXT,acao TEXT,tabela_afetada TEXT,registro_id INTEGER,data_hora TEXT);
