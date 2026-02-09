# Destrave Seu Potencial - Quiz Clone

Clone do quiz de landing page "Destrave Seu Potencial".

## Como rodar

```bash
cd quiz_clone
npm install
npm run dev
```

O site estará disponível em: http://localhost:5173

## O que você pode editar facilmente

1. **Perguntas e respostas** - Procure as funções `Screen2Question`, `Screen3Aligned`, etc.
2. **Textos da página final** - Função `Screen11Final`
3. **Preços** - Procure por "12x de R$ 5,16" e "R$ 49,90"
4. **Link de checkout** - Na função `handleCTA`, substitua `'seu-link'` pelo seu link
5. **Depoimentos** - Função `Screen10Testimonials`

## Comandos úteis

- `npm run dev` - Rodar em desenvolvimento
- `npm run build` - Gerar versão final (pasta dist/)
