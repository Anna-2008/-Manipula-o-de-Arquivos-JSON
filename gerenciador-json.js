const fs = require('fs');
const path = require('path');

// Caminho do arquivo JSON
const arquivoUsuarios = path.join(__dirname, 'usuarios.json');

// Função para criar arquivo inicial se não existir
function criarArquivoInicial() {
  const usuariosIniciais = [
    { id: 1, nome: 'Ana', email: 'ana@email.com', idade: 25 },
    { id: 2, nome: 'Bruno', email: 'bruno@email.com', idade: 30 },
    { id: 3, nome: 'Clara', email: 'clara@email.com', idade: 28 }
  ];

  if (!fs.existsSync(arquivoUsuarios)) {
    fs.writeFileSync(arquivoUsuarios, JSON.stringify(usuariosIniciais, null, 2));
    console.log('✅ Arquivo usuarios.json criado!');
  }
}

// Função para ler usuários
function lerUsuarios() {
  try {
    const dados = fs.readFileSync(arquivoUsuarios, 'utf8');
    return JSON.parse(dados);
  } catch (error) {
    console.error('❌ Erro ao ler usuários:', error.message);
    return [];
  }
}

// Função para adicionar usuário
function adicionarUsuario(nome, email, idade) {
  const usuarios = lerUsuarios();

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email,
    idade
  };

  usuarios.push(novoUsuario);
  fs.writeFileSync(arquivoUsuarios, JSON.stringify(usuarios, null, 2));
  console.log(`👤 Usuário ${nome} adicionado!`);
}

// Função para listar usuários
function listarUsuarios() {
  const usuarios = lerUsuarios();
  console.log('\n=== 📋 LISTA DE USUÁRIOS ===');
  usuarios.forEach((u) => {
    console.log(`ID: ${u.id} | Nome: ${u.nome} | Email: ${u.email} | Idade: ${u.idade}`);
  });
}

// Execução do script
criarArquivoInicial();
adicionarUsuario('Diego', 'diego@email.com', 22);
adicionarUsuario('Fernanda', 'fernanda@email.com', 27);
listarUsuarios();