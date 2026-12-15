export function novoUsuario() {
  const id = Date.now()

  return {
    nome: 'Elder QA',
    email: `elder.qa.${id}@teste.com`,
    senha: 'Senha@123',
    titulo: 'Mr',
    dia: '10',
    mes: '5',
    nomeMes: 'May',
    ano: '1995',
    primeiroNome: 'Elder',
    sobrenome: 'Tavares',
    empresa: 'UNIPE',
    endereco: 'Rua das Trincheiras, 100',
    endereco2: 'Apto 201',
    pais: 'Canada',
    estado: 'Ontario',
    cidade: 'Toronto',
    cep: 'M5V2T6',
    celular: '83999990000',
  }
}
