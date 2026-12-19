# Ativar Área de Usuário (Supabase) — Rota Plena

**Status:** Projeto gratuito criado (`rota-plena`, região São Paulo `sa-east-1`), banco SQL seguro aplicado e auditado, e variáveis públicas já configuradas no GitHub Actions (`NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

- **Projeto Supabase:** `neniiqhiaahjegubqjhw`
- **URL:** `https://neniiqhiaahjegubqjhw.supabase.co`
- **Painel:** https://supabase.com/dashboard/project/neniiqhiaahjegubqjhw

## O que falta fazer no painel (2 minutos)

### 1. Configurar URLs de redirecionamento (obrigatório para e-mail e Google)
1. Abra **Authentication → URL Configuration**:
   - **Site URL:** `https://rotaplena.com.br`
   - **Redirect URLs:** adicione:
     - `https://rotaplena.com.br/minha-conta/`
     - `https://rotaplena.com.br/minha-conta`
2. *(Opcional)* Para ativar **Entrar com Google**, abra **Authentication → Sign In / Providers → Google**, crie um OAuth Client ID (*Web application*) no Google Cloud Console com o callback indicado pelo Supabase (`https://neniiqhiaahjegubqjhw.supabase.co/auth/v1/callback`) e cole Client ID e Secret.

### 2. Criar sua conta e ativar o modo moderador (`admin`)
1. Acesse `https://rotaplena.com.br/minha-conta/` e crie sua conta com seu e-mail.
2. Depois me avise aqui (ou rode no **SQL Editor** do Supabase):
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
   ```
3. Recarregue `/minha-conta/`: a aba **Moderação** aparecerá automaticamente para você aprovar, recusar ou excluir depoimentos!

## Ativar fotos no futuro (opcional)
As colunas `photo_url` já existem em `diary_entries` e `testimonials`. Quando quiser liberar upload de fotos, basta descomentar o bloco `9. Estrutura opcional de fotos` no final de [`supabase/schema.sql`](supabase/schema.sql) e aplicar a migration.
