import { faker, fakerPT_BR } from '@faker-js/faker';

export interface Address {
  cep: string;
  logradouro: string;
  numero: string;
  cidade: string;
  bairro: string;
  complemento: string;
  estado: string;
}

export interface ClientData {
  name: string;
  email: string;
  phone: string;
  document: string;
  endereco: Address;
}

export async function createClientData(): Promise<ClientData> {
  const response = await fetch('https://www.invertexto.com/ajax/gerar-cep.php', {
    method: 'POST',
    headers: {
      'accept': 'application/json, text/javascript, */*; q=0.01',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      'origin': 'https://www.invertexto.com',
      'referer': 'https://www.invertexto.com/gerador-de-cep',
      'x-requested-with': 'XMLHttpRequest'
    },
    body: 'estado=&pontuacao=true'
  });

  const endereco = await response.json();

  return {
    name: fakerPT_BR.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number({ style: 'national' }),
    document: generateCPF(),
    endereco: {
      cep: endereco.cep,
      logradouro: endereco.endereco,
      numero: fakerPT_BR.string.numeric({ length: { min: 1, max: 4 } }),
      cidade: endereco.cidade,
      bairro: endereco.bairro,
      complemento: fakerPT_BR.location.secondaryAddress(),
      estado: endereco.uf,
    },
  };
}


function generateCPF(): string {
  const generateRandomDigit = () => Math.floor(Math.random() * 10);
  let cpf = Array.from({ length: 9 }, generateRandomDigit);
  cpf.push(calculateCPFDigit(cpf));
  cpf.push(calculateCPFDigit(cpf));
  return cpf.join('');
}

function calculateCPFDigit(numbers: number[]): number {
  let weight = numbers.length + 1;
  let sum = numbers.reduce((acc, num) => acc + num * weight--, 0);
  let digit = 11 - (sum % 11);
  return digit > 9 ? 0 : digit;
}