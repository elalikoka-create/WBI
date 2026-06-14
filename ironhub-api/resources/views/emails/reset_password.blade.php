<!DOCTYPE html>
<html>
<head>
    <title>Réinitialisation de mot de passe</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <h2>Bonjour,</h2>
    <p>Vous recevez cet e-mail car nous avons reçu une demande de réinitialisation de mot de passe pour votre compte.</p>
    <p>Voici votre code de vérification à 6 chiffres :</p>
    <div style="background-color: #f4f4f4; padding: 15px; text-align: center; margin: 20px 0; border-radius: 5px;">
        <h1 style="margin: 0; letter-spacing: 5px; color: #2c3e50;">{{ $token }}</h1>
    </div>
    <p>Ce code expirera dans 15 minutes.</p>
    <p>Si vous n'avez pas demandé de réinitialisation de mot de passe, aucune autre action n'est requise de votre part.</p>
    <p>Cordialement,<br>L'équipe IronHub</p>
</body>
</html>
