import { expect, test } from '@playwright/test';
import { createClientData } from '../../factories/clientFactory';

test.describe('clientFactory', () => {
  test('should build client data using fallback address when fetch fails', async () => {
    const failingFetch = async () => {
      throw new Error('Network error');
    };

    const client = await createClientData(failingFetch);

    expect(client.name).toBeTruthy();
    expect(client.endereco.cep).toMatch(/\d{8}/);
    expect(client.endereco.logradouro).toBeTruthy();
    expect(client.endereco.estado).toMatch(/[A-Z]{2}/);
  });

  test('should normalize API address data when fetch succeeds', async () => {
    const mockResponse = {
      cep: '12345-678',
      endereco: 'Rua de Teste',
      cidade: 'Curitiba',
      bairro: 'Centro',
      uf: 'PR',
    };

    const successfulFetch = async () =>
      new Response(JSON.stringify(mockResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });

    const client = await createClientData(successfulFetch);

    expect(client.endereco.cep).toBe(mockResponse.cep);
    expect(client.endereco.logradouro).toBe(mockResponse.endereco);
    expect(client.endereco.cidade).toBe(mockResponse.cidade);
    expect(client.endereco.bairro).toBe(mockResponse.bairro);
    expect(client.endereco.estado).toBe(mockResponse.uf);
  });
});
