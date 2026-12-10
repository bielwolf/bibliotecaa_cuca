import { describe, expect, it } from 'vitest';
import { libraryPolicies, libraryUnits } from './help-data';

describe('Regras de atendimento fornecidas para a Biblioteca Cuca', () => {
  it('associa uma imagem local às cinco unidades do CUCA', () => {
    expect(libraryUnits.map(unit => unit.imageSrc)).toEqual([
      '/imagens/cuca-jose-walter.png',
      '/imagens/cuca-mondubim.png',
      '/imagens/cuca-jangurussu.png',
      '/imagens/cuca-pici.png',
      '/imagens/cuca-barra.png',
    ]);
  });
  it('mantém endereço e descrição específicos para as cinco unidades', () => {
    expect(Object.fromEntries(libraryUnits.map(({ id, address, description }) => [id, { address, description }]))).toEqual({
      'jose-walter': {
        address: 'Rua 69, s/n, no bairro Prefeito José Walter, em Fortaleza - CE (CEP: 60810-670).',
        description: 'O equipamento está situado próximo à Avenida Presidente Costa e Silva (Perimetral) e à pracinha central do conjunto. Conta com biblioteca comunitária e espaços voltados à cultura, leitura e juventude.',
      },
      mondubim: {
        address: 'Rua Santa Marlúcia, s/n, no bairro Mondubim, em Fortaleza - CE (CEP: 60764-190).',
        description: 'O equipamento está situado próximo à Lagoa do Mondubim. Conta com biblioteca comunitária, espaços de leitura e atividades formativas para a juventude.',
      },
      jangurussu: {
        address: 'Av. Governador Leonel Brizola, s/n, no bairro Jangurussu, em Fortaleza - CE (CEP: 60866-680).',
        description: 'O equipamento está situado próximo ao Conjunto São Cristóvão. Oferece biblioteca, acervo para leitura, oficinas culturais e práticas esportivas.',
      },
      pici: {
        address: 'Rua Coronel Matos Dourado, 1499, no bairro Pici, em Fortaleza - CE (CEP: 60511-370).',
        description: 'O equipamento está situado próximo ao Campus do Pici (UFC). Dispõe de biblioteca, áreas de estudo, cultura e formação juvenil.',
      },
      barra: {
        address: 'Av. Presidente Castelo Branco, 6417, no bairro Barra do Ceará, em Fortaleza - CE (CEP: 60334-100).',
        description: 'O equipamento está situado próximo à Vila do Mar e à foz do Rio Ceará. Conta com biblioteca, salas de estudo e programação cultural e esportiva.',
      },
    });
  });
  it('permite um livro por vez', () => { expect(libraryPolicies.loans.booksAtOnce).toBe(1); });
  it('empresta por 15 dias', () => { expect(libraryPolicies.loans.durationDays).toBe(15); });
  it('renova por mais 15 dias', () => { expect(libraryPolicies.loans.renewalDays).toBe(15); });
  it('impede empréstimos por um dia para cada dia de atraso', () => { expect(libraryPolicies.loans.suspensionDaysPerLateDay).toBe(1); });
  it('exige cadastro para empréstimos', () => { expect(libraryPolicies.access.registrationRequiredForLoans).toBe(true); });
  it('exige vínculo ativo para empréstimos', () => { expect(libraryPolicies.access.activeLinkRequiredForLoans).toBe(true); });
  it('permite visitas sem cadastro', () => { expect(libraryPolicies.access.registrationRequiredForVisits).toBe(false); });
  it('exige leitura para crianças usarem computadores', () => { expect(libraryPolicies.use.childrenMustReadBeforeComputerUse).toBe(true); });
  it('não permite alimentos', () => { expect(libraryPolicies.use.foodAllowed).toBe(false); });
  it('não permite bebidas', () => { expect(libraryPolicies.use.drinksAllowed).toBe(false); });
  it('atende de terça a sexta', () => { expect(libraryPolicies.hours.weekdays).toEqual([2, 3, 4, 5]); });
  it('atende das 8h às 13h e das 13h às 18h nesses dias', () => { expect(libraryPolicies.hours.weekdaySessions).toEqual([[8, 13], [13, 18]]); });
  it('atende sábado das 9h às 17h', () => { expect(libraryPolicies.hours.saturday).toEqual([9, 17]); });
});
