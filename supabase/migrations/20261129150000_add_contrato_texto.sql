-- INTEREUROPA: texto contratual individual por pedido.
-- Executar uma única vez no Supabase SQL Editor.
ALTER TABLE public.demandes_financement
ADD COLUMN IF NOT EXISTS contrato_texto text;

COMMENT ON COLUMN public.demandes_financement.contrato_texto
IS 'Texto contratual individual editável pela administração; não contém nem altera os cálculos financeiros.';
