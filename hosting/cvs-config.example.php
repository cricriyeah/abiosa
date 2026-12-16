<?php
// Copy as cvs-config.php one level ABOVE the site's folder (beside public_html, never inside it).
return [
    // cPanel prefixes the database and the user with the account name
    'dsn' => 'mysql:host=localhost;dbname=CUENTA_cumbre;charset=utf8mb4',
    'db_user' => 'CUENTA_cumbre',
    'db_password' => '',
    // who is told about each sign-up; leave empty to send no email
    'notify_to' => '',
    // an address of the site's own domain, created in cPanel, or the email lands in spam
    'mail_from' => 'no-reply@vidadelsuelo.com',
];
