METHODOLOGY
This chapter presents the methods and procedures used in the design, development, and evaluation of the Blast! system. The study employs a developmental research design, which focuses on the systematic creation, testing, and refinement of a technological solution through iterative prototyping and evaluation. This approach is appropriate for the study, as its primary objective is to develop a functional and engaging 2D action-defense game that is playable on both desktop browsers and Android devices and that supports physics learning through gameplay.

Developmental research supports continuous improvement through repeated testing and refinement. In the case of Blast!, this design helps ensure that core gameplay systems (waves, enemies, combat, power-ups, and progression) remain fun, responsive, and stable while the educational component is meaningful and usable. The game integrates physics questions as a learning activity, where correct answers reward the player with power-ups that can be used during battles. The user interface is optimized for landscape mobile play using touch controls to support both playability and quick question interaction.

Methodology Used
This study adopts the Rapid Application Development (RAD) model as the primary software development methodology. RAD is an iterative and user-centered approach that emphasizes rapid prototyping, continuous testing, and frequent refinement throughout the development cycle. Unlike sequential models, RAD allows gameplay mechanics, UI elements, and performance optimizations to be adjusted and improved without restarting the entire project.

The selection of RAD for the Blast! system is based on the need for frequent playtesting and refinement. Since game quality depends strongly on user experience, the interface and gameplay loop must be tested repeatedly to ensure clarity, responsiveness, balance, and performance—especially on mobile devices. RAD supports early validation of critical features such as touch controls, wave pacing, enemy behavior, collision accuracy, and visual feedback.

Through the RAD methodology, Blast! features—including level selection, wave-based combat, enemy spawning, power-up effects, and HUD feedback—are iteratively designed, developed, and refined based on functional testing and playtesting sessions.

For the Blast! system, the Rapid Application Development model follows five key phases:
Requirements Planning
User Design
Construction
Deployment
Cutover
These phases provide a structured yet flexible framework for system development while allowing continuous improvement throughout implementation.

Figure 1. Rapid Application Development Model
Technical Flow
	
Requirements Planning
In this initial phase, the scope and objectives of the Blast! system are clearly defined in alignment with its goal of delivering a fun, responsive, and replayable wave-based defense game that also functions as an interactive learning tool for physics. This phase focuses on identifying system functionalities, learning objectives, user experience goals, platform constraints, and technical requirements.

The system is designed to perform three primary functions:
provide a playable game loop that allows the player to defend the castle through multiple waves of enemies;
deliver responsive controls and clear visual feedback for both desktop and touch-based mobile play; and
support progression through level selection and completion tracking while rewarding correct physics answers with power-ups.

The intended users of the system include students and casual players using desktop browsers and Android phones/tablets. Their requirements are analyzed to ensure that the game is accessible, easy to learn, and visually readable on different screen sizes, and that the physics questions are clearly presented and appropriately challenging.

During this phase, hardware and software requirements are identified, including device performance constraints, touch input considerations, screen orientation (landscape), and offline capability for play without continuous connectivity. System limitations such as performance on low-end devices, varying screen resolutions, and touch input accuracy are also documented.

In addition, measurable acceptance criteria are established to guide development and evaluation. Examples include stable frame rate during active gameplay, responsive input behavior (no missed taps or stuck movement), clear readability of the HUD on small screens, and consistent wave progression without soft-locks.

For the learning component, acceptance criteria include correct question validation (accurate answer checking), clear feedback for correct/incorrect responses, and a reward system that consistently grants power-ups only when answers are correct.

User Design
The user design phase focuses on creating a clear, game-like user interface suitable for fast decision-making during play. Interface design prioritizes readability, minimal clutter, and immediate feedback for player actions.

Wireframes and interactive prototypes are created to represent the main game flow: splash screen, welcome screen, level selection map, and in-game battle UI. Prototypes include the HUD (player HP, lives, and castle HP), the joystick and attack button layout for mobile, wave announcements, and power-up indicators. These prototypes are reviewed and refined to ensure that the gameplay remains understandable under pressure and that touch targets are comfortable for mobile users.

To support physics learning, prototypes also include a question-and-answer interaction flow that can appear at appropriate moments (e.g., between waves, when earning rewards, or when selecting power-ups). The design emphasizes readability of the question text, clear answer choices, and immediate feedback that explains whether the answer is correct, while minimizing disruption to gameplay.

All prototypes undergo iterative revisions based on playtesting feedback and functional validation before proceeding to full system implementation.

This phase also defines UI and accessibility considerations such as consistent button sizing, touch target spacing, readable typography, and color contrast. Landscape-first layout decisions are validated to avoid overlap on different aspect ratios and to ensure safe-area compatibility on modern Android devices.

Construction
The construction phase involves the development and integration of all major components of the Blast! system, following the defined flow from level selection to battle gameplay.

The game is developed using standard web technologies (HTML, CSS, and JavaScript) and packaged for Android distribution using a cross-platform wrapper. The game loop is implemented using requestAnimationFrame to ensure smooth animation and timing consistency. Gameplay systems include enemy spawning, movement and attack behavior, projectiles, hit detection, damage application, and wave progression.

Implementation is organized around reusable game components (player, enemies, projectiles, power-ups, HUD), with consistent timing and state updates handled through the main loop. UI screens are built as lightweight views that are shown/hidden to avoid unnecessary navigation complexity.

The UI layer includes multi-screen navigation, responsive scaling for different devices, touch controls (virtual joystick and action button), and feedback effects (damage text, hit effects, power-up timers, and wave announcements). Progression data such as unlocked levels and completion state may be stored locally on-device to provide continuity between sessions.

The educational component is implemented through a physics question module. This module presents questions, validates answers, and triggers reward logic (granting specific power-ups or power-up opportunities). Question presentation and feedback are designed to be quick and readable, with consistent input handling on both desktop and mobile.

Performance and reliability measures include minimizing layout thrashing, using GPU-friendly transforms, handling safe-area insets for mobile devices, and ensuring consistent collision and range calculations across platforms.

For Android packaging, the same web build is bundled into a native container and configured for landscape orientation and immersive fullscreen. This reduces platform divergence and ensures that gameplay behavior remains consistent between browser and mobile builds.

Deployment
The deployment phase involves system integration testing and controlled evaluation. Blast! is tested across target browsers and Android devices to assess responsiveness, performance, and usability.

Functional testing is conducted to verify correct enemy spawning and wave progression, power-up behavior and duration, collision accuracy, UI transitions, and win/lose conditions. Compatibility testing ensures that touch controls behave reliably and that the game remains playable in landscape mode with safe-area handling.

User Acceptance Testing (UAT) may be performed using ISO/IEC 25010:2011 quality characteristics adapted to a game context, focusing on functionality, usability, reliability, performance efficiency, and compatibility. Playtesting sessions are conducted to evaluate game feel, difficulty pacing, UI clarity, and overall enjoyment.

Testing and Evaluation Procedure
The evaluation of Blast! is conducted through a combination of functional testing, compatibility testing, performance testing, and structured playtesting:

Functional Testing
Functional testing verifies that core mechanics behave as intended. Test scenarios include starting and completing a level, wave transitions, enemy spawning, player damage and defeat states, castle damage, power-up acquisition and expiration, and UI state changes (pause/return/back).

Compatibility Testing
Compatibility testing validates correct behavior across major desktop browsers and Android devices. Particular focus is placed on touch input stability, safe-area rendering, and landscape layout consistency.

Performance Testing
Performance testing focuses on responsiveness and stability during gameplay. Metrics observed include frame rate stability, dropped frames during heavy enemy waves, input responsiveness, and resource usage (e.g., excessive DOM growth). Observations are used to guide optimization and prevent gameplay stutter.

Playtesting and User Acceptance
Playtesting sessions are conducted using a structured checklist and short questionnaire. Participants are asked to complete one or more levels and provide feedback on control feel, UI clarity, difficulty pacing, and overall enjoyment. Findings are used to refine balancing and UI feedback.

For the physics-learning aspect, playtesting also gathers feedback on clarity of questions, appropriateness of difficulty, perceived connection between answering and rewards, and whether the question flow supports learning without causing frustration.

Learning-Oriented Evaluation (Optional)
If conducted in an academic setting, evaluation may include simple pre- and post-activity checks (e.g., short quizzes aligned with the question set) or in-game accuracy metrics (correct vs. incorrect answers per session) to estimate whether repeated play supports understanding of targeted physics concepts.

ISO/IEC 25010:2011 Criteria Mapping (Adapted)
Functionality: correctness of mechanics, progression, and state changes.
Usability: ease of learning controls, readability of UI, comfort of touch targets.
Reliability: absence of crashes/soft-locks, predictable wave flow, consistent state restoration.
Performance Efficiency: stable animation timing, acceptable load times, smooth transitions.
Compatibility: consistent behavior across browsers/devices and Android packaging.

Cutover
The cutover phase represents the transition of Blast! from development to release readiness. After successful testing and validation, the finalized system is prepared for distribution.

For web distribution, the build is packaged and hosted for browser play. For Android distribution, the application is packaged and signed, and platform-specific settings are finalized (immersive fullscreen, landscape lock, and asset bundling). Basic user guidance such as controls and objective explanations are prepared to support players.

Completion of the cutover phase marks the readiness of Blast! as a functional and playable 2D wave-defense game suitable for public use.

Functional Requirements
The Blast! system will include the following core functionalities:

| Feature | Description |
|---|---|
| Multi-Screen Flow | Provides the player with a complete flow from splash screen to welcome screen, level selection, and gameplay. |
| Level Selection and Progression | Allows the player to select levels and tracks completion/unlock progress across sessions. |
| Wave-Based Combat | Spawns enemies in waves with a clear wave indicator and pacing between waves. |
| Player Attack and Projectiles | Allows the player to attack using a button/key and generates projectile behavior with hit detection. |
| Enemy Behavior | Implements enemy movement, attack logic, and damage interactions with the player and castle. |
| Health and Lives System | Tracks player HP, lives, and castle HP with clear HUD indicators and defeat conditions. |
| Power-Up System | Provides time-limited power-ups (e.g., critical hits, piercing, slow, double) with visual timers. |
| Physics Question Module | Presents physics questions with multiple-choice answers and validates responses. |
| Learning-Reward Integration | Grants power-ups (or power-up selection opportunities) when the player answers physics questions correctly. |
| Question Feedback | Provides immediate feedback for correct/incorrect answers and, when applicable, a brief explanation to reinforce learning. |
| Touch Controls (Mobile) | Provides an on-screen joystick and action button optimized for landscape mobile play. |
| Responsive UI | Adapts UI layout and scaling to different screen sizes and safe-area insets. |
| Visual Feedback Effects | Displays hit effects, damage numbers, and wave announcements to improve clarity and game feel. |
| Audio/Feedback (Optional) | Supports sound effects and feedback cues, with the ability to mute or adjust volume. |
| Pause and Navigation Controls | Allows pausing/returning to menus without breaking game state. |
| Performance Stability | Maintains smooth animation and consistent timing across devices through optimized rendering. |
| Quiz Clash Multiplayer Mode | Provides an online multiplayer mode where two players compete by answering physics questions and attacking each other’s castle. |
| Room Creation and Join by Code | Allows players to create a room and share a short room code for another player to join. |
| Presence and Session Handling | Tracks player presence in a room and supports safe leave/cleanup behavior when a player exits. |
| Category Selection and Negotiation | Allows players to pick categories; resolves mismatches via a fair selection mechanism (e.g., coin toss) to lock a single category for the match. |
| Match Staging (Ready-Up) | Includes a lobby staging step where both players must confirm readiness before the match starts. |
| Synchronized Match Start and Timer | Ensures round start time and countdown are consistent across both players (server-time based). |
| Synchronized Question Delivery | Ensures both players receive the same question set/order for fairness (deterministic selection). |
| Answer Submission and Round Resolution | Collects player answers, evaluates correctness and response speed, and determines round winner. |
| Castle Damage and Win/Lose State | Applies damage based on round outcome and ends the match when a castle reaches zero. |
| Multiplayer Feedback and Effects | Displays round status, countdowns, and attack feedback so players can understand outcomes in real time. |
| Authentication Mode (Configurable) | Supports a configurable approach to identity (e.g., Anonymous Auth when enabled), with a safe fallback identifier for development or permissive rules. |

Table 1. Functional Requirements

Non-Functional Requirements
To support a consistent player experience, Blast! also targets the following non-functional requirements:
Usability and Readability
The HUD and wave announcements must remain readable on small screens in landscape orientation.
Responsiveness
Touch and desktop inputs must respond promptly with minimal missed actions.
Performance Efficiency
Gameplay should remain smooth during wave peaks through efficient rendering and update logic.
Reliability
The game should avoid soft-lock conditions, and progression should not be lost unexpectedly.
Maintainability
Game logic should be organized so that balancing and feature adjustments can be made without large refactors.

Network Reliability (Multiplayer)
Multiplayer sessions should remain stable under typical mobile network conditions, with clear UI feedback when a connection is interrupted.
Low Latency Synchronization (Multiplayer)
Multiplayer state updates should feel near real-time so that timers, rounds, and results remain consistent for both players.
Privacy and Data Minimization
The system should avoid collecting personal data; online multiplayer identifiers should be non-identifying (e.g., display names and session IDs).

System Architecture Overview
The Blast! system architecture is designed as a lightweight, client-side game application that can run in a browser and be packaged as an Android app.

At the core of the system is a JavaScript-driven game loop responsible for updating entities (player, enemies, projectiles, effects), handling collisions, and managing wave progression. The presentation layer uses HTML/CSS for UI screens and HUD elements, along with sprite animations and visual effects drawn via DOM elements and GPU-friendly transforms.

Alongside the combat loop, the system includes a question module responsible for selecting and presenting physics questions, validating answers, and triggering reward outcomes. This module integrates with the game state so that rewards (power-ups) are granted consistently and cannot be exploited through unintended repeated triggers.

Input handling supports both desktop (keyboard/mouse) and mobile (touch controls). Progress and settings data may be stored locally to enable continuity between sessions. For Android deployment, the web app is bundled into a native container that provides fullscreen/landscape behavior while retaining the same core codebase.

This architecture prioritizes responsiveness, maintainability, and cross-platform consistency while remaining simple enough to iterate quickly during development.

Project Timeline
The implementation of the Blast! system is structured across five main RAD phases:

Requirements Planning
This phase includes the definition of game objectives, target platforms, core mechanics, and technical constraints.
User Design
This phase focuses on UI wireframes/prototypes, control layout, feedback effects, and playability validation.
Construction
This stage involves implementing gameplay systems, UI screens, animations, and performance optimizations.
Deployment
This phase covers cross-device testing, playtesting, bug fixing, balancing, and release candidate validation.
Cutover
This phase finalizes packaging and distribution (web hosting and Android builds), documentation, and release readiness.

Project progress is monitored using a Gantt chart that outlines task schedules, dependencies, and assigned responsibilities.

Ethical Considerations
The development and implementation of the Blast! system adhere to ethical standards and responsible software practices. The game is designed to operate without collecting unnecessary personal data. If progress is stored locally, it remains on-device and is not transmitted to external servers by default.

Testing activities involving users are conducted with informed consent, and participation in playtesting sessions is voluntary. The project aims to keep the game content appropriate and non-harmful, and UI design considers accessibility factors such as readable text, clear contrast, and sufficiently large touch targets.

Third-party assets used in the game are included with respect to their license terms, and any required attributions are preserved where applicable.

The system does not intentionally include content that promotes harm or harassment. If the game is deployed to younger audiences, design choices should avoid manipulative monetization patterns and maintain clear, age-appropriate presentation.

As an educational game, the system aims to support learning without penalizing students unfairly. Question difficulty should be appropriate to the intended grade level, and the reward system should encourage participation rather than discourage learners through excessive punishment for incorrect answers.

Summary
The Blast! system follows a developmental research design supported by the Rapid Application Development (RAD) model. The methodology emphasizes iterative prototyping, playtesting, usability validation, and functional testing to ensure a fun, responsive, and stable wave-based defense game across web and Android platforms while supporting physics learning through question-based rewards. Functional requirements cover the gameplay loop, touch-friendly UI, progression, performance, and the physics question module that grants power-ups for correct answers. The architecture uses a client-side game loop with responsive UI screens, a question-and-reward module, and optional Android packaging. Ethical considerations prioritize privacy, responsible testing, accessibility, appropriate educational difficulty, and proper asset licensing.



