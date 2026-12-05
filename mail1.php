<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';
require __DIR__ . '/PHPMailer/Exception.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ./');
    exit();
}

$rawName = trim($_POST['name'] ?? '');
$rawPhone = trim($_POST['phone'] ?? '');
$rawEmail = trim($_POST['email'] ?? '');
$rawService = trim($_POST['service'] ?? '');
$rawBudget = trim($_POST['budget'] ?? '');
$rawMessage = trim($_POST['message'] ?? '');
$rawSource = trim($_POST['form_source'] ?? 'Website Consultation Form');

// Server-side validation matching client rules (characters only for name, exactly 10 digits for phone)
if (!preg_match('/^[A-Za-z\s]{2,}$/', $rawName) || !preg_match('/^\d{10}$/', $rawPhone)) {
    echo '<script>alert("Please enter a valid name (letters only) and a 10-digit phone number (numbers only)."); window.history.back();</script>';
    exit();
}

$validEmail = filter_var($rawEmail, FILTER_VALIDATE_EMAIL) ? $rawEmail : '';

$name = htmlspecialchars($rawName, ENT_QUOTES, 'UTF-8');
$phone = htmlspecialchars($rawPhone, ENT_QUOTES, 'UTF-8');
$email = $validEmail !== '' ? htmlspecialchars($validEmail, ENT_QUOTES, 'UTF-8') : 'Not Provided';
$service = $rawService !== '' ? htmlspecialchars($rawService, ENT_QUOTES, 'UTF-8') : 'Not Specified';
$budget = $rawBudget !== '' ? htmlspecialchars($rawBudget, ENT_QUOTES, 'UTF-8') : '';
$message = $rawMessage !== '' ? htmlspecialchars($rawMessage, ENT_QUOTES, 'UTF-8') : '';
$formSource = htmlspecialchars($rawSource, ENT_QUOTES, 'UTF-8');
$submittedAt = date('d M Y, h:i A T');

$body = '
<div style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6; color: #1c2029; max-width: 640px; margin: 0 auto; border: 1px solid #e5d8bc; border-radius: 10px; overflow: hidden;">
  <div style="background: #07080a; padding: 20px 24px; border-bottom: 3px solid #e7ac30;">
    <h2 style="margin: 0; color: #ffffff; font-size: 20px;">
      Digital <span style="color: #f7cf63;">Gruming</span> &mdash; New Real Estate Lead
    </h2>
    <p style="margin: 4px 0 0; color: #b7bec9; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;">
      Source: ' . $formSource . '
    </p>
  </div>
  <div style="padding: 20px 24px; background: #ffffff;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; width: 38%; border-bottom: 1px solid #eee;">Lead Name:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">' . $name . '</td>
      </tr>
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; border-bottom: 1px solid #eee;">Phone / WhatsApp:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;"><a href="tel:' . $phone . '" style="color: #b67611; font-weight: bold; text-decoration: none;">' . $phone . '</a></td>
      </tr>
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; border-bottom: 1px solid #eee;">Work Email:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">' . $email . '</td>
      </tr>
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; border-bottom: 1px solid #eee;">Service / Project Type:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">' . $service . '</td>
      </tr>';

if ($budget !== '') {
    $body .= '
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; border-bottom: 1px solid #eee;">Monthly Ad Budget:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">' . $budget . '</td>
      </tr>';
}

if ($message !== '') {
    $body .= '
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold; vertical-align: top; border-bottom: 1px solid #eee;">Project Details:</td>
        <td style="padding: 10px 12px; border-bottom: 1px solid #eee;">' . nl2br($message) . '</td>
      </tr>';
}

$body .= '
      <tr>
        <td style="padding: 10px 12px; background: #faf7f0; font-weight: bold;">Submitted On:</td>
        <td style="padding: 10px 12px; color: #5a6373;">' . htmlspecialchars($submittedAt, ENT_QUOTES, 'UTF-8') . '</td>
      </tr>
    </table>
  </div>
</div>';

$mail = new PHPMailer(true);

try {
    // SMTP Settings
    $mail->isSMTP();
    $mail->CharSet = 'UTF-8';
    $mail->Host = 'smtp.hostinger.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'info@cognivicdigital.com';
    $mail->Password = 'Info@987--';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;

    // Email Settings
    $mail->setFrom('info@cognivicdigital.com', 'Digital Gruming');
    $mail->addAddress('manishkushwahaf7@gmail.com', 'Digital Gruming');
    if ($validEmail !== '') {
        $mail->addReplyTo($validEmail, $rawName);
    }

    $subjectService = $rawService !== '' ? ' (' . $rawService . ')' : '';
    $mail->Subject = 'New Real Estate Lead — ' . $rawName . $subjectService;
    $mail->isHTML(true);
    $mail->Body = $body;
    $mail->AltBody = "New Real Estate Lead\nName: {$rawName}\nPhone: {$rawPhone}\nEmail: " . ($validEmail ?: 'Not Provided') . "\nService: {$rawService}\nBudget: {$rawBudget}\nMessage: {$rawMessage}\nSource: {$rawSource}";

    $mail->send();

    $queryParams = array_filter([
        'name' => $rawName,
        'service' => $rawService,
    ], static fn ($v) => $v !== '');

    $redirectUrl = !empty($queryParams) ? 'thank-you?' . http_build_query($queryParams) : 'thank-you';
    header('Location: ' . $redirectUrl);
    exit();
} catch (Exception $e) {
    $errorMsg = json_encode('Mail Error: ' . $mail->ErrorInfo);
    echo "<script>
        alert({$errorMsg});
        window.history.back();
    </script>";
    exit();
}
