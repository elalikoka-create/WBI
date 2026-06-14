// lib/providers/workout_provider.dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import '../models/workout_set.dart';
import '../models/muscle_group.dart';

// --- Hive Box Provider ---
final workoutBoxProvider = Provider<Box<WorkoutSet>>((ref) {
  return Hive.box<WorkoutSet>('workout_sets');
});

// --- Workout Notifier ---
class WorkoutNotifier extends StateNotifier<List<WorkoutSet>> {
  final Box<WorkoutSet> _box;

  WorkoutNotifier(this._box) : super(_box.values.toList());

  void logSet({
    required MuscleGroup muscle,
    required int sets,
    required int reps,
    required double weight,
  }) {
    final entry = WorkoutSet(
      muscleGroupName: muscle.name,
      sets:       sets,
      reps:       reps,
      weight:     weight,
      loggedAt:   DateTime.now(),
    );
    _box.add(entry);
    state = _box.values.toList();
  }

  void deleteSet(int index) {
    _box.deleteAt(index);
    state = _box.values.toList();
  }

  /// Returns the most recent WorkoutSet for [muscle] within the last 7 days,
  /// or null if never trained.
  WorkoutSet? lastSessionFor(MuscleGroup muscle) {
    final cutoff = DateTime.now().subtract(const Duration(days: 7));
    final matches = state
        .where((s) =>
            s.muscleGroupName == muscle.name &&
            s.loggedAt.isAfter(cutoff))
        .toList()
      ..sort((a, b) => b.loggedAt.compareTo(a.loggedAt));
    return matches.isEmpty ? null : matches.first;
  }

  /// Returns how many days ago this muscle was last trained (null = never in 7 days).
  int? daysAgoFor(MuscleGroup muscle) {
    final last = lastSessionFor(muscle);
    if (last == null) return null;
    return DateTime.now().difference(last.loggedAt).inDays;
  }

  List<WorkoutSet> get recentSets {
    final cutoff = DateTime.now().subtract(const Duration(days: 7));
    return state
        .where((s) => s.loggedAt.isAfter(cutoff))
        .toList()
      ..sort((a, b) => b.loggedAt.compareTo(a.loggedAt));
  }
}

final workoutProvider = StateNotifierProvider<WorkoutNotifier, List<WorkoutSet>>((ref) {
  final box = ref.watch(workoutBoxProvider);
  return WorkoutNotifier(box);
});
