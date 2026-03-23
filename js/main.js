$(document).ready(function() {
    let produtos = []; // Armazenar produtos carregados
    let produtosFiltrados = []; // Produtos após filtros e busca

    // 1. Carregamento de Dados via AJAX
    $('#carregar-produtos').click(function() {
        $('#loading').show();
        $('#error').hide();
        $.ajax({
            url: 'data/produtos.json',
            method: 'GET',
            success: function(data) {
                console.log(data.mensagem);
                produtos = data.produtos;
                produtosFiltrados = [...produtos];
                preencherCategorias(produtos); // Passa produtos como parâmetro
                renderizarProdutos(produtosFiltrados); // Passa produtosFiltrados como parâmetro
                $('#loading').hide();
            },
            error: function() {
                $('#loading').hide();
                $('#error').show();
            }
        });
    });

    // Eventos para busca, filtros e ordenação
    $('#busca').on('keyup', function() {
        produtosFiltrados = aplicarFiltrosEOrdenacao(produtos, produtosFiltrados); // Atualiza produtosFiltrados
        renderizarProdutos(produtosFiltrados);
    });

    $('#filtro-categoria').change(function() {
        produtosFiltrados = aplicarFiltrosEOrdenacao(produtos, produtosFiltrados);
        renderizarProdutos(produtosFiltrados);
    });

    $('#ordenacao').change(function() {
        produtosFiltrados = aplicarFiltrosEOrdenacao(produtos, produtosFiltrados);
        renderizarProdutos(produtosFiltrados);
    });

    // Eventos para modal
    $(document).on('click', '.ver-detalhes', function() {
        abrirModal(produtos, $(this).data('id')); // Passa produtos e id
    });

    $('#close-modal').click(function() {
        $('#modal').hide();
    });

    $(window).click(function(e) {
        if (e.target.id === 'modal') {
            $('#modal').hide();
        }
    });
});