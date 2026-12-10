import { Webhook } from "https://esm.sh/standardwebhooks@1.0.0";

const PROJECT_REF = "mzrxzuwtndegpwcbkwhj";
const LANGUAGES = ["pt","fr","en","de","pl","es","it","el","sk","hr"] as const;
type Lang = typeof LANGUAGES[number];

const COPY: Record<Lang, {
  brand: string; regards: string;
  subjects: Record<string,string>;
  messages: Record<string,string>;
  confirm: string; reset: string; code: string; ignore: string;
}> = {
  pt: { brand:"INTEREUROPA — Soluções Financeiras", regards:"Com os melhores cumprimentos", confirm:"Confirmar endereço de e-mail", reset:"Redefinir palavra-passe", code:"O seu código de verificação é", ignore:"Se não solicitou esta operação, ignore este e-mail.",
    subjects:{signup:"Confirme o seu endereço de e-mail",invite:"Convite para a INTEREUROPA",magiclink:"Aceder à sua conta INTEREUROPA",recovery:"Redefinir a sua palavra-passe",email_change:"Confirmar alteração do endereço de e-mail",email:"Confirmar o seu endereço de e-mail",reauthentication:"Código de verificação INTEREUROPA",password_changed_notification:"A sua palavra-passe foi alterada",email_changed_notification:"O seu endereço de e-mail foi alterado",phone_changed_notification:"O seu número de telefone foi alterado",identity_linked_notification:"Uma identidade foi associada à sua conta",identity_unlinked_notification:"Uma identidade foi removida da sua conta",mfa_factor_enrolled_notification:"Foi ativada uma verificação adicional",mfa_factor_unenrolled_notification:"Foi removida uma verificação adicional"},
    messages:{signup:"A sua inscrição foi registada. Confirme o seu endereço de e-mail para continuar.",invite:"Foi convidado a aceder à INTEREUROPA.",magiclink:"Utilize o botão abaixo para aceder à sua conta.",recovery:"Recebemos um pedido para redefinir a palavra-passe da sua conta.",email_change:"Foi solicitado um alteração do endereço de e-mail associado à sua conta.",email:"Confirme o seu endereço de e-mail.",reauthentication:"Utilize o código abaixo para confirmar a sua identidade.",password_changed_notification:"A palavra-passe da sua conta foi alterada.",email_changed_notification:"O endereço de e-mail da sua conta foi alterado.",phone_changed_notification:"O número de telefone associado à sua conta foi alterado.",identity_linked_notification:"Uma identidade externa foi associada à sua conta.",identity_unlinked_notification:"Uma identidade externa foi removida da sua conta.",mfa_factor_enrolled_notification:"Foi ativado um novo método de verificação em duas etapas.",mfa_factor_unenrolled_notification:"Um método de verificação em duas etapas foi removido."},
    confirm:"Confirmar",reset:"Redefinir palavra-passe",code:"Código",ignore:"Se não reconhece esta operação, contacte a administração." },
  fr: { brand:"INTEREUROPA — Solutions financières", regards:"Cordialement", confirm:"Confirmer l’adresse e-mail", reset:"Réinitialiser le mot de passe", code:"Votre code de vérification est", ignore:"Si vous n’avez pas demandé cette opération, ignorez cet e-mail.",
    subjects:{signup:"Confirmez votre adresse e-mail",invite:"Invitation à rejoindre INTEREUROPA",magiclink:"Accéder à votre compte INTEREUROPA",recovery:"Réinitialiser votre mot de passe",email_change:"Confirmer le changement d’adresse e-mail",email:"Confirmez votre adresse e-mail",reauthentication:"Code de vérification INTEREUROPA",password_changed_notification:"Votre mot de passe a été modifié",email_changed_notification:"Votre adresse e-mail a été modifiée",phone_changed_notification:"Votre numéro de téléphone a été modifié",identity_linked_notification:"Une identité a été associée à votre compte",identity_unlinked_notification:"Une identité a été dissociée de votre compte",mfa_factor_enrolled_notification:"Une vérification supplémentaire a été activée",mfa_factor_unenrolled_notification:"Une vérification supplémentaire a été désactivée"},
    messages:{signup:"Votre inscription a été enregistrée. Confirmez votre adresse e-mail pour continuer.",invite:"Vous avez été invité à accéder à INTEREUROPA.",magiclink:"Utilisez le bouton ci-dessous pour accéder à votre compte.",recovery:"Nous avons reçu une demande de réinitialisation du mot de passe de votre compte.",email_change:"Une modification de l’adresse e-mail associée à votre compte a été demandée.",email:"Confirmez votre adresse e-mail.",reauthentication:"Utilisez le code ci-dessous pour confirmer votre identité.",password_changed_notification:"Le mot de passe de votre compte a été modifié.",email_changed_notification:"L’adresse e-mail de votre compte a été modifiée.",phone_changed_notification:"Le numéro de téléphone associé à votre compte a été modifié.",identity_linked_notification:"Une identité externe a été associée à votre compte.",identity_unlinked_notification:"Une identité externe a été dissociée de votre compte.",mfa_factor_enrolled_notification:"Une nouvelle méthode de vérification en deux étapes a été activée.",mfa_factor_unenrolled_notification:"Une méthode de vérification en deux étapes a été supprimée."},
    confirm:"Confirmer",reset:"Réinitialiser le mot de passe",code:"Code",ignore:"Si vous n’êtes pas à l’origine de cette opération, contactez l’administration." },
  en: { brand:"INTEREUROPA — Financial Solutions", regards:"Kind regards", confirm:"Confirm email address", reset:"Reset password", code:"Your verification code is", ignore:"If you did not request this operation, ignore this email.",
    subjects:{signup:"Confirm your email address",invite:"Invitation to INTEREUROPA",magiclink:"Sign in to your INTEREUROPA account",recovery:"Reset your password",email_change:"Confirm email address change",email:"Confirm your email address",reauthentication:"INTEREUROPA verification code",password_changed_notification:"Your password was changed",email_changed_notification:"Your email address was changed",phone_changed_notification:"Your phone number was changed",identity_linked_notification:"An identity was linked to your account",identity_unlinked_notification:"An identity was unlinked from your account",mfa_factor_enrolled_notification:"Additional verification was enabled",mfa_factor_unenrolled_notification:"Additional verification was disabled"},
    messages:{signup:"Your registration has been received. Confirm your email address to continue.",invite:"You have been invited to access INTEREUROPA.",magiclink:"Use the button below to access your account.",recovery:"We received a request to reset your account password.",email_change:"A change to the email address associated with your account was requested.",email:"Please confirm your email address.",reauthentication:"Use the code below to verify your identity.",password_changed_notification:"Your account password was changed.",email_changed_notification:"Your account email address was changed.",phone_changed_notification:"The phone number associated with your account was changed.",identity_linked_notification:"An external identity was linked to your account.",identity_unlinked_notification:"An external identity was unlinked from your account.",mfa_factor_enrolled_notification:"A new two-factor verification method was enabled.",mfa_factor_unenrolled_notification:"A two-factor verification method was removed."},
    confirm:"Confirm",reset:"Reset password",code:"Code",ignore:"If you do not recognize this operation, contact the administration." },
  de: { brand:"INTEREUROPA — Finanzlösungen", regards:"Mit freundlichen Grüßen", confirm:"E-Mail-Adresse bestätigen", reset:"Passwort zurücksetzen", code:"Ihr Bestätigungscode lautet", ignore:"Wenn Sie diesen Vorgang nicht angefordert haben, ignorieren Sie diese E-Mail.",
    subjects:{signup:"Bestätigen Sie Ihre E-Mail-Adresse",invite:"Einladung zu INTEREUROPA",magiclink:"Bei Ihrem INTEREUROPA-Konto anmelden",recovery:"Passwort zurücksetzen",email_change:"Änderung der E-Mail-Adresse bestätigen",email:"E-Mail-Adresse bestätigen",reauthentication:"INTEREUROPA-Bestätigungscode",password_changed_notification:"Ihr Passwort wurde geändert",email_changed_notification:"Ihre E-Mail-Adresse wurde geändert",phone_changed_notification:"Ihre Telefonnummer wurde geändert",identity_linked_notification:"Eine Identität wurde mit Ihrem Konto verknüpft",identity_unlinked_notification:"Eine Identität wurde von Ihrem Konto getrennt",mfa_factor_enrolled_notification:"Zusätzliche Überprüfung aktiviert",mfa_factor_unenrolled_notification:"Zusätzliche Überprüfung deaktiviert"},
    messages:{signup:"Ihre Registrierung wurde empfangen. Bestätigen Sie Ihre E-Mail-Adresse, um fortzufahren.",invite:"Sie wurden eingeladen, auf INTEREUROPA zuzugreifen.",magiclink:"Verwenden Sie die Schaltfläche unten, um auf Ihr Konto zuzugreifen.",recovery:"Wir haben eine Anfrage zum Zurücksetzen Ihres Passworts erhalten.",email_change:"Eine Änderung der mit Ihrem Konto verbundenen E-Mail-Adresse wurde angefordert.",email:"Bitte bestätigen Sie Ihre E-Mail-Adresse.",reauthentication:"Verwenden Sie den folgenden Code, um Ihre Identität zu bestätigen.",password_changed_notification:"Das Passwort Ihres Kontos wurde geändert.",email_changed_notification:"Die E-Mail-Adresse Ihres Kontos wurde geändert.",phone_changed_notification:"Die mit Ihrem Konto verbundene Telefonnummer wurde geändert.",identity_linked_notification:"Eine externe Identität wurde mit Ihrem Konto verknüpft.",identity_unlinked_notification:"Eine externe Identität wurde von Ihrem Konto getrennt.",mfa_factor_enrolled_notification:"Eine neue Zwei-Faktor-Methode wurde aktiviert.",mfa_factor_unenrolled_notification:"Eine Zwei-Faktor-Methode wurde entfernt."},
    confirm:"Bestätigen",reset:"Passwort zurücksetzen",code:"Code",ignore:"Wenn Sie diesen Vorgang nicht erkennen, wenden Sie sich an die Verwaltung." },
  pl: { brand:"INTEREUROPA — Rozwiązania finansowe", regards:"Z poważaniem", confirm:"Potwierdź adres e-mail", reset:"Zresetuj hasło", code:"Twój kod weryfikacyjny to", ignore:"Jeśli nie zlecono tej operacji, zignoruj tę wiadomość.",
    subjects:{signup:"Potwierdź swój adres e-mail",invite:"Zaproszenie do INTEREUROPA",magiclink:"Zaloguj się do INTEREUROPA",recovery:"Zresetuj hasło",email_change:"Potwierdź zmianę adresu e-mail",email:"Potwierdź adres e-mail",reauthentication:"Kod weryfikacyjny INTEREUROPA",password_changed_notification:"Hasło zostało zmienione",email_changed_notification:"Adres e-mail został zmieniony",phone_changed_notification:"Numer telefonu został zmieniony",identity_linked_notification:"Tożsamość została połączona z kontem",identity_unlinked_notification:"Tożsamość została odłączona od konta",mfa_factor_enrolled_notification:"Włączono dodatkową weryfikację",mfa_factor_unenrolled_notification:"Wyłączono dodatkową weryfikację"},
    messages:{signup:"Otrzymaliśmy Twoją rejestrację. Potwierdź adres e-mail, aby kontynuować.",invite:"Otrzymałeś zaproszenie do INTEREUROPA.",magiclink:"Użyj przycisku poniżej, aby uzyskać dostęp do konta.",recovery:"Otrzymaliśmy prośbę o zresetowanie hasła do konta.",email_change:"Poproszono o zmianę adresu e-mail powiązanego z kontem.",email:"Potwierdź swój adres e-mail.",reauthentication:"Użyj poniższego kodu, aby potwierdzić swoją tożsamość.",password_changed_notification:"Hasło do konta zostało zmienione.",email_changed_notification:"Adres e-mail konta został zmieniony.",phone_changed_notification:"Numer telefonu powiązany z kontem został zmieniony.",identity_linked_notification:"Zewnętrzna tożsamość została połączona z kontem.",identity_unlinked_notification:"Zewnętrzna tożsamość została odłączona od konta.",mfa_factor_enrolled_notification:"Włączono nową metodę weryfikacji dwuetapowej.",mfa_factor_unenrolled_notification:"Usunięto metodę weryfikacji dwuetapowej."},
    confirm:"Potwierdź",reset:"Zresetuj hasło",code:"Kod",ignore:"Jeśli nie rozpoznajesz tej operacji, skontaktuj się z administracją." },
  es: { brand:"INTEREUROPA — Soluciones financieras", regards:"Atentamente", confirm:"Confirmar dirección de correo", reset:"Restablecer contraseña", code:"Su código de verificación es", ignore:"Si no solicitó esta operación, ignore este correo.",
    subjects:{signup:"Confirme su dirección de correo",invite:"Invitación a INTEREUROPA",magiclink:"Acceda a su cuenta INTEREUROPA",recovery:"Restablecer contraseña",email_change:"Confirmar cambio de correo",email:"Confirme su dirección de correo",reauthentication:"Código de verificación INTEREUROPA",password_changed_notification:"Su contraseña ha sido modificada",email_changed_notification:"Su correo electrónico ha sido modificado",phone_changed_notification:"Su teléfono ha sido modificado",identity_linked_notification:"Se vinculó una identidad a su cuenta",identity_unlinked_notification:"Se desvinculó una identidad de su cuenta",mfa_factor_enrolled_notification:"Se activó una verificación adicional",mfa_factor_unenrolled_notification:"Se desactivó una verificación adicional"},
    messages:{signup:"Hemos recibido su inscripción. Confirme su correo electrónico para continuar.",invite:"Ha recibido una invitación para acceder a INTEREUROPA.",magiclink:"Utilice el botón siguiente para acceder a su cuenta.",recovery:"Hemos recibido una solicitud para restablecer la contraseña de su cuenta.",email_change:"Se ha solicitado un cambio de la dirección de correo asociada a su cuenta.",email:"Confirme su dirección de correo electrónico.",reauthentication:"Utilice el código siguiente para verificar su identidad.",password_changed_notification:"Se ha modificado la contraseña de su cuenta.",email_changed_notification:"Se ha modificado el correo electrónico de su cuenta.",phone_changed_notification:"Se ha modificado el teléfono asociado a su cuenta.",identity_linked_notification:"Se ha vinculado una identidad externa a su cuenta.",identity_unlinked_notification:"Se ha desvinculado una identidad externa de su cuenta.",mfa_factor_enrolled_notification:"Se ha activado un nuevo método de verificación en dos pasos.",mfa_factor_unenrolled_notification:"Se ha eliminado un método de verificación en dos pasos."},
    confirm:"Confirmar",reset:"Restablecer contraseña",code:"Código",ignore:"Si no reconoce esta operación, contacte con la administración." },
  it: { brand:"INTEREUROPA — Soluzioni finanziarie", regards:"Cordiali saluti", confirm:"Conferma indirizzo e-mail", reset:"Reimposta password", code:"Il suo codice di verifica è", ignore:"Se non ha richiesto questa operazione, ignori questa e-mail.",
    subjects:{signup:"Confermi il suo indirizzo e-mail",invite:"Invito a INTEREUROPA",magiclink:"Acceda al suo account INTEREUROPA",recovery:"Reimposta la password",email_change:"Conferma la modifica dell’e-mail",email:"Confermi il suo indirizzo e-mail",reauthentication:"Codice di verifica INTEREUROPA",password_changed_notification:"La password è stata modificata",email_changed_notification:"L’indirizzo e-mail è stato modificato",phone_changed_notification:"Il numero di telefono è stato modificato",identity_linked_notification:"Un’identità è stata collegata al suo account",identity_unlinked_notification:"Un’identità è stata scollegata dal suo account",mfa_factor_enrolled_notification:"È stata attivata una verifica aggiuntiva",mfa_factor_unenrolled_notification:"È stata disattivata una verifica aggiuntiva"},
    messages:{signup:"Abbiamo ricevuto la sua registrazione. Confermi l’indirizzo e-mail per continuare.",invite:"Ha ricevuto un invito ad accedere a INTEREUROPA.",magiclink:"Utilizzi il pulsante seguente per accedere al suo account.",recovery:"Abbiamo ricevuto una richiesta per reimpostare la password del suo account.",email_change:"È stata richiesta una modifica dell’indirizzo e-mail associato al suo account.",email:"Confermi il suo indirizzo e-mail.",reauthentication:"Utilizzi il codice seguente per verificare la sua identità.",password_changed_notification:"La password del suo account è stata modificata.",email_changed_notification:"L’indirizzo e-mail del suo account è stato modificato.",phone_changed_notification:"Il numero di telefono associato al suo account è stato modificato.",identity_linked_notification:"Un’identità esterna è stata collegata al suo account.",identity_unlinked_notification:"Un’identità esterna è stata scollegata dal suo account.",mfa_factor_enrolled_notification:"È stato attivato un nuovo metodo di verifica in due passaggi.",mfa_factor_unenrolled_notification:"È stato rimosso un metodo di verifica in due passaggi."},
    confirm:"Conferma",reset:"Reimposta password",code:"Codice",ignore:"Se non riconosce questa operazione, contatti l’amministrazione." },
  el: { brand:"INTEREUROPA — Χρηματοοικονομικές λύσεις", regards:"Με εκτίμηση", confirm:"Επιβεβαίωση διεύθυνσης e-mail", reset:"Επαναφορά κωδικού πρόσβασης", code:"Ο κωδικός επαλήθευσής σας είναι", ignore:"Εάν δεν ζητήσατε αυτήν την ενέργεια, αγνοήστε αυτό το e-mail.",
    subjects:{signup:"Επιβεβαιώστε τη διεύθυνση e-mail σας",invite:"Πρόσκληση στην INTEREUROPA",magiclink:"Σύνδεση στον λογαριασμό INTEREUROPA",recovery:"Επαναφορά κωδικού πρόσβασης",email_change:"Επιβεβαίωση αλλαγής e-mail",email:"Επιβεβαιώστε τη διεύθυνση e-mail σας",reauthentication:"Κωδικός επαλήθευσης INTEREUROPA",password_changed_notification:"Ο κωδικός πρόσβασής σας άλλαξε",email_changed_notification:"Η διεύθυνση e-mail σας άλλαξε",phone_changed_notification:"Ο αριθμός τηλεφώνου σας άλλαξε",identity_linked_notification:"Μια ταυτότητα συνδέθηκε με τον λογαριασμό σας",identity_unlinked_notification:"Μια ταυτότητα αποσυνδέθηκε από τον λογαριασμό σας",mfa_factor_enrolled_notification:"Ενεργοποιήθηκε πρόσθετη επαλήθευση",mfa_factor_unenrolled_notification:"Απενεργοποιήθηκε πρόσθετη επαλήθευση"},
    messages:{signup:"Λάβαμε την εγγραφή σας. Επιβεβαιώστε τη διεύθυνση e-mail για να συνεχίσετε.",invite:"Έχετε προσκληθεί να αποκτήσετε πρόσβαση στην INTEREUROPA.",magiclink:"Χρησιμοποιήστε το παρακάτω κουμπί για πρόσβαση στον λογαριασμό σας.",recovery:"Λάβαμε αίτημα επαναφοράς του κωδικού πρόσβασης του λογαριασμού σας.",email_change:"Ζητήθηκε αλλαγή της διεύθυνσης e-mail που είναι συνδεδεμένη με τον λογαριασμό σας.",email:"Επιβεβαιώστε τη διεύθυνση e-mail σας.",reauthentication:"Χρησιμοποιήστε τον παρακάτω κωδικό για να επιβεβαιώσετε την ταυτότητά σας.",password_changed_notification:"Ο κωδικός πρόσβασης του λογαριασμού σας άλλαξε.",email_changed_notification:"Η διεύθυνση e-mail του λογαριασμού σας άλλαξε.",phone_changed_notification:"Ο αριθμός τηλεφώνου που συνδέεται με τον λογαριασμό σας άλλαξε.",identity_linked_notification:"Μια εξωτερική ταυτότητα συνδέθηκε με τον λογαριασμό σας.",identity_unlinked_notification:"Μια εξωτερική ταυτότητα αποσυνδέθηκε από τον λογαριασμό σας.",mfa_factor_enrolled_notification:"Ενεργοποιήθηκε νέα μέθοδος επαλήθευσης δύο παραγόντων.",mfa_factor_unenrolled_notification:"Καταργήθηκε μέθοδος επαλήθευσης δύο παραγόντων."},
    confirm:"Επιβεβαίωση",reset:"Επαναφορά κωδικού",code:"Κωδικός",ignore:"Εάν δεν αναγνωρίζετε αυτήν την ενέργεια, επικοινωνήστε με τη διοίκηση." },
  sk: { brand:"INTEREUROPA — Finančné riešenia", regards:"S pozdravom", confirm:"Potvrdiť e-mailovú adresu", reset:"Obnoviť heslo", code:"Váš overovací kód je", ignore:"Ak ste o túto operáciu nepožiadali, ignorujte tento e-mail.",
    subjects:{signup:"Potvrďte svoju e-mailovú adresu",invite:"Pozvánka do INTEREUROPA",magiclink:"Prihlásenie do účtu INTEREUROPA",recovery:"Obnovenie hesla",email_change:"Potvrdenie zmeny e-mailovej adresy",email:"Potvrďte svoju e-mailovú adresu",reauthentication:"Overovací kód INTEREUROPA",password_changed_notification:"Vaše heslo bolo zmenené",email_changed_notification:"Vaša e-mailová adresa bola zmenená",phone_changed_notification:"Vaše telefónne číslo bolo zmenené",identity_linked_notification:"K vášmu účtu bola pripojená identita",identity_unlinked_notification:"Identita bola odpojená od vášho účtu",mfa_factor_enrolled_notification:"Bolo aktivované dodatočné overenie",mfa_factor_unenrolled_notification:"Dodatočné overenie bolo deaktivované"},
    messages:{signup:"Vaša registrácia bola prijatá. Pokračujte potvrdením e-mailovej adresy.",invite:"Dostali ste pozvánku na prístup do INTEREUROPA.",magiclink:"Na prístup k účtu použite tlačidlo nižšie.",recovery:"Dostali sme žiadosť o obnovenie hesla k vášmu účtu.",email_change:"Bola vyžiadaná zmena e-mailovej adresy priradenej k vášmu účtu.",email:"Potvrďte svoju e-mailovú adresu.",reauthentication:"Na overenie svojej identity použite nižšie uvedený kód.",password_changed_notification:"Heslo vášho účtu bolo zmenené.",email_changed_notification:"E-mailová adresa vášho účtu bola zmenená.",phone_changed_notification:"Telefónne číslo priradené k vášmu účtu bolo zmenené.",identity_linked_notification:"K vášmu účtu bola pripojená externá identita.",identity_unlinked_notification:"Externá identita bola odpojená od vášho účtu.",mfa_factor_enrolled_notification:"Bola aktivovaná nová metóda dvojfaktorového overenia.",mfa_factor_unenrolled_notification:"Metóda dvojfaktorového overenia bola odstránená."},
    confirm:"Potvrdiť",reset:"Obnoviť heslo",code:"Kód",ignore:"Ak túto operáciu nepoznáte, kontaktujte administráciu." },
  hr: { brand:"INTEREUROPA — Financijska rješenja", regards:"Srdačan pozdrav", confirm:"Potvrdite adresu e-pošte", reset:"Poništite lozinku", code:"Vaš kontrolni kod je", ignore:"Ako niste zatražili ovu radnju, zanemarite ovu poruku.",
    subjects:{signup:"Potvrdite svoju adresu e-pošte",invite:"Poziv u INTEREUROPA",magiclink:"Prijava na INTEREUROPA račun",recovery:"Poništavanje lozinke",email_change:"Potvrdite promjenu adrese e-pošte",email:"Potvrdite svoju adresu e-pošte",reauthentication:"INTEREUROPA kontrolni kod",password_changed_notification:"Vaša lozinka je promijenjena",email_changed_notification:"Vaša adresa e-pošte je promijenjena",phone_changed_notification:"Vaš telefonski broj je promijenjen",identity_linked_notification:"Identitet je povezan s vašim računom",identity_unlinked_notification:"Identitet je uklonjen s vašeg računa",mfa_factor_enrolled_notification:"Dodatna provjera je omogućena",mfa_factor_unenrolled_notification:"Dodatna provjera je onemogućena"},
    messages:{signup:"Vaša prijava je zaprimljena. Potvrdite adresu e-pošte za nastavak.",invite:"Pozvani ste pristupiti INTEREUROPA.",magiclink:"Upotrijebite gumb u nastavku za pristup računu.",recovery:"Zaprimili smo zahtjev za poništavanje lozinke vašeg računa.",email_change:"Zatražena je promjena adrese e-pošte povezane s vašim računom.",email:"Potvrdite svoju adresu e-pošte.",reauthentication:"Upotrijebite kod u nastavku za potvrdu identiteta.",password_changed_notification:"Lozinka vašeg računa je promijenjena.",email_changed_notification:"Adresa e-pošte vašeg računa je promijenjena.",phone_changed_notification:"Telefonski broj povezan s vašim računom je promijenjen.",identity_linked_notification:"Vanjski identitet povezan je s vašim računom.",identity_unlinked_notification:"Vanjski identitet uklonjen je s vašeg računa.",mfa_factor_enrolled_notification:"Omogućena je nova metoda provjere u dva koraka.",mfa_factor_unenrolled_notification:"Uklonjena je metoda provjere u dva koraka."},
    confirm:"Potvrdi",reset:"Poništi lozinku",code:"Kod",ignore:"Ako ne prepoznajete ovu radnju, obratite se administraciji." }
};

const SIGNUP_LINK_LABEL: Record<Lang,string> = {
  pt:"Confirmar o meu endereço de e-mail",
  fr:"Confirmer mon adresse e-mail",
  en:"Confirm my email address",
  de:"Meine E-Mail-Adresse bestätigen",
  pl:"Potwierdź mój adres e-mail",
  es:"Confirmar mi dirección de correo electrónico",
  it:"Conferma il mio indirizzo e-mail",
  el:"Επιβεβαίωση της διεύθυνσης e-mail μου",
  sk:"Potvrdiť moju e-mailovú adresu",
  hr:"Potvrdite moju adresu e-pošte"
};
const SIGNUP_MESSAGE: Record<Lang,string> = {
  pt:"Clique no link abaixo para confirmar este endereço de e-mail e concluir a criação da sua conta INTEREUROPA.",
  fr:"Cliquez sur le lien ci-dessous pour confirmer cette adresse e-mail et terminer la création de votre compte INTEREUROPA.",
  en:"Click the link below to confirm this email address and complete the creation of your INTEREUROPA account.",
  de:"Klicken Sie auf den untenstehenden Link, um diese E-Mail-Adresse zu bestätigen und die Erstellung Ihres INTEREUROPA-Kontos abzuschließen.",
  pl:"Kliknij poniższy link, aby potwierdzić ten adres e-mail i zakończyć tworzenie konta INTEREUROPA.",
  es:"Haga clic en el enlace siguiente para confirmar esta dirección de correo electrónico y finalizar la creación de su cuenta INTEREUROPA.",
  it:"Fai clic sul link qui sotto per confermare questo indirizzo e-mail e completare la creazione del tuo account INTEREUROPA.",
  el:"Κάντε κλικ στον παρακάτω σύνδεσμο για να επιβεβαιώσετε αυτή τη διεύθυνση e-mail και να ολοκληρώσετε τη δημιουργία του λογαριασμού σας INTEREUROPA.",
  sk:"Kliknutím na odkaz nižšie potvrďte túto e-mailovú adresu a dokončite vytvorenie účtu INTEREUROPA.",
  hr:"Kliknite poveznicu u nastavku kako biste potvrdili ovu adresu e-pošte i dovršili izradu INTEREUROPA računa."
};

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c] as string));
const allowedActions = new Set(["signup","invite","magiclink","recovery","email_change","email","reauthentication","password_changed_notification","email_changed_notification","phone_changed_notification","identity_linked_notification","identity_unlinked_notification","mfa_factor_enrolled_notification","mfa_factor_unenrolled_notification"]);

function verifyUrl(tokenHash: string, action: string, redirectTo: string) {
  const params = new URLSearchParams({ token: tokenHash, type: action, redirect_to: redirectTo });
  return `https://${PROJECT_REF}.supabase.co/auth/v1/verify?${params.toString()}`;
}

async function send(to: string, subject: string, html: string, text: string) {
  const apiKey = Deno.env.get("BREVO_API_KEY");
  const senderEmail = Deno.env.get("BREVO_SENDER_EMAIL");
  const senderName = Deno.env.get("BREVO_SENDER_NAME") || "INTEREUROPA";
  if (!apiKey || !senderEmail) throw new Error("Brevo email configuration is missing.");
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { accept: "application/json", "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify({ sender:{name:senderName,email:senderEmail}, to:[{email:to}], subject, htmlContent:html, textContent:text })
  });
  if (!response.ok) throw new Error("Brevo rejected the email: " + (await response.text()).slice(0,350));
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response(JSON.stringify({error:"Method not allowed"}), {status:405,headers:{"Content-Type":"application/json"}});
  let diagnosticStage = "read_request";
  try {
    const payload = await req.text();
    diagnosticStage = "load_hook_secret";
    const secret = Deno.env.get("SEND_EMAIL_HOOK_SECRET");
    if (!secret) throw new Error("SEND_EMAIL_HOOK_SECRET is not configured.");
    const webhook = new Webhook(secret.replace(/^v1,whsec_/, ""));
    diagnosticStage = "verify_webhook_signature";
    const event = webhook.verify(payload, Object.fromEntries(req.headers)) as {
      user: { email?: string; new_email?: string; user_metadata?: { language?: string }; app_metadata?: { language?: string } };
      email_data: { token?:string; token_hash?:string; redirect_to?:string; email_action_type?:string; token_new?:string; token_hash_new?:string; site_url?:string; old_email?:string };
    };
    diagnosticStage = "validate_event";
    const { user, email_data } = event;
    const action = email_data.email_action_type || "";
    if (!allowedActions.has(action)) throw new Error("Unsupported authentication email action.");
    const token = email_data.token || "";
    const redirect = email_data.redirect_to || email_data.site_url || "";
    const redirectLanguage = (() => {
      try {
        return new URL(redirect).searchParams.get("lang") || "";
      } catch {
        return "";
      }
    })();
    const preferredLanguage = redirectLanguage || user.user_metadata?.language || user.app_metadata?.language || "pt";
    const language = LANGUAGES.includes(preferredLanguage as Lang) ? preferredLanguage as Lang : "pt";
    const copy = COPY[language];
    const subject = copy.subjects[action] || copy.subjects.signup;
    const message = action === "signup" ? SIGNUP_MESSAGE[language] : (copy.messages[action] || copy.messages.signup);
    const htmlLink = (url:string,label:string) => `<p style="text-align:center;margin:24px"><a href="${escapeHtml(url)}" style="background:#123b70;color:#fff;padding:12px 22px;text-decoration:none;border-radius:5px;display:inline-block">${escapeHtml(label)}</a></p>`;
    const htmlFor = (url?:string, label?:string) => `<div style="font-family:Arial,sans-serif;color:#1e293b;line-height:1.6;max-width:600px;margin:auto"><h2 style="color:#12365e">INTEREUROPA</h2><p>${escapeHtml(message)}</p>${token && action === "reauthentication" ? `<p style="font-size:24px;font-weight:bold;letter-spacing:4px">${escapeHtml(token)}</p>` : ""}${url ? htmlLink(url,label || copy.confirm) : ""}<p>${escapeHtml(copy.ignore)}</p><p>${escapeHtml(copy.regards)}<br><strong>${escapeHtml(copy.brand)}</strong></p></div>`;
    const textFor = (url?:string) => [message, action === "reauthentication" && token ? copy.code + ": " + token : "", url || "", copy.ignore, copy.regards, copy.brand].filter(Boolean).join("\n\n");

    if (action === "email_change") {
      diagnosticStage = "send_email";
      // Supabase documents reversed token/hash pairing for secure email changes.
      const currentHash = email_data.token_hash_new || "";
      const newHash = email_data.token_hash || "";
      const currentToken = email_data.token || "";
      const newToken = email_data.token_new || "";
      const currentEmail = user.email || "";
      const newEmail = user.new_email || "";
      if (currentEmail && currentHash) {
        const url = verifyUrl(currentHash, action, redirect);
        await send(currentEmail, subject, htmlFor(url, copy.confirm), textFor(url));
      }
      if (newEmail && (newHash || (!currentHash && email_data.token_hash))) {
        const url = verifyUrl(newHash || email_data.token_hash || "", action, redirect);
        await send(newEmail, subject, htmlFor(url, copy.confirm), textFor(url));
      } else if (newEmail && !currentHash && !newHash && (currentToken || newToken)) {
        const code = newToken || currentToken;
        await send(newEmail, subject, htmlFor(undefined) + `<p>${escapeHtml(copy.code)}: <strong>${escapeHtml(code)}</strong></p>`, textFor());
      }
    } else {
      diagnosticStage = "send_email";
      const recipient = user.email || "";
      if (!recipient) throw new Error("Authentication event has no recipient email.");
      const needsLink = ["signup","invite","magiclink","recovery","email"].includes(action);
      const hash = email_data.token_hash || "";
      if (needsLink && !hash) throw new Error("Supabase authentication token hash is missing.");
      const url = needsLink ? verifyUrl(hash, action, redirect) : undefined;
      const label = action === "recovery" ? copy.reset : action === "magiclink" ? copy.confirm : SIGNUP_LINK_LABEL[language];
      await send(recipient, subject, htmlFor(url,label), textFor(url));
    }
    return new Response("{}", {status:200,headers:{"Content-Type":"application/json"}});
  } catch (error) {
    const rawMessage = error instanceof Error ? error.message : "Email hook failed";
    const safeMessage = rawMessage
      .replace(/\\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}\\b/gi, "[redacted-email]")
      .replace(/\\b(?:Bearer\\s+)?[A-Za-z0-9_-]{32,}\\b/g, "[redacted-value]")
      .replace(/(token(?:_hash)?|api[-_ ]?key|secret)(["'\\s:=]+)[^,\\s"'}]+/gi, "$1$2[redacted]")
      .slice(0, 500);
    console.error("auth-send-email failed", {
      stage: diagnosticStage,
      error_name: error instanceof Error ? error.name : "UnknownError",
      message: safeMessage
    });
    return new Response(JSON.stringify({error:{message:rawMessage}}), {status:400,headers:{"Content-Type":"application/json"}});
  }
});
