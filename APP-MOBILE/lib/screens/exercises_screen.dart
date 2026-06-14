// lib/screens/exercises_screen.dart
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/constants.dart';
import '../core/theme.dart';

class ExercisesScreen extends StatefulWidget {
  const ExercisesScreen({super.key});

  @override
  State<ExercisesScreen> createState() => _ExercisesScreenState();
}

class _ExercisesScreenState extends State<ExercisesScreen> {
  List<Map<String, dynamic>> _exercises = [];
  bool _loading = true;
  String? _error;
  String _search = '';

  @override
  void initState() {
    super.initState();
    _loadExercises();
  }

  Future<void> _loadExercises() async {
    setState(() { _loading = true; _error = null; });
    try {
      final token = ''; // TODO: get from shared preferences / auth store
      final resp = await http.get(
        Uri.parse('$kApiBase/exercises'),
        headers: {
          'Accept': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );
      if (resp.statusCode == 200) {
        final data = jsonDecode(resp.body);
        setState(() {
          _exercises = List<Map<String, dynamic>>.from(data);
          _loading = false;
        });
      } else {
        setState(() { _error = 'Erreur ${resp.statusCode}'; _loading = false; });
      }
    } catch (e) {
      setState(() { _error = 'Impossible de joindre le serveur.'; _loading = false; });
    }
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _exercises.where((e) {
      final name = (e['name'] ?? '').toLowerCase();
      final muscle = (e['muscle_group'] ?? '').toLowerCase();
      final q = _search.toLowerCase();
      return name.contains(q) || muscle.contains(q);
    }).toList();

    return Scaffold(
      backgroundColor: kSurface,
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Exercices',
                    style: TextStyle(
                      fontSize: 24, fontWeight: FontWeight.w900, color: kText,
                      letterSpacing: -0.5,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${filtered.length} exercices disponibles',
                    style: const TextStyle(fontSize: 13, color: kMuted),
                  ),
                  const SizedBox(height: 12),
                  // Search
                  TextField(
                    onChanged: (v) => setState(() => _search = v),
                    decoration: const InputDecoration(
                      hintText: 'Rechercher un exercice...',
                      prefixIcon: Icon(Icons.search, color: kMuted),
                      hintStyle: TextStyle(color: kMuted),
                    ),
                  ),
                ],
              ),
            ),

            // Content
            Expanded(
              child: _loading
                  ? const Center(child: CircularProgressIndicator(color: kPrimary))
                  : _error != null
                      ? Center(
                          child: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              const Icon(Icons.wifi_off, size: 48, color: kMuted),
                              const SizedBox(height: 12),
                              Text(_error!, style: const TextStyle(color: kMuted)),
                              const SizedBox(height: 16),
                              ElevatedButton(
                                onPressed: _loadExercises,
                                child: const Text('Réessayer'),
                              ),
                            ],
                          ),
                        )
                      : filtered.isEmpty
                          ? const Center(
                              child: Text('Aucun exercice trouvé',
                                  style: TextStyle(color: kMuted)),
                            )
                          : RefreshIndicator(
                              onRefresh: _loadExercises,
                              color: kPrimary,
                              child: ListView.builder(
                                padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                                itemCount: filtered.length,
                                itemBuilder: (_, i) => _ExerciseCard(exercise: filtered[i]),
                              ),
                            ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ExerciseCard extends StatelessWidget {
  final Map<String, dynamic> exercise;
  const _ExerciseCard({required this.exercise});

  Color _diffColor(String? d) {
    switch (d) {
      case 'beginner':     return const Color(0xFF10B981);
      case 'intermediate': return const Color(0xFFF59E0B);
      case 'advanced':     return const Color(0xFFEF4444);
      default:             return kMuted;
    }
  }

  String _diffLabel(String? d) {
    switch (d) {
      case 'beginner':     return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced':     return 'Avancé';
      default:             return d ?? '';
    }
  }

  @override
  Widget build(BuildContext context) {
    final name    = exercise['name'] ?? 'Exercice';
    final muscle  = exercise['muscle_group'] ?? '';
    final diff    = exercise['difficulty'] as String?;
    final desc    = exercise['description'] as String?;

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: kCard,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: kBorder),
      ),
      child: Row(
        children: [
          Container(
            width: 48, height: 48,
            decoration: BoxDecoration(
              color: const Color(0xFFECFDF5),
              borderRadius: BorderRadius.circular(14),
            ),
            child: const Center(
              child: Text('🏋️', style: TextStyle(fontSize: 22)),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(
                  fontWeight: FontWeight.w800, fontSize: 15, color: kText,
                )),
                if (muscle.isNotEmpty)
                  Text(muscle, style: const TextStyle(fontSize: 12, color: kMuted)),
                if (desc != null && desc.isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(
                    desc,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 11, color: kMuted),
                  ),
                ],
              ],
            ),
          ),
          const SizedBox(width: 10),
          if (diff != null)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: _diffColor(diff).withOpacity(0.12),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                _diffLabel(diff),
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w800,
                  color: _diffColor(diff),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
