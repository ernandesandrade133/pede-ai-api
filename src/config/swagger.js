module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'Pede Aí API',
    version: '1.0.0',
    description: 'API RESTful da plataforma de pedidos e delivery Pede Aí - Projeto Integrador II (UESPI)'
  },
  servers: [{ url: 'http://localhost:3333' }],
  paths: {
    '/auth/register': { post: { tags: ['Autenticação'], summary: 'Cadastrar novo usuário' } },
    '/auth/login': { post: { tags: ['Autenticação'], summary: 'Realizar login e obter token JWT' } },
    '/stores': {
      get: { tags: ['Estabelecimentos'], summary: 'Listar estabelecimentos' },
      post: { tags: ['Estabelecimentos'], summary: 'Criar ou atualizar estabelecimento do comerciante' }
    },
    '/products/catalog': { get: { tags: ['Produtos e Catálogo'], summary: 'Listar catálogo público com filtro por categoria' } },
    '/products': { post: { tags: ['Produtos e Catálogo'], summary: 'Cadastrar produto no estabelecimento' } },
    '/orders': { post: { tags: ['Pedidos'], summary: 'Criar novo pedido (Cliente)' } },
    '/orders/store': { get: { tags: ['Pedidos'], summary: 'Listar pedidos recebidos (Comerciante)' } },
    '/orders/{id}/status': { patch: { tags: ['Pedidos'], summary: 'Atualizar status do pedido' } }
  }
};