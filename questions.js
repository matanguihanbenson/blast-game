// Question bank for Blast!
// Edit this file anytime to add/update questions.
// Schema:
// { difficulty: string, prompt: string, choices: Array<{ t: string, ok: boolean }> }

window.PHYSICS_QUESTION_BANK = [
  {
    difficulty: 'Easy',
    prompt: 'What is the acceleration due to gravity on Earth (approximately)?',
    choices: [
      { t: '9.8 m/s²', ok: true },
      { t: '4.9 m/s²', ok: false },
      { t: '98 m/s²', ok: false },
      { t: '0.98 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'A net force of 10 N acts on a 2 kg object. What is the acceleration?',
    choices: [
      { t: '5 m/s²', ok: true },
      { t: '20 m/s²', ok: false },
      { t: '0.2 m/s²', ok: false },
      { t: '10 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which quantity is measured in Newtons (N)?',
    choices: [
      { t: 'Force', ok: true },
      { t: 'Mass', ok: false },
      { t: 'Speed', ok: false },
      { t: 'Energy', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'What net force is required to keep a 500 kg object moving at a constant velocity of 10 m/s?',
    choices: [
      { t: '0 N', ok: true },
      { t: '5000 N', ok: false },
      { t: '500 N', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Elma Muros can run 240 m in 30 seconds. What is her speed?',
    choices: [
      { t: '9 m/s', ok: false },
      { t: '8 m/s', ok: true },
      { t: '7 m/s', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'A bag of groceries with a mass of 5 kg is lifted to a height of 2 m. How much potential energy is increased in the bag at this point?',
    choices: [
      { t: '95 Joules', ok: false },
      { t: '98 Joules', ok: true },
      { t: '67 Joules', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which does NOT describe a force?',
    choices: [
      { t: 'It is a scalar quantity', ok: true },
      { t: 'It is measured in pounds', ok: false },
      { t: 'It causes a moving object to change direction', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'All, EXCEPT one, are contact forces.',
    choices: [
      { t: 'Normal force', ok: false },
      { t: 'Friction force', ok: false },
      { t: 'Gravitational force', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'All, EXCEPT one, are field forces.',
    choices: [
      { t: 'Normal force', ok: true },
      { t: 'Magnetic force', ok: false },
      { t: 'Gravitational force', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'What type of force is exerted on an object by a string or rope?',
    choices: [
      { t: 'Applied force', ok: false },
      { t: 'Friction force', ok: false },
      { t: 'Tension force', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'What type of force is exerted on an object perpendicular to the surface with which it is in contact?',
    choices: [
      { t: 'Tension force', ok: false },
      { t: 'Friction force', ok: false },
      { t: 'Normal force', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which BEST illustrates zero net force?',
    choices: [
      { t: 'An object is at rest', ok: true },
      { t: 'An accelerating object', ok: false },
      { t: 'An object in free-fall motion', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'What do you call the diagram that illustrates all the forces acting on an object?',
    choices: [
      { t: 'Venn diagram', ok: false },
      { t: 'Force diagram', ok: false },
      { t: 'Free-body diagram', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Who is the scientist introduced the Three Laws of Motion?',
    choices: [
      { t: 'Aristotle', ok: false },
      { t: 'Albert Einstein', ok: false },
      { t: 'Isaac Newton', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which law of motion says that the harder you kick a ball, the farther it will go?',
    choices: [
      { t: 'First Law', ok: false },
      { t: 'Third Law', ok: false },
      { t: 'Second Law', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Objects in orbit around the Earth (like a satellite) still have net forces acting on them.',
    choices: [
      { t: 'Always true', ok: true },
      { t: 'Sometimes true', ok: false },
      { t: 'Always false', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'What will happen on a moving object that is not acted on by an unbalanced force according to the first law of motion?',
    choices: [
      { t: 'Accelerates', ok: false },
      { t: 'Remains in motion', ok: true },
      { t: 'Changes its momentum', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'If two teams are pulling with the same amount of force in a tug of war, what will happen?',
    choices: [
      { t: 'The left team will win', ok: false },
      { t: 'They will not move at all', ok: true },
      { t: 'The right team will win', ok: false },
      { t: 'Both will fall', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'A car is able to move on the road due to friction. Which type of friction occurs between the wheels of the car and the surface of the road?',
    choices: [
      { t: 'Static friction', ok: true },
      { t: 'Kinetic friction', ok: false },
      { t: 'Elastic friction', ok: false },
      { t: 'Potential friction', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'A box with a mass of 4 kg is at rest on a smooth floor. A force of 0 N is applied to it. What is the acceleration of the box?',
    choices: [
      { t: '0 m/s²', ok: true },
      { t: '4 m/s²', ok: false },
      { t: '1 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'A 2 kg ball is rolling at a constant speed of 6 m/s on a frictionless surface. After 5 seconds, what will be the ball’s speed?',
    choices: [
      { t: '6 m/s', ok: true },
      { t: '11 m/s', ok: false },
      { t: '30 m/s', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'The acceleration due to gravity of Earth is _____________.',
    choices: [
      { t: '9.80 m²/s, downward', ok: false },
      { t: '9.80 km²/s, downward', ok: false },
      { t: '9.80 m/s, downward', ok: false },
      { t: '9.80 m/s², downward', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'If your mass on Earth is 55 kg, what is your mass on the moon?',
    choices: [
      { t: '55 kg', ok: true },
      { t: '55 N', ok: false },
      { t: '550 kg', ok: false },
      { t: '550 N', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which of the following statements is not one of Newton’s Laws of motion?',
    choices: [
      { t: 'In the absence of an unbalanced force, an object moves at constant velocity', ok: false },
      { t: 'For any force there is always an equal but opposite reaction force', ok: false },
      { t: 'The force and the acceleration of a body are towards the same direction', ok: false },
      { t: 'What goes up must come down', ok: true },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'Which of the following is always true about net force?',
    choices: [
      { t: 'It causes motion', ok: false },
      { t: 'Its SI unit is newton', ok: true },
      { t: 'It makes the objects speed up', ok: false },
      { t: 'It is inversely proportional to acceleration', ok: false },
    ],
  },
  {
    difficulty: 'Easy',
    prompt: 'If the force of gravity on a balloon is 3,000 N, and the lift force provided by the atmosphere is 2,900 N, in which direction is the net force acting?',
    choices: [
      { t: 'Upward', ok: false },
      { t: 'Downward', ok: true },
      { t: 'Towards the east', ok: false },
      { t: 'There is no net force', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'The seatbelt of your car protects you from your _______.',
    choices: [
      { t: 'Acceleration', ok: false },
      { t: 'Inertia', ok: false },
      { t: 'Mass', ok: true },
      { t: 'Velocity', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'You are standing on a scale in an elevator. You notice that your weight is decreasing. What can you conclude? The elevator is __________.',
    choices: [
      { t: 'Accelerating upward', ok: false },
      { t: 'Accelerating downward', ok: false },
      { t: 'Moving at constant acceleration upward', ok: false },
      { t: 'Moving at constant acceleration downward', ok: true },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'Which of the following is not consistent with a car that is accelerating? It is _____.',
    choices: [
      { t: 'Moving with an increasing speed', ok: false },
      { t: 'Moving with a decreasing speed', ok: false },
      { t: 'Moving with a high speed', ok: true },
      { t: 'Changing direction', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'If a force of 26 N is exerted on two balls, one with a mass of 0.52 kg and the other with a mass of 0.78 kg, which ball will have the greater acceleration?',
    choices: [
      { t: 'They will both have zero acceleration', ok: false },
      { t: 'They will both accelerate at the same rate', ok: false },
      { t: 'The 0.52 kg ball will have the greatest acceleration', ok: true },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'Which law of motion explains when a magician pulls a tablecloth out from under dishes and glasses on a table without disturbing them?',
    choices: [
      { t: 'Law of inertia', ok: true },
      { t: 'Law of acceleration', ok: false },
      { t: 'Law of interaction', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'If you exert a net force of 8 N on a 2-kg object, what will its acceleration be?',
    choices: [
      { t: '10 m/s²', ok: false },
      { t: '4 m/s²', ok: true },
      { t: '16 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'A force of 20 N acts upon a 5 kg block. What is its acceleration?',
    choices: [
      { t: '4 m/s²', ok: true },
      { t: '10 m/s²', ok: false },
      { t: '5 * m / s ^ 2', ok: false },
      { t: '20 * m / s ^ 2', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'A net force of 20 N is applied to a cart with a mass of 5 kg. What is the acceleration of the cart?',
    choices: [
      { t: '2 m/s²', ok: false },
      { t: '4 m/s²', ok: true },
      { t: '10 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'Two horizontal forces act on a 10 kg box. Force 1 = 30 N to the right. Force 2 = 10 N to the left. What is the acceleration of the box?',
    choices: [
      { t: '1 m/s²', ok: false },
      { t: '2 m/s²', ok: true },
      { t: '4 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'A soccer ball is kicked across a smooth field and moves at a constant speed of 5 m/s. After a few seconds, the player stops touching the ball, and no other forces act on it. How far will the ball travel in 6 seconds after the kick?',
    choices: [
      { t: '30 m', ok: true },
      { t: '11 m', ok: false },
      { t: '5 m', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'A box rests on a frozen pond, which serves as a frictionless horizontal surface. If a fisherman applies a horizontal force with magnitude 48.0 N to the box and produces an acceleration of 3.00 m/s², what is the mass of the box?',
    choices: [
      { t: '12 kg', ok: false },
      { t: '144 kg', ok: true },
      { t: '16 kg', ok: false },
      { t: '0.625 kg', ok: false },
    ],
  },
  {
    difficulty: 'Medium',
    prompt: 'A 0.140 kg baseball traveling 35.0 m/s strikes the catcher’s mitt, which, in bringing the ball to rest, recoils backward 11.0 cm. What was the average force applied by the ball on the glove?',
    choices: [
      { t: '140 N, forward', ok: false },
      { t: '350 N, backward', ok: false },
      { t: '780 N, backward', ok: true },
      { t: '112 N, backward', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'The swimmer moves her hand down and to the left and her body goes forward to the right. What laws of motion can explain this?',
    choices: [
      { t: 'Law of inertia', ok: true },
      { t: 'Law of acceleration', ok: false },
      { t: 'Law of interaction', ok: false },
      { t: 'Law of gravitation', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'In tearing a paper towel or plastic bag from a roll, why is a sharp jerk more effective than a slow pull?',
    choices: [
      { t: 'Because a sharp jerk decreases friction', ok: false },
      { t: 'Because the material has less time to stretch due to inertia', ok: true },
      { t: 'Because gravity becomes stronger', ok: false },
      { t: 'Because the roll becomes lighter', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Before the time of Galileo and Newton, some learned scholars thought that a stone dropped from the top of a tall mast of a moving ship would fall vertically and hit the deck behind the mast by a distance equal to how far the ship had moved forward while the stone was falling. In light of your understanding of Newton’s first law, what do you think about this?',
    choices: [
      { t: 'The stone would land behind the mast because it loses all forward motion', ok: false },
      { t: 'The stone would land in front of the mast', ok: false },
      { t: 'The stone would land near the base of the mast because it keeps the ship’s forward motion', ok: true },
      { t: 'The stone would float in the air', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'If you are in a car at rest that gets hit from behind, you can suffer a serious neck injury called whiplash. What does whiplash have to do with Newton’s first law?',
    choices: [
      { t: 'Your body moves forward because of balanced forces', ok: false },
      { t: 'Your head stays at rest while the car moves, showing inertia', ok: true },
      { t: 'The car stops immediately after impact', ok: false },
      { t: 'Your mass decreases during the collision', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Two skaters push off each other on frictionless ice. Skater A has a mass of 50 kg, and skater B has a mass of 75 kg. Skater A exerts a force of 120 N on skater B. What is the acceleration of skater A?',
    choices: [
      { t: '2.4 m/s²', ok: true },
      { t: '1.6 m/s²', ok: false },
      { t: '0.8 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'If a horse pulls on a calesa at rest, the calesa pulls back equally as much on the horse. Will the calesa be set into motion?',
    choices: [
      { t: 'No, because the forces cancel each other', ok: false },
      { t: 'Yes, because there is a net force acting on the calesa', ok: true },
      { t: 'Yes, because there is a time delay between action and reaction', ok: false },
      { t: 'Yes, because the horse’s pull on the calesa is larger than the calesa’s pull on the horse', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Two carts are connected by a compressed spring and released on a frictionless track. Cart A mass = 2 kg. Cart B mass = 6 kg. If cart A accelerates at 3 m/s² when the spring is released, what is the acceleration of cart B?',
    choices: [
      { t: '1 m/s²', ok: true },
      { t: '3 m/s²', ok: false },
      { t: '9 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'A 15 kg grocery cart is being pushed forward with a force of 45 N, while friction exerts a force of 15 N in the opposite direction. Starting from rest, the cart moves for 4 seconds. How fast is the cart moving after this time?',
    choices: [
      { t: '8 m/s', ok: true },
      { t: '4 m/s', ok: false },
      { t: '12 m/s', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Two students are standing on skateboards facing each other. Student A has a mass of 30 kg, and Student B has a mass of 60 kg. When they push off each other, Student A moves backward with an acceleration of 4 m/s². Assuming no friction, what is the acceleration of Student B?',
    choices: [
      { t: '2 m/s²', ok: true },
      { t: '4 m/s²', ok: false },
      { t: '8 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'A 10 kg box is pulled to the right with a force of 50 N while friction acts to the left with a force of 30 N. What is the acceleration of the box?',
    choices: [
      { t: '1 m/s²', ok: false },
      { t: '2 m/s²', ok: true },
      { t: '5 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Two boxes are connected by a rope on a frictionless surface. Box A has a mass of 3 kg and Box B has a mass of 6 kg. If a force of 27 N pulls the system, what is the acceleration of the system?',
    choices: [
      { t: '3 m/s²', ok: true },
      { t: '4.5 m/s²', ok: false },
      { t: '9 m/s²', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'Which of the following is not in equilibrium?',
    choices: [
      { t: 'A crate stationary on an incline', ok: false },
      { t: 'A car climbing a hill at constant speed', ok: false },
      { t: 'A car turning a corner at constant speed', ok: false },
      { t: 'All examples show objects in equilibrium', ok: true },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'In outer space, a constant net force of magnitude 140 N is exerted on a 32.5 kg probe initially at rest. What acceleration does this force produce, and how far does the probe travel in 10.0 s?',
    choices: [
      { t: '2.15 m/s²; 107 m', ok: false },
      { t: '4.31 m/s²; 215 m', ok: true },
      { t: '0.231 m/s²; 23.1 m', ok: false },
      { t: '3.25 m/s²; 163 m', ok: false },
    ],
  },
  {
    difficulty: 'Difficult',
    prompt: 'An adult 68.0 kg cheetah can accelerate from rest to 20.1 m/s in 2.00 s. Assuming constant acceleration, what is the net external force causing this acceleration, and what exerts this force on the cheetah?',
    choices: [
      { t: '136 N; the wind', ok: false },
      { t: '683 N; the ground', ok: true },
      { t: '6800 N; the cheetah’s muscles alone', ok: false },
      { t: '204 N; gravity', ok: false },
    ],
  },
];
