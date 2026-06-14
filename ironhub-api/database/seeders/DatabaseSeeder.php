<?php
namespace Database\Seeders;

use App\Models\User;
use App\Models\Exercise;
use App\Models\Supplement;
use App\Models\GymLocation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {
    public function run(): void {

        // Admin
        User::create([
            'name'     => 'Admin IronHub',
            'email'    => 'admin@ironhub.ma',
            'password' => Hash::make('password123'),
            'role'     => 'admin',
            'phone'    => '0612345678',
        ]);

        // Membres test
        $members = [
            ['Yassine Boukhari', 'yassine@test.ma', '0611111111'],
            ['Sara El Fassi',    'sara@test.ma',    '0622222222'],
            ['Omar Benjelloun',  'omar@test.ma',    '0633333333'],
        ];
        foreach ($members as [$name, $email, $phone]) {
            User::create([
                'name'     => $name,
                'email'    => $email,
                'password' => Hash::make('password123'),
                'role'     => 'member',
                'phone'    => $phone,
            ]);
        }

        // Exercices
        $exercises = [
            ['Bench Press',    'Chest',     'intermediate', 4, '8-10', '90s',  'Barbell'],
            ['Push-ups',       'Chest',     'beginner',     3, '15',   '60s',  'None'],
            ['Pull-ups',       'Back',      'intermediate', 4, '6-8',  '90s',  'Pull-up bar'],
            ['Deadlift',       'Back',      'advanced',     3, '5',    '120s', 'Barbell'],
            ['Squat',          'Legs',      'intermediate', 4, '8-10', '120s', 'Barbell'],
            ['Leg Press',      'Legs',      'beginner',     4, '10',   '90s',  'Machine'],
            ['Bicep Curl',     'Arms',      'beginner',     3, '12',   '60s',  'Dumbbell'],
            ['Tricep Dip',     'Arms',      'intermediate', 3, '10-12','60s',  'Parallel bars'],
            ['Military Press', 'Shoulders', 'intermediate', 4, '8',    '90s',  'Barbell'],
            ['Plank',          'Abs',       'beginner',     3, '60s',  '45s',  'None'],
        ];
        foreach ($exercises as [$name, $muscle, $diff, $sets, $reps, $rest, $equipment]) {
            Exercise::create([
                'name'         => $name,
                'muscle_group' => $muscle,
                'difficulty'   => $diff,
                'sets'         => $sets,
                'reps'         => $reps,
                'rest_time'    => $rest,
                'equipment'    => $equipment,
            ]);
        }

        // Suppléments
        $supps = [
            ['Whey Protein',         'Protéine rapide pour récupération musculaire', 'both', 349, 95],
            ['Creatine Monohydrate', 'Augmente la force et la puissance',            'bulk', 189, 90],
            ['Mass Gainer',          'Formule high-calorie pour prise de masse',     'bulk', 449, 85],
            ['L-Carnitine',          'Convertit les graisses en énergie',            'cut',  149, 88],
            ['BCAA',                 'Acides aminés pour la récupération',           'both', 199, 80],
            ['Fat Burner',           'Formule thermogénique pour brûler les graisses','cut', 229, 75],
        ];
        foreach ($supps as [$name, $desc, $for, $price, $pct]) {
            Supplement::create([
                'name'             => $name,
                'description'      => $desc,
                'recommended_for'  => $for,
                'price'            => $price,
                'match_percentage' => $pct,
            ]);
        }

        GymLocation::create([
            'name'          => 'IronHub Tanger',
            'address'       => '12 Rue Ibn Batouta, Tanger',
            'city'          => 'Tanger',
            'country'       => 'Maroc',
            'latitude'      => 35.7667,
            'longitude'     => -5.7999,
            'phone'         => '+212 539 000 111',
            'opening_hours' => '06:00 – 22:00 (7j/7)',
        ]);
    }
}