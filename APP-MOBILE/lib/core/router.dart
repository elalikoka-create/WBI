// lib/core/router.dart
import 'package:go_router/go_router.dart';
import 'package:flutter/material.dart';
import '../screens/login_screen.dart';
import '../screens/signup_screen.dart';
import '../screens/forgot_password_screen.dart';
import '../screens/home_screen.dart';

final GoRouter appRouter = GoRouter(
  initialLocation: '/login',
  routes: [
    GoRoute(path: '/login',           builder: (ctx, _) => const LoginScreen()),
    GoRoute(path: '/signup',          builder: (ctx, _) => const SignupScreen()),
    GoRoute(path: '/forgot-password', builder: (ctx, _) => const ForgotPasswordScreen()),
    GoRoute(path: '/home',            builder: (ctx, _) => const HomeScreen()),
  ],
);
