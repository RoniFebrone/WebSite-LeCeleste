# Le Céleste - Landing Page

Landing page elegante e sofisticada para o restaurante francês Le Céleste, desenvolvida com Next.js, TailwindCSS e Framer Motion.

## 🚀 Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Framer Motion** - Animações
- **next-intl** - Internacionalização (FR/EN/PT-BR)

## 🎨 Design

- Paleta de cores: Azul marinho (#0B1532), Dourado (#D4AF37), Creme (#F5F1E8)
- Tipografia: Playfair Display (serif), Inter (sans-serif)
- Design responsivo e elegante
- Animações suaves ao scroll

## 📦 Instalação

```bash
npm install
```

## 🏃 Executar

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🌍 Idiomas

O site suporta três idiomas:
- 🇫🇷 Francês (padrão)
- 🇬🇧 Inglês
- 🇧🇷 Português do Brasil

## 📁 Estrutura

```
/app
  /[locale]
    page.tsx          # Página principal
    menu/page.tsx     # Página do menu
/components
  Header.tsx          # Cabeçalho com navegação
  Hero.tsx            # Seção hero
  About.tsx           # Sobre nós
  SignatureDishes.tsx # Pratos signature
  MenuSection.tsx     # Seção do menu
  Reservation.tsx     # Formulário de reserva
  Testimonials.tsx    # Depoimentos
  Contact.tsx         # Contato e localização
  Footer.tsx          # Rodapé
/i18n
  /messages
    fr.json           # Traduções em francês
    en.json           # Traduções em inglês
    pt-BR.json        # Traduções em português
```

## 🖼️ Imagens

Adicione as seguintes imagens na pasta `/public`:
- `restaurant-hero.jpg` - Imagem do hero
- `restaurant-interior.jpg` - Interior do restaurante
- `/dishes/coq-au-vin.jpg`
- `/dishes/bouillabaisse.jpg`
- `/dishes/magret-canard.jpg`
- `/dishes/ratatouille.jpg`
- `/dishes/beef-bourguignon.jpg`
- `/dishes/tarte-tatin.jpg`

## 🚀 Build

```bash
npm run build
npm start
```

## 📝 Licença

© Le Céleste – Todos os direitos reservados

