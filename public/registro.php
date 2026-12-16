<?php
/**
 * Waitlist sign-ups on the shared hosting. The form posts FormData here; each sign-up is stored in
 * MySQL first and then announced by email, so a lost email never loses a sign-up.
 *
 * Settings live in cvs-config.php, one level above the site's folder (see hosting/README.md).
 */

declare(strict_types=1);

const PROFILES = ['Asistente', 'Empresa o patrocinio', 'Ponente o investigación'];

ini_set('display_errors', '0');

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

/** One line of text: valid UTF-8, no control characters, at most $max characters. */
function field(string $name, int $max): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) {
        return '';
    }
    return mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value)), 0, $max, 'UTF-8');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// honeypot: bots fill every field; answer as if it worked and drop it
if (field('website', 200) !== '') {
    respond(200, ['ok' => true]);
}

$name = field('name', 120);
$email = strtolower(field('email', 200));
$profile = field('profile', 60);
$organization = field('organization', 160);

$errors = [];
if ($name === '') {
    $errors[] = 'name';
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $errors[] = 'email';
}
if (!in_array($profile, PROFILES, true)) {
    $errors[] = 'profile';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

$configFile = dirname(__DIR__) . '/cvs-config.php';
if (!is_file($configFile)) {
    error_log('[waitlist] missing ' . $configFile);
    respond(503, ['ok' => false, 'error' => 'not_configured']);
}
$config = require $configFile;

try {
    $db = new PDO($config['dsn'], $config['db_user'], $config['db_password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    // the same person with the same interest is stored once; sending again is not an error
    $insert = $db->prepare(
        'INSERT INTO waitlist (name, email, profile, organization, created_at) VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    $insert->execute([$name, $email, $profile, $organization, gmdate('Y-m-d H:i:s')]);
    $isNew = $insert->rowCount() === 1;
} catch (Throwable $e) {
    error_log('[waitlist] not stored: ' . $e->getMessage());
    respond(500, ['ok' => false, 'error' => 'not_stored']);
}

if ($isNew && !empty($config['notify_to'])) {
    $sent = mail(
        $config['notify_to'],
        mb_encode_mimeheader('Lista de espera: ' . $profile, 'UTF-8', 'B', "\r\n"),
        "Nombre: $name\r\nCorreo: $email\r\nInterés: $profile\r\nOrganización: " . ($organization ?: 'no indicada') . "\r\n",
        [
            'From' => $config['mail_from'],
            'Reply-To' => $email,
            'Content-Type' => 'text/plain; charset=utf-8',
            'Content-Transfer-Encoding' => '8bit',
        ]
    );
    if (!$sent) {
        error_log('[waitlist] stored, but the notification email was not sent');
    }
}

respond(200, ['ok' => true]);
