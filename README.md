# Casa Cybecka

Protótipo do site de uma página da Casa Cybecka, balneário e gastrobar em Porto Velho/RO.

Feito com Next.js (App Router), TypeScript e Tailwind CSS.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para ver no celular, acesse pelo IP do computador na mesma rede Wi-Fi (por exemplo, http://192.168.0.10:3000).

Build de produção:

```bash
npm run build
npm start
```

## Fotos

Coloque as fotos em `public/fotos/` com estes nomes. Enquanto uma foto não existir, o site mostra um placeholder com a descrição do que vai ali.

| Arquivo              | Onde aparece                         |
| -------------------- | ------------------------------------ |
| `hero.jpg`           | Topo do site (lagoa em destaque)     |
| `lagoa.jpg`          | Galeria: lagoa vista do deck         |
| `deck.jpg`           | Galeria: deck à beira da lagoa       |
| `restaurante.jpg`    | Galeria: restaurante com mesas       |
| `mata.jpg`           | Galeria: mata ao redor               |
| `rede.jpg`           | Galeria: rede na sombra              |
| `chale.jpg`          | Galeria: chalé                       |
| `prato-peixe.jpg`    | Gastrobar: prato de peixe            |
| `prato-tambaqui.jpg` | Gastrobar: tambaqui                  |
| `prato-porcao.jpg`   | Gastrobar: porção                    |
| `drink-1.jpg`        | Gastrobar: drink                     |
| `drink-2.jpg`        | Gastrobar: drink                     |

A existência das fotos é verificada no build: depois de adicionar ou trocar fotos, rode o build de novo (no `npm run dev` basta recarregar a página).

## Logo

A logo fica em `public/logo.jpg` e aparece no topo e no rodapé. O favicon e a imagem de compartilhamento (WhatsApp, redes sociais) são gerados a partir dela no build. O azul principal do site (`#0B919D`) é a cor do fundo da logo.

## Deploy

Pronto para a Vercel, sem variáveis de ambiente: importe o repositório e faça o deploy.
