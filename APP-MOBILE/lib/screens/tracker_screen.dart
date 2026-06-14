// lib/screens/tracker_screen.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/muscle_group.dart';
import '../providers/workout_provider.dart';
import '../widgets/body_map_widget.dart';
import '../core/theme.dart';

class TrackerScreen extends ConsumerWidget {
  const TrackerScreen({super.key});

  void _showLogBottomSheet(BuildContext context, WidgetRef ref, MuscleGroup muscle) {
    int sets = 3;
    int reps = 10;
    double weight = 60;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) {
        return StatefulBuilder(
          builder: (ctx, setModalState) {
            return Container(
              decoration: const BoxDecoration(
                color: kCard,
                borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
              ),
              padding: EdgeInsets.only(
                left: 24, right: 24, top: 24,
                bottom: MediaQuery.of(ctx).viewInsets.bottom + 24,
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Handle bar
                  Center(
                    child: Container(
                      width: 40, height: 4,
                      decoration: BoxDecoration(
                        color: kBorder,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),
                  // Title
                  Row(
                    children: [
                      Text(muscle.emoji, style: const TextStyle(fontSize: 28)),
                      const SizedBox(width: 12),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            muscle.displayName,
                            style: const TextStyle(
                              fontSize: 18, fontWeight: FontWeight.w800,
                              color: kText,
                            ),
                          ),
                          const Text(
                            'Enregistrer une série',
                            style: TextStyle(fontSize: 12, color: kMuted),
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),

                  // Numeric inputs
                  Row(
                    children: [
                      _CounterField(
                        label: 'Séries',
                        value: sets,
                        onChanged: (v) => setModalState(() => sets = v),
                      ),
                      const SizedBox(width: 12),
                      _CounterField(
                        label: 'Reps',
                        value: reps,
                        onChanged: (v) => setModalState(() => reps = v),
                      ),
                      const SizedBox(width: 12),
                      _WeightField(
                        value: weight,
                        onChanged: (v) => setModalState(() => weight = v),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),

                  // Legend
                  const _ColorLegend(),
                  const SizedBox(height: 20),

                  // Log button
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: () {
                        ref.read(workoutProvider.notifier).logSet(
                          muscle: muscle,
                          sets: sets,
                          reps: reps,
                          weight: weight,
                        );
                        Navigator.pop(ctx);
                        ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(
                            content: Text('${muscle.displayName} enregistré !'),
                            backgroundColor: kPrimary,
                            behavior: SnackBarBehavior.floating,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                          ),
                        );
                      },
                      child: const Text('Enregistrer la série'),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final recentSets = ref.watch(workoutProvider.notifier).recentSets;

    return Scaffold(
      backgroundColor: kSurface,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              const Text(
                'Suivi Musculaire',
                style: TextStyle(
                  fontSize: 24, fontWeight: FontWeight.w900, color: kText,
                  letterSpacing: -0.5,
                ),
              ),
              const SizedBox(height: 4),
              const Text(
                'Appuyez sur un muscle pour logger',
                style: TextStyle(fontSize: 13, color: kMuted),
              ),
              const SizedBox(height: 16),

              // Body Map
              Container(
                decoration: BoxDecoration(
                  color: kCard,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: kBorder),
                ),
                padding: const EdgeInsets.all(12),
                child: BodyMapWidget(
                  onMuscleTapped: (muscle) =>
                      _showLogBottomSheet(context, ref, muscle),
                ),
              ),

              const SizedBox(height: 16),

              // Color legend strip
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                decoration: BoxDecoration(
                  color: kCard,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: kBorder),
                ),
                child: const _ColorLegend(),
              ),

              const SizedBox(height: 20),

              // Recent activity
              if (recentSets.isNotEmpty) ...[
                const Text(
                  'Activité récente',
                  style: TextStyle(
                    fontSize: 16, fontWeight: FontWeight.w800, color: kText,
                  ),
                ),
                const SizedBox(height: 10),
                ...recentSets.take(8).map((set) {
                  final muscle = MuscleGroup.values.firstWhere(
                    (m) => m.name == set.muscleGroupName,
                    orElse: () => MuscleGroup.chest,
                  );
                  final daysAgo = DateTime.now().difference(set.loggedAt).inDays;
                  return Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    decoration: BoxDecoration(
                      color: kCard,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: kBorder),
                    ),
                    child: Row(
                      children: [
                        Text(muscle.emoji, style: const TextStyle(fontSize: 22)),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                muscle.displayName,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700, fontSize: 14, color: kText,
                                ),
                              ),
                              Text(
                                '${set.sets} séries × ${set.reps} reps · ${set.weight}kg',
                                style: const TextStyle(fontSize: 12, color: kMuted),
                              ),
                            ],
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: daysAgo <= 2
                                ? const Color(0xFFFEE2E2)
                                : daysAgo <= 4
                                    ? const Color(0xFFFEF3C7)
                                    : const Color(0xFFDBEAFE),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            daysAgo == 0
                                ? "Aujourd'hui"
                                : daysAgo == 1
                                    ? 'Hier'
                                    : 'Il y a ${daysAgo}j',
                            style: TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w700,
                              color: daysAgo <= 2
                                  ? const Color(0xFFDC2626)
                                  : daysAgo <= 4
                                      ? const Color(0xFFD97706)
                                      : const Color(0xFF2563EB),
                            ),
                          ),
                        ),
                      ],
                    ),
                  );
                }),
              ] else ...[
                Container(
                  padding: const EdgeInsets.all(32),
                  decoration: BoxDecoration(
                    color: kCard,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: kBorder),
                  ),
                  child: const Center(
                    child: Column(
                      children: [
                        Text('🏋️', style: TextStyle(fontSize: 40)),
                        SizedBox(height: 12),
                        Text(
                          'Aucune activité cette semaine',
                          style: TextStyle(
                            fontWeight: FontWeight.w700, fontSize: 15, color: kText,
                          ),
                        ),
                        SizedBox(height: 4),
                        Text(
                          'Appuyez sur un muscle sur la carte\npour commencer à logger!',
                          textAlign: TextAlign.center,
                          style: TextStyle(fontSize: 13, color: kMuted),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }
}

// ──────────────────────────────────────────────────────────────
// HELPER WIDGETS
// ──────────────────────────────────────────────────────────────

class _CounterField extends StatelessWidget {
  final String label;
  final int value;
  final void Function(int) onChanged;
  const _CounterField({required this.label, required this.value, required this.onChanged});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Column(
        children: [
          Text(label, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: kMuted)),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _IconBtn(Icons.remove, () => onChanged(value > 1 ? value - 1 : 1)),
              const SizedBox(width: 8),
              Text('$value', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: kText)),
              const SizedBox(width: 8),
              _IconBtn(Icons.add, () => onChanged(value + 1)),
            ],
          ),
        ],
      ),
    );
  }
}

class _WeightField extends StatelessWidget {
  final double value;
  final void Function(double) onChanged;
  const _WeightField({required this.value, required this.onChanged});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Column(
        children: [
          const Text('Poids (kg)', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: kMuted)),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _IconBtn(Icons.remove, () => onChanged(value > 2.5 ? value - 2.5 : 0)),
              const SizedBox(width: 8),
              Text('${value.toStringAsFixed(1)}', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: kText)),
              const SizedBox(width: 8),
              _IconBtn(Icons.add, () => onChanged(value + 2.5)),
            ],
          ),
        ],
      ),
    );
  }
}

class _IconBtn extends StatelessWidget {
  final IconData icon;
  final VoidCallback onTap;
  const _IconBtn(this.icon, this.onTap);

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 28, height: 28,
        decoration: BoxDecoration(
          color: kSurface,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: kBorder),
        ),
        child: Icon(icon, size: 16, color: kText),
      ),
    );
  }
}

class _ColorLegend extends StatelessWidget {
  const _ColorLegend();

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
      children: [
        _LegendItem(color: const Color(0xFFEF4444).withOpacity(0.45), label: '1-2 jours'),
        _LegendItem(color: const Color(0xFFF97316).withOpacity(0.35), label: '3-4 jours'),
        _LegendItem(color: const Color(0xFF3B82F6).withOpacity(0.25), label: '5-7 jours'),
        _LegendItem(color: Colors.transparent, label: 'Jamais', dashed: true),
      ],
    );
  }
}

class _LegendItem extends StatelessWidget {
  final Color color;
  final String label;
  final bool dashed;
  const _LegendItem({required this.color, required this.label, this.dashed = false});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Container(
          width: 14, height: 14,
          decoration: BoxDecoration(
            color: dashed ? Colors.transparent : color,
            borderRadius: BorderRadius.circular(3),
            border: Border.all(color: kBorder, width: dashed ? 1.5 : 0),
          ),
        ),
        const SizedBox(width: 5),
        Text(label, style: const TextStyle(fontSize: 10, color: kMuted, fontWeight: FontWeight.w600)),
      ],
    );
  }
}
