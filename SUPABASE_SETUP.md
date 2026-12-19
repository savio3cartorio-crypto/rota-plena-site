# Ativar Área de Usuário (Supabase) — Rota Plena

**Status:** Projeto gratuito criado (`rota-plena`, região São Paulo `sa-east-1`), banco SQL seguro aplicado e auditado, e variáveis públicas já configuradas no GitHub Actions (`NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

- **Projeto Supabase:** `neniiqhiaahjegubqjhw`
- **URL:** `https://neniiqhiaahjegubqjhw.supabase.co`
- **Painel:** https://supabase.com/dashboard/project/neniiqhiaahjegubqjhw

## Status da autenticação
- **Site URL:** `https://rotaplena.com.br` (configurado)
- **Redirect URLs:** `https://rotaplena.com.br/minha-conta/` e `https://rotaplena.com.br/minha-conta` (configurados)
- **E-mail e senha:** **ativo** (com confirmação de e-mail obrigatória)
- **Login com Google:** **desativado** por opção para manter a operação simples (pode ser reativado no futuro se desejar)
- **Administrador (`admin`):** `savioamericano@gmail.com` (ativo com aba **Moderação**)

## Ativar fotos no futuro (opcional)
As colunas `photo_url` já existem em `diary_entries` e `testimonials`. Quando quiser liberar upload de fotos, basta descomentar o bloco `9. Estrutura opcional de fotos` no final de [`supabase/schema.sql`](supabase/schema.sql) e aplicar a migration.
