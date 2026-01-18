# 📁 Estrutura de Imagens

Organize suas imagens nas seguintes pastas:

## 📂 /logo
Arquivos de logo da empresa:
- `logo.svg` ou `logo.png` - Logo principal (recomendado: SVG)
- `logo-white.svg` - Versão branca para fundos escuros
- `logo-icon.svg` - Ícone/símbolo apenas (sem texto)
- `favicon.ico` - Favicon (mover para /public após criar)

**Tamanhos recomendados:**
- Logo principal: altura 40-60px (largura proporcional)
- Favicon: 32x32px, 16x16px

---

## 📂 /hero
Imagens para a seção principal (Hero):
- `hero-bg.jpg` - Imagem de fundo (se necessário)
- `solar-panel.png` - Painéis solares
- `house-solar.png` - Casa com energia solar

**Tamanhos recomendados:**
- Fundo: 1920x1080px (otimizado para web)
- Elementos: altura máxima 600px

---

## 📂 /gallery
Fotos de projetos realizados:
- `projeto-1.jpg`, `projeto-2.jpg`, etc.
- Fotos de instalações concluídas
- Antes e depois

**Tamanhos recomendados:**
- 800x600px ou 1200x800px
- Formato: JPG otimizado (qualidade 80%)

---

## 📂 /icons
Ícones personalizados (se necessário):
- Ícones de serviços
- Ícones de diferenciais
- Selos de parceiros (WEG, Elgin, Canadian Solar)

**Tamanhos recomendados:**
- 64x64px ou 128x128px
- Formato: SVG (preferencial) ou PNG com transparência

---

## 📂 /team
Fotos da equipe:
- `bruno-silva.jpg` - Foto do consultor
- Fotos da equipe técnica

**Tamanhos recomendados:**
- 400x400px (quadrado)
- Formato: JPG ou PNG

---

## 🔧 Dicas de Otimização

1. **Compressão**: Use [TinyPNG](https://tinypng.com) ou [Squoosh](https://squoosh.app)
2. **Formato WebP**: Considere usar WebP para melhor performance
3. **SVG para logos**: Sempre que possível, use SVG para logos e ícones
4. **Lazy loading**: Imagens são carregadas automaticamente com lazy loading

## 📝 Como usar no código

```jsx
// Imagem do public
<img src="/images/logo/logo.svg" alt="Logo" />

// Ou com import (para src/)
import logo from '/images/logo/logo.svg'
<img src={logo} alt="Logo" />
```
