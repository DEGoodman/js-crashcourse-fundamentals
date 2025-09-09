// Asynchronous JavaScript Practice

console.log('=== Callbacks ===');

// 1. Basic callback pattern
function fetchData(callback) {
    setTimeout(() => {
        const data = { id: 1, name: 'Sample Data' };
        callback(null, data);
    }, 1000);
}

fetchData((error, data) => {
    if (error) {
        console.error('Error:', error);
    } else {
        console.log('Callback result:', data);
    }
});

// 2. Promises
console.log('\n=== Promises ===');

function fetchDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.3;
            if (success) {
                resolve({ id: 2, name: 'Promise Data' });
            } else {
                reject(new Error('Failed to fetch data'));
            }
        }, 1500);
    });
}

fetchDataPromise()
    .then(data => {
        console.log('Promise resolved:', data);
        return data.name.toUpperCase();
    })
    .then(uppercaseName => {
        console.log('Chained then:', uppercaseName);
    })
    .catch(error => {
        console.error('Promise rejected:', error.message);
    });

// 3. Async/Await
console.log('\n=== Async/Await ===');

async function fetchDataAsync() {
    try {
        console.log('Starting async fetch...');
        const data = await fetchDataPromise();
        console.log('Async/await result:', data);
        return data;
    } catch (error) {
        console.error('Async error:', error.message);
        throw error;
    }
}

// 4. Multiple async operations
async function fetchMultipleData() {
    try {
        console.log('\nFetching multiple data sources...');
        
        // Sequential
        console.log('Sequential fetch:');
        const data1 = await fetchDataPromise();
        const data2 = await fetchDataPromise();
        console.log('Sequential results:', { data1, data2 });
        
        // Parallel
        console.log('Parallel fetch:');
        const [parallelData1, parallelData2] = await Promise.all([
            fetchDataPromise(),
            fetchDataPromise()
        ]);
        console.log('Parallel results:', { parallelData1, parallelData2 });
        
    } catch (error) {
        console.error('Multiple fetch error:', error.message);
    }
}

// 5. Promise utility methods
async function promiseUtilities() {
    console.log('\n=== Promise Utilities ===');
    
    const promises = [
        new Promise(resolve => setTimeout(() => resolve('Fast'), 100)),
        new Promise(resolve => setTimeout(() => resolve('Medium'), 500)),
        new Promise(resolve => setTimeout(() => resolve('Slow'), 1000))
    ];
    
    // Promise.race - first to complete
    const fastest = await Promise.race(promises);
    console.log('Promise.race result:', fastest);
    
    // Promise.allSettled - all results regardless of success/failure
    const mixedPromises = [
        Promise.resolve('Success'),
        Promise.reject(new Error('Failure')),
        Promise.resolve('Another success')
    ];
    
    const allSettled = await Promise.allSettled(mixedPromises);
    console.log('Promise.allSettled:', allSettled);
}

// Execute async functions
fetchDataAsync();
setTimeout(() => fetchMultipleData(), 2000);
setTimeout(() => promiseUtilities(), 4000);

console.log('This runs immediately (synchronous)');

// 6. Event loop demonstration
console.log('\n=== Event Loop Demo ===');

console.log('1: Start');

setTimeout(() => console.log('2: setTimeout'), 0);

Promise.resolve().then(() => console.log('3: Promise'));

console.log('4: End');