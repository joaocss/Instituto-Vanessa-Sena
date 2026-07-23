# Como publicar o site (GitHub + Cloudflare Pages)

O repositório Git já está pronto nesta pasta, com o primeiro commit feito na branch `main`.
Só faltam dois passos: subir para o GitHub e ligar o Cloudflare Pages.

---

## Passo 1 — Criar o repositório no GitHub

1. Acesse https://github.com/new
2. **Repository name:** `instituto-vanessa-sena` (ou o nome que preferir)
3. Deixe **Public**.
4. **NÃO** marque "Add a README", "Add .gitignore" nem "license" (já temos tudo).
5. Clique em **Create repository**.

## Passo 2 — Enviar os arquivos (escolha UM caminho)

### Caminho A — GitHub Desktop (mais fácil, sem comandos)
1. Abra o **GitHub Desktop** → `File` → `Add local repository`.
2. Selecione a pasta: `C:\Users\JOAOSA\Claude\Projects\instituto-vanessa-sena`
3. Clique em **Publish repository** e escolha o repositório criado no Passo 1.

### Caminho B — Terminal (Git)
Abra o terminal **nesta pasta** e rode (troque `SEU-USUARIO`):

```bash
git remote add origin https://github.com/SEU-USUARIO/instituto-vanessa-sena.git
git push -u origin main
```

Se pedir login, use sua conta do GitHub (ou um token pessoal). Esta parte é sua — eu não insiro senhas/tokens.

## Passo 3 — Ligar o Cloudflare Pages

1. Acesse https://dash.cloudflare.com → **Workers & Pages** → **Create** → aba **Pages** → **Connect to Git**.
2. Autorize o GitHub e selecione o repositório `instituto-vanessa-sena`.
3. Configurações de build (site estático, sem framework):
   - **Framework preset:** `None`
   - **Build command:** *(deixe vazio)*
   - **Build output directory:** `/`
4. Clique em **Save and Deploy**.

Em segundos sai um link tipo `https://instituto-vanessa-sena.pages.dev` — é esse que você envia para a Vanessa.

> A cada `git push` novo, o Cloudflare republica automaticamente.

## Depois (opcional)
- **Domínio próprio:** no projeto do Pages → `Custom domains` → adicione `institutovanessasena.com.br`.
- Ao ter o domínio final, atualize o endereço em `robots.txt` e `sitemap.xml`.
