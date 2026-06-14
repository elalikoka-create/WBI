// lib/widgets/body_map_widget.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/muscle_group.dart';
import '../providers/workout_provider.dart';

// ──────────────────────────────────────────────────────────────
// MUSCLE ZONE POLYGONS — all coordinates in 850×842 space
// Left half (x 30-420) = FRONT view, Right half (x 430-820) = BACK view
// ──────────────────────────────────────────────────────────────
const Map<MuscleGroup, List<Offset>> _muscleZones = {
  // ── FRONT VIEW ──────────────────────────────────────────────
  MuscleGroup.chest: [
    Offset(162, 158), Offset(215, 150), Offset(258, 158),
    Offset(262, 205), Offset(215, 210), Offset(160, 205),
  ],
  MuscleGroup.abs: [
    Offset(185, 215), Offset(248, 215), Offset(250, 318),
    Offset(183, 318),
  ],
  MuscleGroup.shoulders: [
    Offset(128, 148), Offset(165, 138), Offset(168, 192),
    Offset(126, 196),
  ],
  MuscleGroup.biceps: [
    Offset(98,  200), Offset(132, 190), Offset(136, 272),
    Offset(96,  276),
  ],
  MuscleGroup.forearmsFront: [
    Offset(92, 280), Offset(130, 274), Offset(132, 360),
    Offset(88, 362),
  ],
  MuscleGroup.quadsLeft: [
    Offset(172, 325), Offset(212, 323), Offset(215, 440),
    Offset(170, 443),
  ],
  MuscleGroup.quadsRight: [
    Offset(215, 323), Offset(252, 325), Offset(252, 443),
    Offset(215, 440),
  ],
  MuscleGroup.calvesFront: [
    Offset(174, 450), Offset(210, 448), Offset(208, 540),
    Offset(172, 542),
  ],
  MuscleGroup.hipFlexors: [
    Offset(185, 318), Offset(248, 318), Offset(250, 340),
    Offset(183, 340),
  ],

  // ── BACK VIEW ───────────────────────────────────────────────
  MuscleGroup.traps: [
    Offset(552, 148), Offset(608, 140), Offset(665, 148),
    Offset(668, 195), Offset(608, 200), Offset(550, 195),
  ],
  MuscleGroup.lats: [
    Offset(537, 202), Offset(575, 197), Offset(578, 298),
    Offset(536, 308),
  ],
  MuscleGroup.latsRight: [
    Offset(640, 197), Offset(678, 202), Offset(679, 308),
    Offset(638, 298),
  ],
  MuscleGroup.rhomboids: [
    Offset(576, 197), Offset(640, 197), Offset(638, 272),
    Offset(578, 272),
  ],
  MuscleGroup.glutes: [
    Offset(558, 320), Offset(660, 320), Offset(662, 390),
    Offset(556, 390),
  ],
  MuscleGroup.hamstringsLeft: [
    Offset(558, 393), Offset(605, 391), Offset(604, 492),
    Offset(556, 494),
  ],
  MuscleGroup.hamstringsRight: [
    Offset(607, 391), Offset(660, 393), Offset(660, 494),
    Offset(606, 492),
  ],
  MuscleGroup.calvesBack: [
    Offset(560, 498), Offset(602, 496), Offset(600, 582),
    Offset(558, 584),
  ],
  MuscleGroup.triceps: [
    Offset(678, 197), Offset(716, 202), Offset(720, 280),
    Offset(676, 282),
  ],
  MuscleGroup.rearDeltLeft: [
    Offset(528, 148), Offset(556, 140), Offset(554, 198),
    Offset(526, 200),
  ],
  MuscleGroup.rearDeltRight: [
    Offset(660, 140), Offset(690, 148), Offset(690, 200),
    Offset(658, 198),
  ],
};

// ──────────────────────────────────────────────────────────────
// POINT-IN-POLYGON (Ray Casting)
// ──────────────────────────────────────────────────────────────
bool _isPointInPolygon(Offset point, List<Offset> polygon) {
  bool inside = false;
  int j = polygon.length - 1;
  for (int i = 0; i < polygon.length; j = i++) {
    if (((polygon[i].dy > point.dy) != (polygon[j].dy > point.dy)) &&
        (point.dx <
            (polygon[j].dx - polygon[i].dx) *
                    (point.dy - polygon[i].dy) /
                    (polygon[j].dy - polygon[i].dy) +
                polygon[i].dx)) {
      inside = !inside;
    }
  }
  return inside;
}

// ──────────────────────────────────────────────────────────────
// CUSTOM PAINTER
// ──────────────────────────────────────────────────────────────
class _MuscleOverlayPainter extends CustomPainter {
  final Map<MuscleGroup, int?> daysAgoMap;
  final MuscleGroup? selected;
  final double scaleX;
  final double scaleY;

  _MuscleOverlayPainter({
    required this.daysAgoMap,
    required this.selected,
    required this.scaleX,
    required this.scaleY,
  });

  List<Offset> _scale(List<Offset> points) =>
      points.map((p) => Offset(p.dx * scaleX, p.dy * scaleY)).toList();

  @override
  void paint(Canvas canvas, Size size) {
    for (final entry in _muscleZones.entries) {
      final muscle = entry.key;
      final rawPoly = entry.value;
      final poly = _scale(rawPoly);

      final path = Path()..addPolygon(poly, true);

      // Determine fill color
      final daysAgo = daysAgoMap[muscle];
      Color fillColor;
      if (daysAgo == null) {
        fillColor = Colors.transparent;
      } else if (daysAgo <= 2) {
        fillColor = const Color(0xFFEF4444).withOpacity(0.45); // red
      } else if (daysAgo <= 4) {
        fillColor = const Color(0xFFF97316).withOpacity(0.35); // orange
      } else {
        fillColor = const Color(0xFF3B82F6).withOpacity(0.25); // blue
      }

      if (fillColor != Colors.transparent) {
        canvas.drawPath(path, Paint()..color = fillColor);
      }

      // Draw outline for selected muscle
      if (muscle == selected) {
        canvas.drawPath(
          path,
          Paint()
            ..color = const Color(0xFFEF4444)
            ..style = PaintingStyle.stroke
            ..strokeWidth = 3.0,
        );
      }
    }
  }

  @override
  bool shouldRepaint(_MuscleOverlayPainter old) =>
      old.daysAgoMap != daysAgoMap || old.selected != selected;
}

// ──────────────────────────────────────────────────────────────
// BODY MAP WIDGET
// ──────────────────────────────────────────────────────────────
class BodyMapWidget extends ConsumerStatefulWidget {
  final Function(MuscleGroup) onMuscleTapped;

  const BodyMapWidget({super.key, required this.onMuscleTapped});

  @override
  ConsumerState<BodyMapWidget> createState() => _BodyMapWidgetState();
}

class _BodyMapWidgetState extends ConsumerState<BodyMapWidget> {
  MuscleGroup? _selected;

  static const double _srcW = 850;
  static const double _srcH = 842;

  @override
  Widget build(BuildContext context) {
    final workoutSets = ref.watch(workoutProvider);

    // Build days-ago map for each muscle
    final notifier = ref.read(workoutProvider.notifier);
    final daysAgoMap = <MuscleGroup, int?>{
      for (final m in MuscleGroup.values) m: notifier.daysAgoFor(m),
    };

    return LayoutBuilder(
      builder: (context, constraints) {
        final renderW = constraints.maxWidth;
        final renderH = renderW * (_srcH / _srcW);
        final scaleX = renderW / _srcW;
        final scaleY = renderH / _srcH;

        return SizedBox(
          width: renderW,
          height: renderH,
          child: GestureDetector(
            onTapDown: (details) {
              final localPos = details.localPosition;
              // Convert to 850×842 space
              final mappedX = localPos.dx / scaleX;
              final mappedY = localPos.dy / scaleY;
              final mapped = Offset(mappedX, mappedY);

              MuscleGroup? tapped;
              for (final entry in _muscleZones.entries) {
                if (_isPointInPolygon(mapped, entry.value)) {
                  tapped = entry.key;
                  break;
                }
              }

              setState(() => _selected = tapped);

              if (tapped != null) {
                widget.onMuscleTapped(tapped);
              }
            },
            child: Stack(
              children: [
                // Background anatomical image
                Image.asset(
                  'assets/images/body_muscles.png',
                  width: renderW,
                  height: renderH,
                  fit: BoxFit.fill,
                ),
                // Transparent overlay painter
                CustomPaint(
                  size: Size(renderW, renderH),
                  painter: _MuscleOverlayPainter(
                    daysAgoMap: daysAgoMap,
                    selected: _selected,
                    scaleX: scaleX,
                    scaleY: scaleY,
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
