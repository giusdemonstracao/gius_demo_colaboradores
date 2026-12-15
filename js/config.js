/* =====================================================================
   CONFIGURAÇÃO — GIUS | Colaboradores Unidade Demonstração
   A chave "anon" do Supabase É PÚBLICA por desenho: quem protege os dados
   são as regras do banco (RLS) — veja supabase/*.sql. Nunca coloque aqui
   a chave "service_role".
   ===================================================================== */
window.UPA_CONFIG = {
  SUPABASE_URL: 'https://qeiimznsifhhnxckwkmd.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlaWltem5zaWZoaG54Y2t3a21kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjc0ODcsImV4cCI6MjExMjg0MzQ4N30.3C2k958FByPi0oxVu0u3g_XYhTOCIb3pTjtED-AcTwQ',

  // A pessoa entra com a matrícula; por trás ela vira 01@upa.local.
  // Tem que ser IGUAL ao EMAIL_DOMINIO de scripts/importar_usuarios.mjs.
  EMAIL_DOMINIO: 'upa.local',

  // Minutos parado até sair sozinho (computador compartilhado na unidade). 0 = nunca.
  OCIOSIDADE_MIN: 30
};
