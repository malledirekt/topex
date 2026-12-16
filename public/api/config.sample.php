<?php
// Vorlage: auf dem Server als config.php kopieren und Werte eintragen. config.php gehört NICHT ins Git-Repository.
return [
  'mail_to'   => 'info@topex-systems.com',    // Hauptadresse: Anfragen ohne Auswahl. Verteilung je Auswahl: siehe $routes in lead.php
  'mail_from' => 'website@topex-systems.com', // Absender = echtes Microsoft-365-Postfach (bzw. freigegebenes Postfach)
  'allowed_origins' => ['https://topex-systems.com', 'https://www.topex-systems.com'],

  // Versandweg: 'graph' (empfohlen), 'smtp' oder 'mail' (alt, wird von Microsoft 365 abgelehnt)
  'transport' => 'graph',

  // --- für 'graph': App-Registrierung in Microsoft Entra ID, Anwendungsberechtigung Mail.Send ---
  'graph_tenant_id'     => '',   // Verzeichnis-ID (Mandanten-ID)
  'graph_client_id'     => '',   // Anwendungs-ID (Client-ID)
  'graph_client_secret' => '',   // geheimer Clientschlüssel (Wert, nicht die ID)

  // --- für 'smtp': Postfach mit aktiviertem "Authentifiziertes SMTP" (ohne MFA) ---
  'smtp_host' => 'smtp.office365.com',
  'smtp_port' => 587,
  'smtp_user' => 'website@topex-systems.com',
  'smtp_pass' => '',
];
