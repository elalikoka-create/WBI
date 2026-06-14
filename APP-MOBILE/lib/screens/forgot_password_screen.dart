// lib/screens/forgot_password_screen.dart
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:http/http.dart' as http;
import '../core/constants.dart';
import '../core/theme.dart';

class ForgotPasswordScreen extends StatefulWidget {
  const ForgotPasswordScreen({super.key});

  @override
  State<ForgotPasswordScreen> createState() => _ForgotPasswordScreenState();
}

class _ForgotPasswordScreenState extends State<ForgotPasswordScreen> {
  int _step = 1;
  final _emailController   = TextEditingController();
  final _tokenController   = TextEditingController();
  final _passController    = TextEditingController();
  final _confirmController = TextEditingController();
  bool _loading = false;

  final String _base = '$kApiBase/auth/forgot-password';

  Future<void> _sendOtp() async {
    setState(() => _loading = true);
    try {
      final resp = await http.post(
        Uri.parse('$_base/send-otp'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'email': _emailController.text.trim()}),
      );
      if (!mounted) return;
      if (resp.statusCode == 200) {
        setState(() => _step = 2);
        _showMsg('Code envoyé !', isError: false);
      } else {
        _showMsg(jsonDecode(resp.body)['message'] ?? 'Erreur.');
      }
    } catch (_) {
      _showMsg('Erreur de réseau.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _verifyOtp() async {
    setState(() => _loading = true);
    try {
      final resp = await http.post(
        Uri.parse('$_base/verify-otp'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'email': _emailController.text.trim(), 'token': _tokenController.text}),
      );
      if (!mounted) return;
      if (resp.statusCode == 200) {
        setState(() => _step = 3);
      } else {
        _showMsg(jsonDecode(resp.body)['error'] ?? 'Code invalide.');
      }
    } catch (_) {
      _showMsg('Erreur de réseau.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _resetPass() async {
    if (_passController.text != _confirmController.text) {
      _showMsg('Les mots de passe ne correspondent pas.');
      return;
    }
    setState(() => _loading = true);
    try {
      final resp = await http.post(
        Uri.parse('$_base/reset-password'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'email': _emailController.text.trim(),
          'token': _tokenController.text,
          'password': _passController.text,
          'password_confirmation': _confirmController.text,
        }),
      );
      if (!mounted) return;
      if (resp.statusCode == 200) {
        _showMsg('Mot de passe réinitialisé !', isError: false);
        await Future.delayed(const Duration(seconds: 1));
        if (mounted) context.go('/login');
      } else {
        _showMsg(jsonDecode(resp.body)['error'] ?? 'Erreur.');
      }
    } catch (_) {
      _showMsg('Erreur de réseau.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _showMsg(String msg, {bool isError = true}) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(msg),
      backgroundColor: isError ? const Color(0xFFEF4444) : kPrimary,
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    ));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: kSurface,
      appBar: AppBar(
        title: const Text('Mot de passe oublié'),
        leading: IconButton(icon: const Icon(Icons.arrow_back), onPressed: () => context.pop()),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Step indicator
              Row(
                children: List.generate(3, (i) => Expanded(
                  child: Container(
                    margin: const EdgeInsets.symmetric(horizontal: 3),
                    height: 4,
                    decoration: BoxDecoration(
                      color: (i + 1) <= _step ? kPrimary : kBorder,
                      borderRadius: BorderRadius.circular(2),
                    ),
                  ),
                )),
              ),
              const SizedBox(height: 32),

              if (_step == 1) ...[
                const Text('Entrez votre email', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: kText)),
                const SizedBox(height: 8),
                const Text('Vous recevrez un code à 6 chiffres.', style: TextStyle(color: kMuted)),
                const SizedBox(height: 24),
                TextField(controller: _emailController, keyboardType: TextInputType.emailAddress,
                    decoration: const InputDecoration(hintText: 'votre@email.com')),
                const SizedBox(height: 20),
                SizedBox(width: double.infinity, child: ElevatedButton(
                  onPressed: _loading ? null : _sendOtp,
                  child: _loading ? const _Spinner() : const Text('Envoyer le code'),
                )),
              ],

              if (_step == 2) ...[
                const Text('Entrez le code OTP', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: kText)),
                const SizedBox(height: 8),
                const Text('Code à 6 chiffres envoyé par email.', style: TextStyle(color: kMuted)),
                const SizedBox(height: 24),
                TextField(
                  controller: _tokenController,
                  keyboardType: TextInputType.number,
                  maxLength: 6,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900, letterSpacing: 10, color: kText),
                  decoration: const InputDecoration(hintText: '------', counterText: ''),
                ),
                const SizedBox(height: 20),
                SizedBox(width: double.infinity, child: ElevatedButton(
                  onPressed: _loading ? null : _verifyOtp,
                  child: _loading ? const _Spinner() : const Text('Vérifier'),
                )),
              ],

              if (_step == 3) ...[
                const Text('Nouveau mot de passe', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: kText)),
                const SizedBox(height: 24),
                TextField(controller: _passController, obscureText: true,
                    decoration: const InputDecoration(hintText: '••••••••')),
                const SizedBox(height: 14),
                TextField(controller: _confirmController, obscureText: true,
                    decoration: const InputDecoration(hintText: 'Confirmer...')),
                const SizedBox(height: 20),
                SizedBox(width: double.infinity, child: ElevatedButton(
                  onPressed: _loading ? null : _resetPass,
                  child: _loading ? const _Spinner() : const Text('Réinitialiser'),
                )),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

class _Spinner extends StatelessWidget {
  const _Spinner();
  @override
  Widget build(BuildContext ctx) =>
      const SizedBox(width: 20, height: 20,
          child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2));
}
