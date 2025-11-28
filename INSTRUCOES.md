# Instruções de Configuração - Le Céleste

## 🚀 Início Rápido

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Executar em desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acessar:**
   - http://localhost:3000 (redireciona para /fr)
   - http://localhost:3000/fr (Francês)
   - http://localhost:3000/en (Inglês)
   - http://localhost:3000/pt-BR (Português)

## 🖼️ Imagens Necessárias

### Imagens Principais
Adicione na pasta `/public`:
- `restaurant-hero.jpg` - Imagem de fundo do hero (recomendado: 1920x1080px)
- `restaurant-interior.jpg` - Interior do restaurante (recomendado: 1200x800px)

### Imagens dos Pratos
Adicione na pasta `/public/dishes`:
- `coq-au-vin.jpg`
- `bouillabaisse.jpg`
- `magret-canard.jpg`
- `ratatouille.jpg`
- `beef-bourguignon.jpg`
- `tarte-tatin.jpg`

**Recomendação:** Todas as imagens dos pratos devem ter pelo menos 800x600px e alta qualidade.

## 🎨 Personalização

### Cores
As cores podem ser ajustadas em `tailwind.config.js`:
- `navy`: #0B1532 (Azul marinho)
- `gold`: #D4AF37 (Dourado)
- `cream`: #F5F1E8 (Creme)

### Traduções
Edite os arquivos em `/i18n/messages/`:
- `fr.json` - Francês
- `en.json` - Inglês
- `pt-BR.json` - Português do Brasil

## 📝 Funcionalidades

✅ Sistema multilíngue completo (FR/EN/PT-BR)
✅ Navegação responsiva com menu hamburger
✅ Animações suaves com Framer Motion
✅ Formulário de reserva funcional
✅ Carrossel de depoimentos
✅ Seção de contato com mapa
✅ Design premium e elegante
✅ Totalmente responsivo

## 🔧 Build para Produção

```bash
npm run build
npm start
```

## 📱 Responsividade

O site é totalmente responsivo e foi testado para:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large Desktop (1440px+)

## 🌐 Deploy

O projeto está pronto para deploy em:
- Vercel (recomendado)
- Netlify
- Qualquer plataforma que suporte Next.js

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do Next.js e next-intl.

