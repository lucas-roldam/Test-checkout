import { faker, fakerPT_BR } from '@faker-js/faker';
import { createLogger } from '../helpers/logger';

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

const logger = createLogger('ClientFactory');

type FetchImplementation = (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => ReturnType<typeof fetch>;

interface AddressApiResponse {
  cep: string;
  endereco: string;
  cidade: string;
  bairro: string;
  uf: string;
}

const CEP_SERVICE_URL = 'https://www.invertexto.com/ajax/gerar-cep.php';

async function fetchAddress(fetchImpl: FetchImplementation): Promise<AddressApiResponse> {
  const response = await fetchImpl(CEP_SERVICE_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json, text/javascript, */*; q=0.01',
      'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
      origin: 'https://www.invertexto.com',
      referer: 'https://www.invertexto.com/gerador-de-cep',
      'x-requested-with': 'XMLHttpRequest',
    },
    body: 'estado=&pontuacao=true',
  });

  if (!response.ok) {
    throw new Error(`Falha ao buscar endereço. Status ${response.status}`);
  }

  return response.json();
}

function buildFallbackAddress(): Address {
  return {
    cep: fakerPT_BR.location.zipCode('########'),
    logradouro: fakerPT_BR.location.street(),
    numero: fakerPT_BR.string.numeric({ length: { min: 1, max: 4 } }),
    cidade: fakerPT_BR.location.city(),
    bairro: fakerPT_BR.location.secondaryAddress(),
    complemento: fakerPT_BR.location.direction(),
    estado: fakerPT_BR.location.state({ abbreviated: true }),
  };
}

export async function createClientData(fetchImpl: FetchImplementation = fetch): Promise<ClientData> {
  let endereco: AddressApiResponse | Address;

  try {
    logger.info('Solicitando endereço ao serviço externo.');
    endereco = await fetchAddress(fetchImpl);
  } catch (error) {
    logger.error('Falha ao obter endereço dinâmico. Utilizando dados fictícios.', error);
    endereco = buildFallbackAddress();
  }

  const normalizedAddress: Address = 'cep' in endereco
    ? {
        cep: endereco.cep,
        logradouro: endereco.endereco,
        numero: fakerPT_BR.string.numeric({ length: { min: 1, max: 4 } }),
        cidade: endereco.cidade,
        bairro: endereco.bairro,
        complemento: fakerPT_BR.location.secondaryAddress(),
        estado: endereco.uf,
      }
    : endereco;

  return {
    name: fakerPT_BR.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number({ style: 'national' }),
    document: generateCPF(),
    endereco: normalizedAddress,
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