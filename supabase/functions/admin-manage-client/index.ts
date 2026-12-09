import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] || character);

const approvalMessages = {
  pt: { subject: "A sua conta INTEREUROPA foi aberta com sucesso", greeting: "Olá", body: "A sua inscrição foi confirmada pela administração. A sua conta INTEREUROPA foi aberta com sucesso e já pode aceder à sua área de cliente.", closing: "Com os melhores cumprimentos" },
  fr: { subject: "Votre compte INTEREUROPA a été ouvert avec succès", greeting: "Bonjour", body: "Votre inscription a été approuvée par l’administration. Votre compte INTEREUROPA est maintenant ouvert et vous pouvez accéder à votre espace client.", closing: "Cordialement" },
  en: { subject: "Your INTEREUROPA account has been opened successfully", greeting: "Hello", body: "Your registration has been approved by the administration. Your INTEREUROPA account is now open and you can access your client area.", closing: "Kind regards" },
  de: { subject: "Ihr INTEREUROPA-Konto wurde erfolgreich eröffnet", greeting: "Guten Tag", body: "Ihre Registrierung wurde von der Verwaltung bestätigt. Ihr INTEREUROPA-Konto ist jetzt eröffnet und Sie können auf Ihren Kundenbereich zugreifen.", closing: "Mit freundlichen Grüßen" },
  pl: { subject: "Twoje konto INTEREUROPA zostało pomyślnie otwarte", greeting: "Dzień dobry", body: "Twoja rejestracja została zatwierdzona przez administrację. Twoje konto INTEREUROPA jest już otwarte i możesz uzyskać dostęp do strefy klienta.", closing: "Z poważaniem" },
  es: { subject: "Su cuenta INTEREUROPA se ha abierto correctamente", greeting: "Hola", body: "La administración ha aprobado su inscripción. Su cuenta INTEREUROPA ya está abierta y puede acceder a su área de cliente.", closing: "Atentamente" },
  it: { subject: "Il suo account INTEREUROPA è stato aperto con successo", greeting: "Buongiorno", body: "La sua registrazione è stata approvata dall’amministrazione. Il suo account INTEREUROPA è ora aperto e può accedere alla sua area clienti.", closing: "Cordiali saluti" },
  el: { subject: "Ο λογαριασμός INTEREUROPA δημιουργήθηκε με επιτυχία", greeting: "Γεια σας", body: "Η εγγραφή σας εγκρίθηκε από τη διοίκηση. Ο λογαριασμός INTEREUROPA είναι πλέον ενεργός και μπορείτε να αποκτήσετε πρόσβαση στον χώρο πελατών σας.", closing: "Με εκτίμηση" },
  sk: { subject: "Váš účet INTEREUROPA bol úspešne otvorený", greeting: "Dobrý deň", body: "Vaša registrácia bola schválená administráciou. Váš účet INTEREUROPA je teraz otvorený a môžete získať prístup do svojej klientskej zóny.", closing: "S pozdravom" },
  hr: { subject: "Vaš INTEREUROPA račun uspješno je otvoren", greeting: "Poštovani", body: "Administracija je odobrila vašu registraciju. Vaš INTEREUROPA račun sada je otvoren i možete pristupiti svom korisničkom području.", closing: "Srdačan pozdrav" }
};

async function sendApprovalEmail(email: string, name: string, language: string) {
  const apiKey = Deno.env.get("BREVO_API_KEY");
  const senderEmail = Deno.env.get("BREVO_SENDER_EMAIL");
  const senderName = Deno.env.get("BREVO_SENDER_NAME") || "INTEREUROPA";
  if (!apiKey || !senderEmail) throw new Error("Configuração Brevo incompleta.");
  const lang = Object.prototype.hasOwnProperty.call(approvalMessages, language) ? language : "pt";
  const message = approvalMessages[lang];
  const safeName = escapeHtml(name || "Cliente");
  const textBody = message.greeting + " " + (name || "Cliente") + ",\n\n" + message.body + "\n\n" + message.closing + ",\nINTEREUROPA — Soluções Financeiras";
  const htmlBody = "<div style='font-family:Arial,sans-serif;color:#1e293b;line-height:1.6'><h2 style='color:#12365e'>INTEREUROPA</h2><p>" + message.greeting + " " + safeName + ",</p><p>" + message.body + "</p><p>" + message.closing + ",<br><strong>INTEREUROPA — Soluções Financeiras</strong></p></div>";
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "accept": "application/json", "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify({ sender: { name: senderName, email: senderEmail }, to: [{ email }], subject: message.subject, textContent: textBody, htmlContent: htmlBody })
  });
  if (!response.ok) throw new Error("O serviço de e-mail recusou o envio: " + (await response.text()).slice(0, 500));
}


const accountStatusMessages = {
  pt: {
    block: { subject: "A sua conta INTEREUROPA foi temporariamente bloqueada", text: "A sua conta INTEREUROPA foi temporariamente bloqueada pela administração. Durante este período, o acesso à sua área de cliente fica suspenso. Para obter informações adicionais, contacte a administração INTEREUROPA através dos canais oficiais de contacto.", html: "A sua conta INTEREUROPA foi temporariamente bloqueada pela administração. Durante este período, o acesso à sua área de cliente fica suspenso. Para obter informações adicionais, contacte a administração INTEREUROPA através dos canais oficiais de contacto." },
    unblock: { subject: "A sua conta INTEREUROPA foi desbloqueada", text: "Informamos que a sua conta INTEREUROPA foi desbloqueada com sucesso. O acesso à sua área de cliente está novamente disponível. Já pode iniciar sessão utilizando o seu endereço de e-mail e a sua palavra-passe habitual.", html: "Informamos que a sua conta INTEREUROPA foi desbloqueada com sucesso. O acesso à sua área de cliente está novamente disponível. Já pode iniciar sessão utilizando o seu endereço de e-mail e a sua palavra-passe habitual." }
  },
  fr: {
    block: { subject: "Votre compte INTEREUROPA a été temporairement bloqué", text: "Votre compte INTEREUROPA a été temporairement bloqué par l’administration. Pendant cette période, l’accès à votre espace client est suspendu. Pour obtenir des informations complémentaires, veuillez contacter l’administration INTEREUROPA par ses canaux officiels.", html: "Votre compte INTEREUROPA a été temporairement bloqué par l’administration. Pendant cette période, l’accès à votre espace client est suspendu. Pour obtenir des informations complémentaires, veuillez contacter l’administration INTEREUROPA par ses canaux officiels." },
    unblock: { subject: "Votre compte INTEREUROPA a été débloqué", text: "Nous vous informons que votre compte INTEREUROPA a été débloqué avec succès. L’accès à votre espace client est de nouveau disponible. Vous pouvez désormais vous connecter avec votre adresse e-mail et votre mot de passe habituels.", html: "Nous vous informons que votre compte INTEREUROPA a été débloqué avec succès. L’accès à votre espace client est de nouveau disponible. Vous pouvez désormais vous connecter avec votre adresse e-mail et votre mot de passe habituels." }
  },
  en: {
    block: { subject: "Your INTEREUROPA account has been temporarily blocked", text: "Your INTEREUROPA account has been temporarily blocked by the administration. During this period, access to your client area is suspended. For further information, please contact the INTEREUROPA administration through its official contact channels.", html: "Your INTEREUROPA account has been temporarily blocked by the administration. During this period, access to your client area is suspended. For further information, please contact the INTEREUROPA administration through its official contact channels." },
    unblock: { subject: "Your INTEREUROPA account has been unblocked", text: "We inform you that your INTEREUROPA account has been successfully unblocked. Access to your client area is available again. You may now sign in using your usual email address and password.", html: "We inform you that your INTEREUROPA account has been successfully unblocked. Access to your client area is available again. You may now sign in using your usual email address and password." }
  },
  de: {
    block: { subject: "Ihr INTEREUROPA-Konto wurde vorübergehend gesperrt", text: "Ihr INTEREUROPA-Konto wurde von der Verwaltung vorübergehend gesperrt. Während dieses Zeitraums ist der Zugang zu Ihrem Kundenbereich ausgesetzt. Für weitere Informationen wenden Sie sich bitte über die offiziellen Kontaktwege an die INTEREUROPA-Verwaltung.", html: "Ihr INTEREUROPA-Konto wurde von der Verwaltung vorübergehend gesperrt. Während dieses Zeitraums ist der Zugang zu Ihrem Kundenbereich ausgesetzt. Für weitere Informationen wenden Sie sich bitte über die offiziellen Kontaktwege an die INTEREUROPA-Verwaltung." },
    unblock: { subject: "Ihr INTEREUROPA-Konto wurde entsperrt", text: "Wir informieren Sie, dass Ihr INTEREUROPA-Konto erfolgreich entsperrt wurde. Der Zugang zu Ihrem Kundenbereich ist wieder verfügbar. Sie können sich jetzt mit Ihrer gewohnten E-Mail-Adresse und Ihrem Passwort anmelden.", html: "Wir informieren Sie, dass Ihr INTEREUROPA-Konto erfolgreich entsperrt wurde. Der Zugang zu Ihrem Kundenbereich ist wieder verfügbar. Sie können sich jetzt mit Ihrer gewohnten E-Mail-Adresse und Ihrem Passwort anmelden." }
  },
  pl: {
    block: { subject: "Twoje konto INTEREUROPA zostało tymczasowo zablokowane", text: "Twoje konto INTEREUROPA zostało tymczasowo zablokowane przez administrację. W tym czasie dostęp do strefy klienta jest zawieszony. Aby uzyskać dodatkowe informacje, skontaktuj się z administracją INTEREUROPA za pośrednictwem oficjalnych kanałów kontaktu.", html: "Twoje konto INTEREUROPA zostało tymczasowo zablokowane przez administrację. W tym czasie dostęp do strefy klienta jest zawieszony. Aby uzyskać dodatkowe informacje, skontaktuj się z administracją INTEREUROPA za pośrednictwem oficjalnych kanałów kontaktu." },
    unblock: { subject: "Twoje konto INTEREUROPA zostało odblokowane", text: "Informujemy, że Twoje konto INTEREUROPA zostało pomyślnie odblokowane. Dostęp do strefy klienta jest ponownie dostępny. Możesz teraz zalogować się przy użyciu dotychczasowego adresu e-mail i hasła.", html: "Informujemy, że Twoje konto INTEREUROPA zostało pomyślnie odblokowane. Dostęp do strefy klienta jest ponownie dostępny. Możesz teraz zalogować się przy użyciu dotychczasowego adresu e-mail i hasła." }
  },
  es: {
    block: { subject: "Su cuenta INTEREUROPA ha sido bloqueada temporalmente", text: "La administración ha bloqueado temporalmente su cuenta INTEREUROPA. Durante este período, el acceso a su área de cliente queda suspendido. Para obtener más información, contacte con la administración de INTEREUROPA a través de los canales oficiales.", html: "La administración ha bloqueado temporalmente su cuenta INTEREUROPA. Durante este período, el acceso a su área de cliente queda suspendido. Para obtener más información, contacte con la administración de INTEREUROPA a través de los canales oficiales." },
    unblock: { subject: "Su cuenta INTEREUROPA ha sido desbloqueada", text: "Le informamos de que su cuenta INTEREUROPA se ha desbloqueado correctamente. El acceso a su área de cliente vuelve a estar disponible. Ya puede iniciar sesión con su dirección de correo electrónico y su contraseña habituales.", html: "Le informamos de que su cuenta INTEREUROPA se ha desbloqueado correctamente. El acceso a su área de cliente vuelve a estar disponible. Ya puede iniciar sesión con su dirección de correo electrónico y su contraseña habituales." }
  },
  it: {
    block: { subject: "Il suo account INTEREUROPA è stato temporaneamente bloccato", text: "L’amministrazione ha temporaneamente bloccato il suo account INTEREUROPA. Durante questo periodo, l’accesso alla sua area clienti è sospeso. Per ulteriori informazioni, contatti l’amministrazione INTEREUROPA tramite i canali ufficiali.", html: "L’amministrazione ha temporaneamente bloccato il suo account INTEREUROPA. Durante questo periodo, l’accesso alla sua area clienti è sospeso. Per ulteriori informazioni, contatti l’amministrazione INTEREUROPA tramite i canali ufficiali." },
    unblock: { subject: "Il suo account INTEREUROPA è stato sbloccato", text: "La informiamo che il suo account INTEREUROPA è stato sbloccato con successo. L’accesso alla sua area clienti è nuovamente disponibile. Ora può accedere utilizzando il suo consueto indirizzo e-mail e la sua password.", html: "La informiamo che il suo account INTEREUROPA è stato sbloccato con successo. L’accesso alla sua area clienti è nuovamente disponibile. Ora può accedere utilizzando il suo consueto indirizzo e-mail e la sua password." }
  },
  el: {
    block: { subject: "Ο λογαριασμός INTEREUROPA έχει αποκλειστεί προσωρινά", text: "Ο λογαριασμός σας INTEREUROPA αποκλείστηκε προσωρινά από τη διοίκηση. Κατά τη διάρκεια αυτής της περιόδου, η πρόσβαση στον χώρο πελάτη σας αναστέλλεται. Για περισσότερες πληροφορίες, επικοινωνήστε με τη διοίκηση INTEREUROPA μέσω των επίσημων καναλιών επικοινωνίας.", html: "Ο λογαριασμός σας INTEREUROPA αποκλείστηκε προσωρινά από τη διοίκηση. Κατά τη διάρκεια αυτής της περιόδου, η πρόσβαση στον χώρο πελάτη σας αναστέλλεται. Για περισσότερες πληροφορίες, επικοινωνήστε με τη διοίκηση INTEREUROPA μέσω των επίσημων καναλιών επικοινωνίας." },
    unblock: { subject: "Ο λογαριασμός INTEREUROPA ξεμπλοκαρίστηκε", text: "Σας ενημερώνουμε ότι ο λογαριασμός σας INTEREUROPA ξεμπλοκαρίστηκε με επιτυχία. Η πρόσβαση στον χώρο πελάτη σας είναι και πάλι διαθέσιμη. Μπορείτε πλέον να συνδεθείτε με τη συνηθισμένη διεύθυνση e-mail και τον κωδικό πρόσβασής σας.", html: "Σας ενημερώνουμε ότι ο λογαριασμός σας INTEREUROPA ξεμπλοκαρίστηκε με επιτυχία. Η πρόσβαση στον χώρο πελάτη σας είναι και πάλι διαθέσιμη. Μπορείτε πλέον να συνδεθείτε με τη συνηθισμένη διεύθυνση e-mail και τον κωδικό πρόσβασής σας." }
  },
  sk: {
    block: { subject: "Váš účet INTEREUROPA bol dočasne zablokovaný", text: "Administrácia dočasne zablokovala váš účet INTEREUROPA. Počas tohto obdobia je prístup do vašej klientskej zóny pozastavený. Ďalšie informácie získate kontaktovaním administrácie INTEREUROPA prostredníctvom oficiálnych kontaktných kanálov.", html: "Administrácia dočasne zablokovala váš účet INTEREUROPA. Počas tohto obdobia je prístup do vašej klientskej zóny pozastavený. Ďalšie informácie získate kontaktovaním administrácie INTEREUROPA prostredníctvom oficiálnych kontaktných kanálov." },
    unblock: { subject: "Váš účet INTEREUROPA bol odblokovaný", text: "Informujeme vás, že váš účet INTEREUROPA bol úspešne odblokovaný. Prístup do vašej klientskej zóny je opäť dostupný. Teraz sa môžete prihlásiť pomocou svojej obvyklej e-mailovej adresy a hesla.", html: "Informujeme vás, že váš účet INTEREUROPA bol úspešne odblokovaný. Prístup do vašej klientskej zóny je opäť dostupný. Teraz sa môžete prihlásiť pomocou svojej obvyklej e-mailovej adresy a hesla." }
  },
  hr: {
    block: { subject: "Vaš INTEREUROPA račun privremeno je blokiran", text: "Administracija je privremeno blokirala vaš INTEREUROPA račun. Tijekom tog razdoblja pristup vašem korisničkom području je obustavljen. Za dodatne informacije obratite se administraciji INTEREUROPA putem službenih kanala za kontakt.", html: "Administracija je privremeno blokirala vaš INTEREUROPA račun. Tijekom tog razdoblja pristup vašem korisničkom području je obustavljen. Za dodatne informacije obratite se administraciji INTEREUROPA putem službenih kanala za kontakt." },
    unblock: { subject: "Vaš INTEREUROPA račun je deblokiran", text: "Obavještavamo vas da je vaš INTEREUROPA račun uspješno deblokiran. Pristup vašem korisničkom području ponovno je dostupan. Sada se možete prijaviti svojom uobičajenom adresom e-pošte i lozinkom.", html: "Obavještavamo vas da je vaš INTEREUROPA račun uspješno deblokiran. Pristup vašem korisničkom području ponovno je dostupan. Sada se možete prijaviti svojom uobičajenom adresom e-pošte i lozinkom." }
  }
};

async function sendAccountStatusEmail(email: string, action: "block" | "unblock", language: string) {
  const apiKey = Deno.env.get("BREVO_API_KEY");
  const senderEmail = Deno.env.get("BREVO_SENDER_EMAIL");
  const senderName = Deno.env.get("BREVO_SENDER_NAME") || "INTEREUROPA";
  if (!apiKey || !senderEmail) throw new Error("Configuração Brevo incompleta.");
  const lang = Object.prototype.hasOwnProperty.call(accountStatusMessages, language) ? language : "pt";
  const message = accountStatusMessages[lang][action];
  const illustrationUrl = action === "block"
    ? "https://raw.githubusercontent.com/polskadrewno1/BancoWBD/main/assets/intereuropa-padlock-closed.svg"
    : "https://raw.githubusercontent.com/polskadrewno1/BancoWBD/main/assets/intereuropa-padlock-open.svg";
  const illustrationAlt = action === "block" ? "Cadenas fermé" : "Cadenas ouvert";
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "accept": "application/json", "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email }],
      subject: message.subject,
      textContent: message.text + "\n\nBANCO INTEREUROPA",
      htmlContent: "<div style='font-family:Arial,sans-serif;color:#1e293b;line-height:1.6;text-align:center'><h2 style='color:#12365e'>INTEREUROPA</h2><img src='" + illustrationUrl + "' alt='" + illustrationAlt + "' width='180' style='display:block;width:180px;max-width:70%;height:auto;margin:18px auto'><p style='text-align:left'>" + message.html + "</p><p><strong>BANCO INTEREUROPA</strong></p></div>"
    })
  });
  if (!response.ok) throw new Error("Falha no envio da notificação: " + (await response.text()).slice(0, 400));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const authHeader = req.headers.get("Authorization");

    if (!supabaseUrl || !anonKey || !serviceKey) {
      throw new Error("Configuração Supabase incompleta nas Edge Functions.");
    }
    if (!authHeader) throw new Error("Sessão não autorizada.");

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user: sessionUser }, error: authError } = await authClient.auth.getUser();
    if (authError || !sessionUser) return json({ error: "Sessão não autorizada." }, 401);

    const payload = await req.json();
    const action = payload?.action;

    if (action === "save_profile_documents") {
      const userId = sessionUser.id;
      const imageFields = [["front", payload?.front, "front.jpg"], ["back", payload?.back, "back.jpg"], ["selfie", payload?.selfie, "selfie.jpg"]] as const;
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const { data: existing, error: existingError } = await admin
        .from("intereuropa_profile_documents")
        .select("front_path,back_path,selfie_path")
        .eq("user_id", userId)
        .maybeSingle();
      if (existingError) throw existingError;
      const paths: Record<string, string | null> = {
        front: existing?.front_path || null,
        back: existing?.back_path || null,
        selfie: existing?.selfie_path || null
      };
      const supplied = imageFields.filter(([, encoded]) => encoded !== null && encoded !== undefined);
      if (!supplied.length) {
        if (paths.front && paths.back && paths.selfie) return json({ success: true, unchanged: true });
        return json({ error: "Para a primeira gravação, envie as três fotografias de identificação." }, 400);
      }
      const suppliedKeys = new Set(supplied.map(([key]) => key));
      if ((!paths.front && !suppliedKeys.has("front")) || (!paths.back && !suppliedKeys.has("back")) || (!paths.selfie && !suppliedKeys.has("selfie"))) {
        return json({ error: "Para a primeira gravação, envie as três fotografias de identificação." }, 400);
      }
      for (const [key, encoded, filename] of supplied) {
        if (typeof encoded !== "string" || encoded.length < 100 || encoded.length > 7_000_000) return json({ error: "Imagem inválida ou demasiado grande." }, 400);
        const binary = atob(encoded);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        if (bytes.length > 5 * 1024 * 1024 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return json({ error: "Formato de imagem inválido." }, 400);
        const path = userId + "/" + filename;
        const { error: uploadError } = await admin.storage.from("intereuropa-private-identity").upload(path, bytes, { contentType: "image/jpeg", upsert: true });
        if (uploadError) throw uploadError;
        paths[key] = path;
      }
      const now = new Date().toISOString();
      const { error: saveError } = await admin.from("intereuropa_profile_documents").upsert({
        user_id: userId, front_path: paths.front, back_path: paths.back, selfie_path: paths.selfie, submitted_at: now, updated_at: now
      }, { onConflict: "user_id" });
      if (saveError) throw saveError;
      return json({ success: true });
    }

    if (action === "save_profile_video") {
      const encoded = payload?.video;
      if (typeof encoded !== "string" || encoded.length < 100 || encoded.length > 28_000_000) return json({ error: "Vídeo inválido ou demasiado grande." }, 400);
      const binary = atob(encoded);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      if (bytes.length > 20 * 1024 * 1024) return json({ error: "O vídeo excede o limite permitido." }, 400);
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const folder = sessionUser.id;
      const bucket = admin.storage.from("intereuropa-private-identity");
      const { data: storedFiles, error: listError } = await bucket.list(folder, { limit: 100 });
      if (listError) throw listError;
      const storedNames = new Set((storedFiles || []).map((file: { name: string }) => file.name));
      const requiredPhotos = ["front.jpg", "back.jpg", "selfie.jpg"];
      if (!requiredPhotos.every((name) => storedNames.has(name))) {
        return json({ error: "As três fotografias de identificação não estão disponíveis no armazenamento. Reenvie primeiro as fotografias." }, 400);
      }
      const path = folder + "/selfie-video.webm";
      const { error: uploadError } = await bucket.upload(path, bytes, { contentType: "video/webm", upsert: true });
      if (uploadError) throw uploadError;
      const { data: existing, error: existingError } = await admin
        .from("intereuropa_profile_documents")
        .select("submitted_at")
        .eq("user_id", sessionUser.id)
        .maybeSingle();
      if (existingError) throw existingError;
      const now = new Date().toISOString();
      const { error: saveError } = await admin.from("intereuropa_profile_documents").upsert({
        user_id: sessionUser.id,
        front_path: folder + "/front.jpg",
        back_path: folder + "/back.jpg",
        selfie_path: folder + "/selfie.jpg",
        video_path: path,
        submitted_at: existing?.submitted_at || now,
        updated_at: now
      }, { onConflict: "user_id" });
      if (saveError) throw saveError;
      return json({ success: true });
    }

    if (action === "get_profile_media") {
      if (sessionUser.app_metadata?.role !== "admin") return json({ error: "Acesso reservado à administração." }, 403);
      const targetId = typeof payload?.user_id === "string" ? payload.user_id : "";
      const mediaKey = payload?.media;
      const columns: Record<string, string> = { front: "front_path", back: "back_path", selfie: "selfie_path", video: "video_path" };
      if (!targetId || !Object.prototype.hasOwnProperty.call(columns, mediaKey)) return json({ error: "Documento inválido." }, 400);
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const { data: row, error: rowError } = await admin.from("intereuropa_profile_documents").select("front_path,back_path,selfie_path,video_path").eq("user_id", targetId).maybeSingle();
      if (rowError) throw rowError;
      const path = row?.[columns[mediaKey]];
      if (!path || !path.startsWith(targetId + "/")) return json({ error: "Ficheiro não encontrado." }, 404);
      const { data: file, error: downloadError } = await admin.storage.from("intereuropa-private-identity").download(path);
      if (downloadError || !file) return json({ error: "Não foi possível ler o ficheiro." }, 404);
      return new Response(file, { status: 200, headers: { ...corsHeaders, "Content-Type": mediaKey === "video" ? "video/webm" : "image/jpeg", "Cache-Control": "private, no-store", "Content-Disposition": "inline" } });
    }

    if (action === "list_profile_documents") {
      if (sessionUser.app_metadata?.role !== "admin") return json({ error: "Acesso reservado à administração." }, 403);
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const { data: rows, error: rowsError } = await admin.from("intereuropa_profile_documents").select("user_id,front_path,back_path,selfie_path,video_path,submitted_at").order("submitted_at", { ascending: false }).limit(200);
      if (rowsError) throw rowsError;
      const documents = [];
      for (const row of rows || []) {
        const { data: userData } = await admin.auth.admin.getUserById(row.user_id);
        documents.push({ user_id: row.user_id, email: userData?.user?.email || "", submitted_at: row.submitted_at, video_available: Boolean(row.video_path) });
      }
      return json({ success: true, documents });
    }

    if (action === "get_transfer_timeline_status") {
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const { data: selfData, error: selfError } = await admin.auth.admin.getUserById(sessionUser.id);
      if (selfError || !selfData.user) return json({ error: "Cliente não encontrado." }, 404);
      return json({ success: true, authorized: selfData.user.app_metadata?.intereuropa_transfer_timeline_authorized === true });
    }

    if (action === "verify_transfer_demo_code") {
      const code = typeof payload?.code === "string" ? payload.code : "";
      if (!/^\d{6}$/.test(code)) return json({ error: "Código inválido." }, 400);
      const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const { data: selfData, error: selfError } = await admin.auth.admin.getUserById(sessionUser.id);
      if (selfError || !selfData.user) return json({ error: "Cliente não encontrado." }, 404);
      const meta = selfData.user.app_metadata || {};
      const savedHash = meta.intereuropa_transfer_demo_code_hash || "";
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
      const hash = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
      if (!savedHash || hash !== savedHash) return json({ error: "Código incorreto." }, 400);
      const nextMeta = { ...meta };
      delete nextMeta.intereuropa_transfer_demo_code_hash;
      delete nextMeta.intereuropa_transfer_demo_code_expires;
      const { error: consumeError } = await admin.auth.admin.updateUserById(sessionUser.id, { app_metadata: nextMeta });
      if (consumeError) throw consumeError;
      return json({ success: true, simulation_only: true });
    }

    if (sessionUser.app_metadata?.role !== "admin") return json({ error: "Acesso reservado à administração." }, 403);
    const adminUser = sessionUser;
    const user_id = payload?.user_id;

    if (typeof user_id !== "string" ||
        !["approve", "block", "unblock", "confirm_profile_review", "authorize_transfer_timeline", "send_transfer_demo_code", "delete_client_account"].includes(action)) {
      return json({ error: "Ação ou cliente inválido." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: targetData, error: targetError } =
      await admin.auth.admin.getUserById(user_id);

    if (targetError || !targetData.user) throw new Error("Cliente não encontrado.");
    const target = targetData.user;

    if (target.app_metadata?.role === "admin") {
      throw new Error("Não é permitido alterar uma conta de administração.");
    }

    if (action === "delete_client_account") {
      // Remove apenas os ficheiros da pasta privada correspondente ao UUID do cliente.
      const bucket = admin.storage.from("intereuropa-private-identity");
      const folder = user_id;
      let offset = 0;
      const pageSize = 100;
      const paths: string[] = [];
      while (true) {
        const { data: files, error: listError } = await bucket.list(folder, {
          limit: pageSize,
          offset,
          sortBy: { column: "name", order: "asc" }
        });
        if (listError) throw listError;
        const entries = files || [];
        for (const entry of entries) {
          if (entry.name && !entry.id) {
            throw new Error("Foi encontrada uma subpasta inesperada; a eliminação foi interrompida por segurança.");
          }
          if (entry.name) paths.push(folder + "/" + entry.name);
        }
        if (entries.length < pageSize) break;
        offset += entries.length;
      }
      for (let i = 0; i < paths.length; i += 100) {
        const { error: removeError } = await bucket.remove(paths.slice(i, i + 100));
        if (removeError) throw removeError;
      }
      const { error: deleteError } = await admin.auth.admin.deleteUser(user_id);
      if (deleteError) {
        throw new Error("Os ficheiros privados foram eliminados, mas a conta não pôde ser eliminada. " + deleteError.message);
      }
      return json({ success: true, account_deleted: true, identity_files_deleted: paths.length });
    }

    if (action === "confirm_profile_review") {
      if (typeof payload?.notification_id !== "string") {
        throw new Error("Notificação de perfil inválida.");
      }
      const { data: reviewNotification, error: reviewError } = await admin
        .from("intereuropa_notifications")
        .select("id")
        .eq("id", payload.notification_id)
        .eq("user_id", user_id)
        .eq("notification_type", "profile_verification_review")
        .maybeSingle();
      if (reviewError || !reviewNotification) {
        throw new Error("Notificação de perfil não encontrada.");
      }
      const { error: profileUpdateError } = await admin.auth.admin.updateUserById(user_id, {
        user_metadata: {
          ...(target.user_metadata || {}),
          profile_verification_admin_confirmed: true
        }
      });
      if (profileUpdateError) throw profileUpdateError;
      const { error: notificationUpdateError } = await admin
        .from("intereuropa_notifications")
        .update({ notification_type: "profile_verification_review_confirmed" })
        .eq("id", payload.notification_id)
        .eq("user_id", user_id);
      if (notificationUpdateError) throw notificationUpdateError;
      return json({ success: true, profile_review_confirmed: true });
    }

    const currentMeta = target.app_metadata || {};
    if (action === "authorize_transfer_timeline") {
      const { error: authorizationError } = await admin.auth.admin.updateUserById(user_id, {
        app_metadata: { ...currentMeta, intereuropa_transfer_timeline_authorized: true }
      });
      if (authorizationError) throw authorizationError;
      return json({ success: true, transfer_timeline_authorized: true });
    }
    if (action === "send_transfer_demo_code") {
      return json({ error: "O envio do código de demonstração por e-mail está desativado." }, 410);
    }
    const currentStatus = currentMeta.intereuropa_status || "active";

    // Não alterar por engano contas antigas nem os seus estados existentes.
    if (action === "approve" && currentStatus !== "pending") {
      throw new Error("Só é possível confirmar uma inscrição que esteja pendente.");
    }
    if (action === "unblock" && currentStatus !== "blocked") {
      throw new Error("Esta conta não está bloqueada.");
    }
    if (action === "block" && currentStatus === "blocked") {
      throw new Error("Esta conta já está bloqueada.");
    }

    const nextStatus = action === "block" ? "blocked" : "active";
    const banDuration = action === "block" ? "876000h" : "none";
    const nextMeta = { ...currentMeta, intereuropa_status: nextStatus };

    if (action === "block") {
      nextMeta.intereuropa_block_reason = "admin_manual";
      nextMeta.intereuropa_blocked_at = new Date().toISOString();
    }

    if (action === "unblock") {
      delete nextMeta.intereuropa_block_reason;
      delete nextMeta.intereuropa_blocked_at;
      const { error: resetAttemptsError } = await admin.rpc(
        "reset_intereuropa_login_failures",
        { p_user_id: user_id }
      );
      if (resetAttemptsError) throw resetAttemptsError;
    }

    const { error: updateError } = await admin.auth.admin.updateUserById(user_id, {
      app_metadata: nextMeta,
      ban_duration: banDuration,
    });
    if (updateError) throw updateError;

    if (action === "approve") {
      try {
        await sendApprovalEmail(
          target.email || "",
          target.user_metadata?.full_name || target.user_metadata?.name || "",
          target.user_metadata?.language || "pt"
        );
      } catch (emailError) {
        // Reverter a aprovação se o e-mail obrigatório não puder ser enviado.
        const { error: rollbackError } = await admin.auth.admin.updateUserById(user_id, {
          app_metadata: { ...currentMeta, intereuropa_status: currentStatus },
          ban_duration: "none",
        });
        if (rollbackError) {
          throw new Error(
            "O e-mail falhou e não foi possível reverter o estado da conta. Contacte o suporte técnico imediatamente. " +
            (emailError instanceof Error ? emailError.message : "")
          );
        }
        throw emailError;
      }
    }

    let statusEmailSent = false;
    let statusEmailError = "";
    if (action === "block" || action === "unblock") {
      try {
        if (!target.email) throw new Error("O cliente não tem um endereço de e-mail.");
        await sendAccountStatusEmail(
          target.email,
          action,
          target.user_metadata?.language || "pt"
        );
        statusEmailSent = true;
      } catch (emailError) {
        statusEmailError = emailError instanceof Error ? emailError.message : "Falha no envio.";
      }
    }

    return json({
      success: true,
      status: nextStatus,
      email_sent: action === "approve" || statusEmailSent,
      ...(action === "block" || action === "unblock" ? { notification_error: statusEmailError || null } : {}),
    });
  } catch (error) {
    return json({
      error: error instanceof Error ? error.message : "Erro interno.",
    }, 400);
  }
});
