function mostrarDetalhes(curso) {
    const painel = document.getElementById(`detalhes-${curso}`);
    const estavaAberto = painel.classList.contains('ativo');
  
    // fecha todos
    document.querySelectorAll('.detalhes').forEach(el => el.classList.remove('ativo'));
  
    // reabre só se não estava aberto (toggle de verdade)
    if (!estavaAberto) {
      painel.classList.add('ativo');
    }
  }
  