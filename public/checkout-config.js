// =============================================================
// Checkout do UP Day Plus (Instituto UP)
// -------------------------------------------------------------
// Quando receber o link da Asaas, cole-o em `asaasUrl` abaixo e
// publique um novo deploy.
// =============================================================
window.UP_DAY_CHECKOUT_CONFIG = {
  // Destino após a inscrição. Deixe vazio até receber o link.
  asaasUrl: '',

  paginaPagamento: '/checkout-pagamento.html',

  // Se houver URL configurada, a tela de pagamento redireciona após esse tempo.
  redirectDelaySeconds: 4,

  whatsappNumber: '551120901413',

  // Contato exibido como alternativa após concluir a inscrição.
  whatsappUrl:
    'https://wa.me/551120901413?text=' +
    encodeURIComponent('Olá! Acabei de concluir minha inscrição do UP Day Plus e gostaria de falar com a equipe.'),
};
