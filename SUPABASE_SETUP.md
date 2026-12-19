# Ativar Área de Usuário (Supabase) — Rota Plena

A área de membro (`/minha-conta/`) e o mural público (`/depoimentos/`) já estão prontos no código. Para ligá-los de verdade no ar, siga estes 5 passos (cerca de 5 minutos, plano gratuito sem cartão):

## 1. Criar o projeto gratuito no Supabase
1. Acesse https://supabase.com e crie uma conta gratuita.
2. Clique em **New project**.
   - **Name:** `rota-plena`
   - **Region:** `South America (São Paulo)` (mais rápido no Brasil!)
   - **Database password:** gere uma senha forte e guarde em local seguro.

## 2. Rodar o banco e as regras de segurança
1. No menu lateral do Supabase, abra **SQL Editor** → **New query**.
2. Copie **todo o conteúdo** de [`supabase/schema.sql`](supabase/schema.sql), cole lá e clique em **Run**.
3. Esse script cria as tabelas `profiles`, `diary_entries` e `testimonials`, ativa RLS (cada usuário só vê o próprio diário; depoimentos sempre entram como `pendente`) e libera o botão LGPD de excluir a própria conta.

## 3. Configurar autenticação (E-mail/Senha e Google)
1. Em **Authentication** → **URL Configuration**:
   - **Site URL:** `https://rotaplena.com.br`
   - **Redirect URLs:** adicione:
     - `https://rotaplena.com.br/minha-conta/`
     - `https://rotaplena.com.br/minha-conta`
2. Em **Authentication** → **Sign In / Providers**:
   - Deixe **Email** ativo (pode exigir confirmação de e-mail — recomendado para evitar spam).
   - *(Opcional/recomendado)* Ative **Google**: no Google Cloud Console crie um OAuth Client ID (tipo *Web application*) com redirect URI fornecida pelo Supabase (`https://SEU_PROJETO.supabase.co/auth/v1/callback`) e cole Client ID e Secret no Supabase.

## 4. Colar as 2 chaves públicas no GitHub Actions
1. No Supabase, abra **Project Settings** → **API**:
   - Copie a **Project URL** (`https://xxxx.supabase.co`).
   - Copie a chave **`anon` / `publishable`** *(nunca copie a `service_role`!)*.
2. No GitHub, abra `rota-plena-site` → **Settings** → **Secrets and variables** → **Actions** → aba **Variables** (ou **Secrets**) e crie:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Na aba **Actions** do GitHub, rode manualmente o workflow **Build e Publicação (Rota Plena)** (*Run workflow*). Em ~30 segundos a Hostinger publica automaticamente com a área de usuário ativa!

## 5. Ativar o seu acesso de moderador (admin)
1. Entre em `https://rotaplena.com.br/minha-conta/` e crie a sua conta com o seu e-mail.
2. Volte ao **SQL Editor** do Supabase e rode:
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
   ```
3. Recarregue `/minha-conta/`: a aba **Moderação** aparecerá automaticamente para você aprovar, recusar ou excluir depoimentos!

## Ativar fotos no futuro (opcional)
As colunas `photo_url` já existem nas tabelas `diary_entries` e `testimonials`. Quando quiser liberar upload de fotos, basta descomentar o bloco `11. Estrutura opcional de fotos` no final de `supabase/schema.sql` e rodar novamente no SQL Editor.
