#!/usr/bin/env node

// JavaScript Crash Course - Interactive Learning Tool
console.log('🚀 JavaScript Crash Course');
console.log('========================\n');

const exercises = [
    { id: '01', name: 'Variables & Data Types', file: './exercises/01-variables.js' },
    { id: '02', name: 'Functions', file: './exercises/02-functions.js' },
    { id: '03', name: 'Objects & Arrays', file: './exercises/03-objects-arrays.js' },
    { id: '04', name: 'Async JavaScript', file: './exercises/04-async.js' },
    { id: '05', name: 'Classes & Prototypes', file: './exercises/05-classes-prototypes.js' }
];

function displayMenu() {
    console.log('Available exercises:');
    exercises.forEach(exercise => {
        console.log(`  ${exercise.id}. ${exercise.name}`);
    });
    console.log('  all. Run all exercises');
    console.log('  q. Quit\n');
}

async function runExercise(exerciseId) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    if (!exercise) {
        console.log('❌ Exercise not found!\n');
        return;
    }

    console.log(`\n🎯 Running: ${exercise.name}`);
    console.log('='.repeat(40));
    
    try {
        // Import and run the exercise
        delete require.cache[require.resolve(exercise.file)];
        require(exercise.file);
        console.log('\n✅ Exercise completed!\n');
    } catch (error) {
        console.error('❌ Error running exercise:', error.message);
        console.log('');
    }
}

async function runAllExercises() {
    console.log('\n🏃‍♂️ Running all exercises...\n');
    
    for (const exercise of exercises) {
        await runExercise(exercise.id);
        // Add a small delay between exercises
        await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('🎉 All exercises completed!\n');
}

// Check if specific exercise was requested via command line
const args = process.argv.slice(2);
if (args.length > 0) {
    const requestedExercise = args[0];
    
    if (requestedExercise === 'all') {
        runAllExercises().then(() => process.exit(0));
    } else {
        runExercise(requestedExercise).then(() => process.exit(0));
    }
} else {
    // Interactive mode
    const readline = require('readline');
    
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    function promptUser() {
        displayMenu();
        rl.question('Choose an exercise (or "q" to quit): ', async (answer) => {
            const choice = answer.trim().toLowerCase();
            
            if (choice === 'q' || choice === 'quit') {
                console.log('👋 Happy coding!');
                rl.close();
                return;
            }
            
            if (choice === 'all') {
                await runAllExercises();
            } else {
                await runExercise(choice);
            }
            
            promptUser();
        });
    }
    
    promptUser();
}