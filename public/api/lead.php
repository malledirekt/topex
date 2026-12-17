<?php
/**
 * topex systems – Kontaktformular
 * Schickt jede Anfrage als E-Mail an die in config.php hinterlegte Adresse.
 * config.php (Vorlage: config.sample.php) liegt nur auf dem Server – NICHT ins Git-Repository.
 */
declare(strict_types=1);
date_default_timezone_set('Europe/Berlin');
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function out(int $code, array $data): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'method']);

$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) out(500, ['ok' => false, 'error' => 'config']);
$cfg = require $cfgFile;

// Nur Anfragen von der eigenen Website annehmen
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$ref = $origin !== '' ? $origin : (string)($_SERVER['HTTP_REFERER'] ?? '');
$refOk = false;
foreach (($cfg['allowed_origins'] ?? []) as $o) if ($ref !== '' && str_starts_with($ref, $o)) $refOk = true;
if (!$refOk) out(403, ['ok' => false, 'error' => 'origin']);

$in = static fn(string $k, int $max = 500): string => trim(mb_substr((string)($_POST[$k] ?? ''), 0, $max));

// Spam-Schutz: Honeypot + Mindest-Ausfüllzeit + Sperre pro IP
if ($in('website') !== '') out(200, ['ok' => true]);
if ((int)$in('t', 12) < 3000) out(400, ['ok' => false, 'error' => 'fast']);

$name = $in('name', 120); $company = $in('company', 160); $email = $in('email', 200); $phone = $in('phone', 60);
$interest = $in('interest', 80); $message = $in('message', 4000);
// Zusatzfelder der Reparatur-Anfrage (optional)
$extra = [];
foreach (['street' => 'Straße', 'city' => 'PLZ, Ort', 'ref' => 'Bezugsnummer', 'device' => 'Einsendung', 'model' => 'Typ', 'model_other' => 'Typ / Bezeichnung', 'serial' => 'Seriennr.', 'plant' => 'Anlagen-/Maschinennr.', 'lang' => 'Sprache der Website'] as $k => $label) { $v = $in($k, 160); if ($v !== '') $extra[] = $label . ': ' . $v; }
if ($interest === 'Bitte wählen') $interest = '';
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(422, ['ok' => false, 'error' => 'fields']);
if (($_POST['consent'] ?? '') !== 'on') out(422, ['ok' => false, 'error' => 'consent']);

$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Y-m-d'));
$rlFile = sys_get_temp_dir() . '/tx_lead_' . $ipHash;
$hits = array_filter(is_file($rlFile) ? (array)json_decode((string)file_get_contents($rlFile), true) : [], static fn($ts) => $ts > time() - 600);
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time(); @file_put_contents($rlFile, json_encode(array_values($hits)));

$body = implode("\n", [
  'Name: ' . $name,
  'Firma: ' . ($company ?: '–'),
  'E-Mail: ' . $email,
  'Telefon: ' . ($phone ?: '–'),
  'Interesse: ' . ($interest ?: '–'),
  ...$extra,
  '',
  'Anwendung / Nachricht:',
  $message ?: '–',
  '',
  '—',
  'Eingang: ' . date('d.m.Y H:i') . ' · topex-systems.com',
]);

$clean = static fn(string $s): string => str_replace(["\r", "\n"], ' ', $s);
$subject = 'Anfrage topex systems: ' . $clean($name) . ($company ? ' (' . $clean($company) . ')' : '') . ($interest ? ' – ' . $clean($interest) : '');
$headers = [
  'From: topex systems Website <' . $cfg['mail_from'] . '>',
  'Reply-To: =?UTF-8?B?' . base64_encode($clean($name)) . '?= <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];
$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

// Empfänger je nach Auswahl im Formular; ohne Auswahl an die Hauptadresse (mail_to)
$routes = $cfg['routes'] ?? [
  'Support' => 'service@topex-systems.com',
  'Umbau von Bestandsanlagen' => 'service@topex-systems.com',
  'Reparatur-Anfrage' => 'service@topex-systems.com',
  'Ersatzteile' => 'order-service@topex-systems.com',
];
$to = $routes[$interest] ?? $cfg['mail_to'];
/*
 * Versandweg (config.php → 'transport'):
 *  'graph' = Microsoft Graph (App-Registrierung, empfohlen – Microsoft 365 lehnt sonst "Direct Send" ab)
 *  'smtp'  = SMTP mit Anmeldung bei Microsoft 365 (smtp.office365.com:587, Postfach + Passwort)
 *  'mail'  = PHP mail() über den Webhoster (alt – wird von Microsoft 365 mit 5.7.68 abgelehnt)
 */
$transport = $cfg['transport'] ?? 'mail';

// Fehlerprotokoll: api/lead.log (per .htaccess gesperrt) – enthält keine Zugangsdaten
$GLOBALS['lead_err'] = '';
function lead_log(string $m): void {
  $GLOBALS['lead_err'] = mb_substr($m, 0, 400);
  error_log('lead.php ' . $m);
  @file_put_contents(__DIR__ . '/lead.log', date('Y-m-d H:i:s') . ' ' . $m . "\n", FILE_APPEND | LOCK_EX);
}
$replyName = $clean($name);

function send_graph(array $c, string $to, string $subject, string $body, string $replyName, string $replyMail): bool {
  if (!function_exists('curl_init')) { lead_log('graph: PHP-Erweiterung curl fehlt'); return false; }
  foreach (['graph_tenant_id', 'graph_client_id', 'graph_client_secret', 'mail_from'] as $k) if (trim((string)($c[$k] ?? '')) === '') { lead_log("graph: config '$k' leer"); return false; }
  $tok = curl_init('https://login.microsoftonline.com/' . rawurlencode($c['graph_tenant_id']) . '/oauth2/v2.0/token');
  curl_setopt_array($tok, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20,
    CURLOPT_POSTFIELDS => http_build_query(['client_id' => $c['graph_client_id'], 'client_secret' => $c['graph_client_secret'],
      'scope' => 'https://graph.microsoft.com/.default', 'grant_type' => 'client_credentials'])]);
  $raw = curl_exec($tok); $cerr = curl_error($tok); curl_close($tok);
  if ($raw === false) { lead_log('graph token: Verbindung fehlgeschlagen: ' . $cerr); return false; }
  $t = json_decode((string)$raw, true);
  if (empty($t['access_token'])) { lead_log('graph token: ' . ($t['error'] ?? '?') . ' – ' . strtok((string)($t['error_description'] ?? $raw), "\r\n")); return false; }
  $msg = ['message' => [
      'subject' => $subject,
      'body' => ['contentType' => 'Text', 'content' => $body],
      'toRecipients' => [['emailAddress' => ['address' => $to]]],
      'replyTo' => [['emailAddress' => ['address' => $replyMail, 'name' => $replyName]]],
    ], 'saveToSentItems' => true];
  $ch = curl_init('https://graph.microsoft.com/v1.0/users/' . rawurlencode($c['mail_from']) . '/sendMail');
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $t['access_token'], 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode($msg, JSON_UNESCAPED_UNICODE)]);
  $res = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); $cerr = curl_error($ch); curl_close($ch);
  if ($res === false) { lead_log('graph send: Verbindung fehlgeschlagen: ' . $cerr); return false; }
  if ($code !== 202) { $e = json_decode((string)$res, true); lead_log('graph send ' . $code . ': ' . ($e['error']['code'] ?? '') . ' – ' . ($e['error']['message'] ?? $res)); }
  return $code === 202;
}

function send_smtp(array $c, string $to, string $encSubject, string $body, array $headers): bool {
  $host = $c['smtp_host'] ?? 'smtp.office365.com'; $port = (int)($c['smtp_port'] ?? 587);
  $fp = @stream_socket_client("tcp://$host:$port", $en, $es, 20);
  if (!$fp) { lead_log("smtp connect: $es"); return false; }
  stream_set_timeout($fp, 20);
  $read = static function () use ($fp): string { $d = ''; while (($l = fgets($fp, 515)) !== false) { $d .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $d; };
  $cmd = static function (string $c, string $expect) use ($fp, $read): bool { if ($c !== '') fwrite($fp, $c . "\r\n"); $r = $read(); if (strncmp($r, $expect, 3) !== 0) { lead_log('smtp: ' . trim($r)); return false; } return true; };
  $helo = 'EHLO topex-systems.com';
  $ok = $cmd('', '220') && $cmd($helo, '250') && $cmd('STARTTLS', '220')
     && stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT)
     && $cmd($helo, '250') && $cmd('AUTH LOGIN', '334')
     && $cmd(base64_encode($c['smtp_user']), '334') && $cmd(base64_encode($c['smtp_pass']), '235')
     && $cmd('MAIL FROM:<' . $c['mail_from'] . '>', '250') && $cmd('RCPT TO:<' . $to . '>', '250') && $cmd('DATA', '354');
  if ($ok) {
    $data = implode("\r\n", array_merge($headers, ['To: <' . $to . '>', 'Subject: ' . $encSubject, 'Date: ' . date('r')])) . "\r\n\r\n"
          . preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], "\r\n", $body));
    $ok = $cmd($data . "\r\n.", '250');
  }
  @fwrite($fp, "QUIT\r\n"); fclose($fp);
  return $ok;
}

if ($transport === 'graph') {
  $ok = send_graph($cfg, $to, $subject, $body, $replyName, $email);
} elseif ($transport === 'smtp') {
  $ok = send_smtp($cfg, $to, $encSubject, $body, $headers);
} else {
  $ok = @mail($to, $encSubject, $body, implode("\r\n", $headers), '-f' . $cfg['mail_from'])
     || @mail($to, $encSubject, $body, implode("\r\n", $headers));
}

if ($ok) @file_put_contents(__DIR__ . '/lead.log', date('Y-m-d H:i:s') . " ok $transport → $to\n", FILE_APPEND | LOCK_EX);
if (!$ok && $transport === 'mail') lead_log('mail(): Versand fehlgeschlagen');
out($ok ? 200 : 500, $ok ? ['ok' => true] : ['ok' => false, 'error' => 'send', 'detail' => $GLOBALS['lead_err']]);
