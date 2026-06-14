// lib/screens/signup_screen.dart
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:http/http.dart' as http;
import '../core/constants.dart';
import '../core/theme.dart';

class SignupScreen extends StatefulWidget {
  const SignupScreen({super.key});

  @override
  State<SignupScreen> createState() => _SignupScreenState();
}

class _SignupScreenState extends State<SignupScreen> {
  final _nomController     = TextEditingController();
  final _prenomController  = TextEditingController();
  final _emailController   = TextEditingController();
  final _passController    = TextEditingController();
  final _confirmController = TextEditingController();
  bool _loading = false;
  bool _obscure = true;

  Future<void> _signup() async {
    if (_passController.text != _confirmController.text) {
      _showError('Les mots de passe ne correspondent pas.');
      return;
    }
    setState(() => _loading = true);
    try {
      final resp = await http.post(
        Uri.parse('$kApiBase/auth/register'),
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: jsonEncode({
          'nom':                   _nomController.text.trim(),
          'prenom':                _prenomController.text.trim(),
          'email':                 _emailController.text.trim(),
          'password':              _passController.text,
          'password_confirmation': _confirmController.text,
        }),
      );
      if (!mounted) return;
      if (resp.statusCode == 201) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
          content: Text('Inscription réussie ! Connectez-vous.'),
          backgroundColor: kPrimary,
          behavior: SnackBarBehavior.floating,
        ));
        context.go('/login');
      } else {
        final data = jsonDecode(resp.body);
        _showError(data['message'] ?? "Erreur d'inscription.");
      }
    } catch (_) {
      _showError('Impossible de joindre le serveur.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _showError(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(msg),
      backgroundColor: const Color(0xFFEF4444),
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    ));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: kSurface,
      appBar: AppBar(
        title: const Text('Créer un compte'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.pop(),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 8),
              _label('Nom'),
              TextField(controller: _nomController, decoration: const InputDecoration(hintText: 'Doe')),
              const SizedBox(height: 14),
              _label('Prénom'),
              TextField(controller: _prenomController, decoration: const InputDecoration(hintText: 'John')),
              const SizedBox(height: 14),
              _label('Email'),
              TextField(controller: _emailController, keyboardType: TextInputType.emailAddress,
                  decoration: const InputDecoration(hintText: 'john@example.com')),
              const SizedBox(height: 14),
              _label('Mot de passe'),
              TextField(
                controller: _passController,
                obscureText: _obscure,
                decoration: InputDecoration(
                  hintText: '••••••••',
                  suffixIcon: IconButton(
                    icon: Icon(_obscure ? Icons.visibility_off : Icons.visibility, color: kMuted),
                    onPressed: () => setState(() => _obscure = !_obscure),
                  ),
                ),
              ),
              const SizedBox(height: 14),
              _label('Confirmer le mot de passe'),
              TextField(controller: _confirmController, obscureText: true,
                  decoration: const InputDecoration(hintText: '••••••••')),
              const SizedBox(height: 28),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: _loading ? null : _signup,
                  child: _loading
                      ? const SizedBox(width: 20, height: 20,
                          child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                      : const Text("S'inscrire"),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _label(String text) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Text(text, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: kMuted)),
  );
}
