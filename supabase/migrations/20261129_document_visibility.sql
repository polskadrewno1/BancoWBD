-- INTEREUROPA: autorização individual de visualização da simulação documental.
-- Executar no SQL Editor do projeto Supabase antes de publicar os ficheiros.
ALTER TABLE public.demandes_financement
ADD COLUMN IF NOT EXISTS contrato_visivel boolean NOT NULL DEFAULT false;

-- Apenas administradores autenticados podem alterar a autorização.
DROP POLICY IF EXISTS "admin_manage_contract_visibility" ON public.demandes_financement;
CREATE POLICY "admin_manage_contract_visibility"
ON public.demandes_financement
FOR UPDATE
TO authenticated
USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Nota: manter também as políticas existentes de SELECT para que o cliente
-- só possa consultar os seus próprios pedidos; não conceder SELECT público.
