# Uso de IA no projeto

Usamos o Claude (Anthropic) como apoio na **revisão** da entrega. Este arquivo lista o que pedimos a ele e o que
ficou com a equipe.

## O que pedimos para a IA revisar

1. **Conformidade com o enunciado:** conferir, item por item, se a entrega atende o que a atividade pede
   (plano com escopo e estratégia, 4 casos por requisito, 2 automatizados por requisito, 2 ou mais testes de API,
   execução registrada, bugs, pipeline, parecer e JMeter).
2. **Coerência entre os documentos:** confirmar que plano, casos, relatório do TestLink, relatório de execução e
   parecer trazem os mesmos números (casos, resultados, defeitos, testes automatizados). Também
   conferir que o parecer segue a regra de decisão do plano e que a severidade dos bugs segue a tabela do plano.
3. **Automação e pipeline:** revisar os testes do Cypress e o `ci.yml` e conferir se cada teste automatizado
   corresponde ao caso manual de mesmo ID.
4. **Performance:** recalcular os números do JMeter a partir dos arquivos de resultado (.jtl) e conferir os que
   estão no relatório.
5. **Nota:** estimar uma nota por critério do enunciado, para sabermos o que ainda precisava melhorar.


## O que ficou com a equipe

- A execução manual dos 16 casos e os prints, feitos à mão no Chrome e no Edge.
- As decisões do projeto: escopo, severidade e prioridade dos defeitos, e o parecer final (Reprovado).
- A leitura final dos documentos antes da entrega.

As sugestões da IA foram lidas pela equipe antes de entrar nos documentos. O que não concordamos ou não fazia
sentido para o projeto ficou de fora.
