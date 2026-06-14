// lib/models/workout_set.dart
import 'package:hive_flutter/hive_flutter.dart';

part 'workout_set.g.dart';

@HiveType(typeId: 0)
class WorkoutSet extends HiveObject {
  @HiveField(0)
  late String muscleGroupName; // store enum name as string

  @HiveField(1)
  late int sets;

  @HiveField(2)
  late int reps;

  @HiveField(3)
  late double weight;

  @HiveField(4)
  late DateTime loggedAt;

  WorkoutSet({
    required this.muscleGroupName,
    required this.sets,
    required this.reps,
    required this.weight,
    required this.loggedAt,
  });
}
