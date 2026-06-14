// lib/models/muscle_group.dart

enum MuscleGroup {
  // Front view
  chest,
  abs,
  shoulders,
  biceps,
  forearmsFront,
  quadsLeft,
  quadsRight,
  calvesFront,
  hipFlexors,

  // Back view
  traps,
  lats,
  latsRight,
  rhomboids,
  glutes,
  hamstringsLeft,
  hamstringsRight,
  calvesBack,
  triceps,
  rearDeltLeft,
  rearDeltRight,
}

extension MuscleGroupDetails on MuscleGroup {
  String get displayName {
    switch (this) {
      case MuscleGroup.chest:           return 'Pectoraux';
      case MuscleGroup.abs:             return 'Abdominaux';
      case MuscleGroup.shoulders:       return 'Épaules (Ant.)';
      case MuscleGroup.biceps:          return 'Biceps';
      case MuscleGroup.forearmsFront:   return 'Avant-bras';
      case MuscleGroup.quadsLeft:       return 'Quadriceps (G)';
      case MuscleGroup.quadsRight:      return 'Quadriceps (D)';
      case MuscleGroup.calvesFront:     return 'Mollets (Ant.)';
      case MuscleGroup.hipFlexors:      return 'Fléchisseurs hanche';
      case MuscleGroup.traps:           return 'Trapèzes';
      case MuscleGroup.lats:            return 'Grand dorsal (G)';
      case MuscleGroup.latsRight:       return 'Grand dorsal (D)';
      case MuscleGroup.rhomboids:       return 'Rhomboïdes';
      case MuscleGroup.glutes:          return 'Fessiers';
      case MuscleGroup.hamstringsLeft:  return 'Ischio-jambiers (G)';
      case MuscleGroup.hamstringsRight: return 'Ischio-jambiers (D)';
      case MuscleGroup.calvesBack:      return 'Mollets (Post.)';
      case MuscleGroup.triceps:         return 'Triceps';
      case MuscleGroup.rearDeltLeft:    return 'Deltoïde post. (G)';
      case MuscleGroup.rearDeltRight:   return 'Deltoïde post. (D)';
    }
  }

  String get emoji {
    switch (this) {
      case MuscleGroup.chest:           return '💪';
      case MuscleGroup.abs:             return '🔥';
      case MuscleGroup.shoulders:       return '🏋️';
      case MuscleGroup.biceps:          return '💪';
      case MuscleGroup.forearmsFront:   return '🤜';
      case MuscleGroup.quadsLeft:
      case MuscleGroup.quadsRight:      return '🦵';
      case MuscleGroup.calvesFront:
      case MuscleGroup.calvesBack:      return '🦿';
      case MuscleGroup.hipFlexors:      return '🏃';
      case MuscleGroup.traps:           return '🏋️';
      case MuscleGroup.lats:
      case MuscleGroup.latsRight:       return '🦅';
      case MuscleGroup.rhomboids:       return '🔷';
      case MuscleGroup.glutes:          return '🍑';
      case MuscleGroup.hamstringsLeft:
      case MuscleGroup.hamstringsRight: return '🦵';
      case MuscleGroup.triceps:         return '💪';
      case MuscleGroup.rearDeltLeft:
      case MuscleGroup.rearDeltRight:   return '🏋️';
    }
  }
}
