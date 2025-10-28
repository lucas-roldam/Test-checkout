export interface CreditCard {
    cardNumber: string,
    cardHolderName: string,
    cardMonth: string,
    cardYear: string,
    cardCvv: string,
}

export const localCreditCardData: CreditCard = {
    cardNumber: '5555 5555 5555 4444',
    cardHolderName: 'Teste da Silva',
    cardMonth: '05',
    cardYear: '2032',
    cardCvv: '853',
}

export const localSecondCreditCardData: CreditCard = {
    cardNumber: '5555 5555 5555 4444',
    cardHolderName: 'Outra Pessoa',
    cardMonth: '05',
    cardYear: '2032',
    cardCvv: '853',
}

export const coupon = 'VALOR';