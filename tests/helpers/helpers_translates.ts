import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';

// Dicionário com textos para cada idioma
const languageTexts: Record<string, string[]> = {
  'pt': [
    'Dados Pessoais',
    'Nome completo',
    'Endereço de email',
    'Celular',
    'Pagamento',
    'Autor',
    'COMPRA 100% SEGURA',
    'Parcelamento com tarifa', 
    'Confirme seu endereço de email',
    'Adicione um cupom de desconto',
    'Endereço',
    'Endereço da entrega é o mesmo da cobrança.',
    'Aproveite e compre junto',
    'Sim, eu quero!',
    'Informações seguras e criptografadas',
    'Garantia',
    'Logradouro',
    'Número',
    'Cidade',
    'Bairro',
    'Complemento',
    'Estado'
  ],
  'es': [
    'Datos Personales',
    'Nombre completo',
    'Dirección de correo electrónico',
    'Teléfono',
    'Pago',
    'Autor',
    'Correo electrónico',
    'COMPRA 100% SEGURA',
    'Tasa de Cuota',
    'Parcelamento com tarifa', 
    'Confirme su dirección de correo electrónico',
    'Añadir un cupón de descuento',
    'Dirección',
    'Dirección de entrega é lo mismo que el cargo.',
    'Disfrutar y comprar juntos',
    '¡Si yo quiero!',
    'Información segura y cifrada',
    'Garantia',
    'Código postal',
    'Lugar público',
    'Número',
    'Ciudad',
    'Vecindario',
    'Complementar',
    'Estado/Distrito'
  ],
  'en': [
    'Personal Data',
    'Full name',
    'Email address',
    'Cellphone',
    'Payment',
    'Author',
    '100% SAFE PURCHASE',
    'Installment at a rate',
    'Confirm your email address',
    'Add a discount coupon',
    'Address',
    'Address of delivery é the same as the charge.',
    'Enjoy and buy together',
    'Yes I want!',
    'Secure and encrypted information',
    'Warranty',
    'Zip code',
    'Public place',
    'Number',
    'City',
    'Neighborhood',
    'Complement',
    'State/District'
  ],
  'jp': [
    'ダドス・ペソワ',
    '名前が完成しました',
    'メールの送信',
    'セルラー',
    'パガメント',
    '作者',
    'コンプラ 100% セグラ',
    'パルセラメント・コム・タリファ・デ・午前2.92％',
    'メールの返信を確認する',
    'アディシオーネ ウム カップポム デ デスコント',
    'エンデレソ',
    'エントレガとコブランサのメスモ。',
    'Aproveite e compre junto',
    'シム、エウケロ！',
    '安全な情報と暗号化情報',
    'ガランティア',
    '郵便番号',
    'ログラドウロ',
    'ヌメロ',
    'シダーデ',
    'バイロ',
    '補完',
    'エスタード'
  ],
  'fr': [
    'Données personnelles',
    'Nom et prénom',
    'Adresse email',
    'Téléphone portable',
    'Paiement',
    'Auteur',
    'ACHAT 100% SÉCURISÉ',
    'Versements avec un taux de',
    'Confirmez votre adresse email',
    'Ajouter un coupon de réduction',
    'Adresse',
    'de livraison est la même que',
    'Profitez-en et achetez ensemble ',
    'Oui je veux !',
    'Informations sécurisées et cryptées',
    'Garantie',
    'Code postal',
    'Rue',
    'Nombre',
    'Ville',
    'Quartier',
    'Complément',
    'État'
  ],
  'de': [
    'Persönliche Daten',
    'Vollständiger Name',
    'E-Mail-Adresse',
    'Handy',
    'Zahlung',
    'Autor',
    '100 % SICHERER KAUF',
    'Installation mit einer Rate von',
    'Bestätigen Sie Ihre E-Mail-Adresse',
    'Fügen Sie einen Rabattgutschein hinzu',
    'Adresse',
    'Die Lieferadresse ist dieselbe wie die der Gebühr.',
    'Gemeinsam genießen und kaufen',
    'Ja, ich will!',
    'Sichere und verschlüsselte Informationen',
    'Garantie',
    'Postleitzahl',
    'öffentlicher Ort',
    'Nummer',
    'Stadt',
    'Nachbarschaft',
    'Ergänzen',
    'Staat/Bezirk'
  ],
  'it': [
    'Dati Personali',
    'Nome e cognome',
    'Indirizzo e-mail',
    'Telefono cellulare',
    'Pagamento',
    'Autore',
    'ACQUISTO SICURO AL 100%',
    'Rate con tasso del 2',
    'Conferma il tuo indirizzo email',
    'Aggiungi un buono sconto',
    'Indirizzo',
    'di consegna è lo stesso dell',
    'Approfittane e acquista insieme',
    'Sì, lo voglio!',
    'Informazioni sicure e crittografate',
    'Garanzia',
    'Codice postale',
    'Strada',
    'Numero',
    'Città',
    'Quartiere',
    'Complemento',
    'Stato'
  ],
  'ru': [
    'Персональные данные',
    'Полное имя',
    'Адрес электронной почты',
    'Сотовый телефон',
    'Адрес',
    'Груз',
    '100% безопасная покупка',
    '*Взнос со скоростью', 
    'Подтвердите свой адрес электронной почты',
    'Добавить купон на скидку',
    'Оплата',
    'Адрес доставки такой же, как и плата.',
    // 'Aproveite e compre junto',
    // 'Sim, eu quero!',
    'Безопасная и зашифрованная информация',
    'Гарантия',
    'Почтовый индекс',
    'Число',
    'Город',
    'Район',
    'Дополнение',
    'Штат/район'
  ],
  'zh': [
    '个人资料',
    '姓名',
    '电子邮件',
    '手机',
    '支付',
    '货运',
    '100% 安全购买',
    '*安装率为每月', 
    '确认你的电子邮件地址',
    '添加折扣券',
    '地址',
    '送货地址与收费地址相同',
    // 'Aproveite e compre junto',
    // 'Sim, eu quero!',
    '安全加密的信息',
    '保修单',
    '邮政编码',
    '数字',
    '城市',
    '邻里',
    '补充',
    '州/地区'
  ],
};

/**
 * Função helper para validar textos de idioma no checkout.
 *
 * @param page - Instância da página do Playwright
 * @param languageAlias - Alias do idioma (por exemplo: 'pt', 'es', 'en', etc.)
 * @param countrySelector - Seletor do país a ser clicado no dropdown
 */
export async function validateLanguageOnCheckout(
  page: Page,
  languageAlias: string,
  countrySelector: string
): Promise<void> {
  // Verifica se o idioma existe no dicionário
  const expectedTexts = languageTexts[languageAlias];
  if (!expectedTexts) {
    throw new Error(`Nenhum texto encontrado para o idioma: ${languageAlias}`);
  }

  // Abre o seletor de países
  await page.locator('#selectCountryInter').click();

  // Seleciona o país
  await page.locator(countrySelector).click();

  // Valida se todos os textos esperados estão na tela
  for (const text of expectedTexts) {
    // :has-text("...") é útil mas lembre-se de que para textos muito grandes ou com aspas
    // pode ser necessário escapar caracteres especiais.
    await expect(page.locator(`:has-text("${text}")`).first()).toBeVisible();
  }
}