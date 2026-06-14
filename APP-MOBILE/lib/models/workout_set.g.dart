// lib/models/workout_set.g.dart
// HAND-WRITTEN adapter (avoids need for build_runner in this setup)
import 'package:hive_flutter/hive_flutter.dart';
import 'workout_set.dart';

class WorkoutSetAdapter extends TypeAdapter<WorkoutSet> {
  @override
  final int typeId = 0;

  @override
  WorkoutSet read(BinaryReader reader) {
    final numOfFields = reader.readByte();
    final fields = <int, dynamic>{
      for (int i = 0; i < numOfFields; i++) reader.readByte(): reader.read(),
    };
    return WorkoutSet(
      muscleGroupName: fields[0] as String,
      sets:            fields[1] as int,
      reps:            fields[2] as int,
      weight:          fields[3] as double,
      loggedAt:        fields[4] as DateTime,
    );
  }

  @override
  void write(BinaryWriter writer, WorkoutSet obj) {
    writer
      ..writeByte(5)
      ..writeByte(0)
      ..write(obj.muscleGroupName)
      ..writeByte(1)
      ..write(obj.sets)
      ..writeByte(2)
      ..write(obj.reps)
      ..writeByte(3)
      ..write(obj.weight)
      ..writeByte(4)
      ..write(obj.loggedAt);
  }

  @override
  int get hashCode => typeId.hashCode;

  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      other is WorkoutSetAdapter &&
          runtimeType == other.runtimeType &&
          typeId == other.typeId;
}
