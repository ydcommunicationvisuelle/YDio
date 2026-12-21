<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Méthode non autorisée.']);
    exit;
}

$to = 'contact@ygordiogenes.com';
$name = isset($_POST['name']) ? trim(strip_tags($_POST['name'])) : '';
$email = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$subject = isset($_POST['subject']) ? trim(strip_tags($_POST['subject'])) : 'Nouveau message depuis ydio';
$message = isset($_POST['message']) ? trim(strip_tags($_POST['message'])) : '';

if (empty($name) || empty($email) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Veuillez remplir tous les champs correctement.']);
    exit;
}

$email_subject = "[ydio] " . $subject;
$email_body = "Vous avez reçu un nouveau message depuis le site ydio :\n\n";
$email_body .= "Nom / Entreprise : {$name}\n";
$email_body .= "Email : {$email}\n";
$email_body .= "Sujet : {$subject}\n\n";
$email_body .= "Message :\n{$message}\n";

$headers = "From: no-reply@ygordiogenes.com\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $email_subject, $email_body, $headers)) {
    echo json_encode(['status' => 'success', 'message' => 'Message envoyé avec succès.']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Impossible d\'envoyer l\'email pour le moment.']);
}
