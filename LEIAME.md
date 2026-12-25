# Site "Monte o seu" – H&L Projetos e Impressões 3D

Arquivos:
- `index.html` – site para o cliente (escolhe modelo, cores, nome e envia o pedido com a imagem).
- `admin.html` – painel: preços, modelos ativos, cores disponíveis, WhatsApp da loja.
- `data.json` – dados iniciais (usados enquanto o Supabase não estiver configurado).
- `config.js` – chaves do Supabase.
- `img/` – logo e camadas de imagem de cada produto (`<imagens>_<vista>_<camada>.png`).

## Jeito mais rápido (sem banco de dados)
1. Descompacte este .zip numa pasta (ex.: `site-hl`).
2. Abra https://app.netlify.com/drop e entre com sua conta Google.
3. Arraste a pasta `site-hl` inteira para a página. Em segundos sai um link https://….netlify.app
4. Para mudar preços/cores: abra `/admin.html` no seu link, edite, toque em **Baixar data.json**,
   troque o arquivo `data.json` na pasta e arraste a pasta de novo em Netlify → seu site → Deploys.

## 1. Banco de dados (Supabase, plano grátis) – opcional, para editar online sem reenviar arquivo
1. Crie um projeto em supabase.com.
2. SQL Editor → cole o conteúdo de `supabase.sql` → Run.
3. Authentication → Users → Add user: crie o seu e-mail e senha (é o login do painel).
4. Authentication → Sign In / Providers → desligue **Allow new users to sign up** (ninguém mais cria conta).
5. Project Settings → API: copie **Project URL** e **anon public key** para o `config.js`.

## 2. Publicar (Vercel)
1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com → Add New → Project → escolha o repositório → Deploy (não precisa de build).
3. O site fica em `https://seu-projeto.vercel.app` e o painel em `/admin.html`.

## 3. Primeiro uso do painel
Abra `/admin.html`, entre com o seu e-mail e senha e toque em **Salvar** uma vez.
Isso grava os dados no banco; a partir daí tudo que mudar no painel aparece no site na hora.

## Produto novo
O painel cuida de preços, cores e textos. As imagens de um produto novo são geradas a partir
do arquivo 3D (camadas mask/diff/spec/bg/norm para cada vista). Coloque os PNGs em `img/`
e adicione o produto no `data.json` (ou peça ao Claude, mandando o .3mf).
