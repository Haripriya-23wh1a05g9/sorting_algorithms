const output = document.getElementById("output");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getArray() {
    const val = document.getElementById("arrayInput").value.trim();
    if (!val) {
        alert("Enter an array!");
        return null;
    }
    const arr = val.split(",").map(Number);
    if (arr.some(isNaN)) {
        alert("Only numbers allowed");
        return null;
    }
    return arr;
}

function format(arr) {
    return `[ ${arr.join(", ")} ]`;
}

// ================= COMPLEXITY DISPLAY =================
function showComplexity(timeComplexity, spaceComplexity) {
    output.innerHTML += `<div class="complexity">
        <b>Time Complexity:</b> ${timeComplexity}<br>
        <b>Space Complexity:</b> ${spaceComplexity}
    </div>`;
}

// ================= BUBBLE SORT =================
async function bubbleSort() {
    let arr = getArray();
    if (!arr) return;

    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = 1;

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            let a = arr[j];
            let b = arr[j + 1];

            output.innerHTML += `<div class="step"><b>Step ${step}</b><br>
                Compare ${a} and ${b}<br>
                Check: ${a} > ${b} ?</div>`;
            step++;
            await sleep(300);

            if (a > b) {
                output.innerHTML += `<div class="step true">${a} > ${b} → TRUE (Swap)</div>`;
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            } else {
                output.innerHTML += `<div class="step false">${a} > ${b} → FALSE (No Swap)</div>`;
            }

            output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
            await sleep(400);
        }
    }

    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n), Average: O(n²), Worst: O(n²)", "O(1)");
}

// ================= SELECTION SORT =================
async function selectionSort() {
    let arr = getArray();
    if (!arr) return;

    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = 1;

    for (let i = 0; i < arr.length - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < arr.length; j++) {
            output.innerHTML += `<div class="step"><b>Step ${step}</b><br>
                Compare ${arr[j]} and ${arr[minIndex]}<br>
                Check: ${arr[j]} < ${arr[minIndex]} ?</div>`;
            step++;
            await sleep(300);

            if (arr[j] < arr[minIndex]) {
                output.innerHTML += `<div class="step true">TRUE → New minimum found</div>`;
                minIndex = j;
            } else {
                output.innerHTML += `<div class="step false">FALSE</div>`;
            }

            output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        }

        if (minIndex !== i) {
            output.innerHTML += `<div class="step true">Swap ${arr[i]} and ${arr[minIndex]}</div>`;
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        } else {
            output.innerHTML += `<div class="step false">No Swap needed</div>`;
        }

        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        await sleep(400);
    }

    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n²), Average: O(n²), Worst: O(n²)", "O(1)");
}

// ================= INSERTION SORT =================
async function insertionSort() {
    let arr = getArray();
    if (!arr) return;

    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = 1;

    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;

        output.innerHTML += `<div class="step"><b>Step ${step}</b><br>Take ${key} for insertion</div><br>`;
        step++;
        await sleep(300);

        while (j >= 0) {
            output.innerHTML += `<div class="step"><b>Step ${step}</b><br>
                Compare ${arr[j]} and ${key}<br>
                Check: ${arr[j]} > ${key} ?</div>`;
            step++;
            await sleep(300);

            if (arr[j] > key) {
                output.innerHTML += `<div class="step true">TRUE → Shift ${arr[j]} right</div>`;
                arr[j + 1] = arr[j];
                output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
                j--;
                await sleep(300);
            } else {
                output.innerHTML += `<div class="step false">FALSE → Stop shifting</div><br>`;
                break;
            }
        }

        arr[j + 1] = key;
        output.innerHTML += `<div class="step"><b>Step ${step}</b><br>Place ${key} → ${format(arr)}</div><br>`;
        step++;
        await sleep(400);
    }

    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n), Average: O(n²), Worst: O(n²)", "O(1)");
}

// ================= QUICK SORT =================
async function quickSortWrapper() {
    let arr = getArray();
    if (!arr) return;
    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = { value: 1 };
    await quickSort(arr, 0, arr.length - 1, step);
    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n log n), Average: O(n log n), Worst: O(n²)", "O(log n)");
}

async function quickSort(arr, low, high, step) {
    if (low < high) {
        let pi = await partition(arr, low, high, step);
        await quickSort(arr, low, pi - 1, step);
        await quickSort(arr, pi + 1, high, step);
    }
}

async function partition(arr, low, high, step) {
    let pivot = arr[high];
    output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>Pivot = ${pivot}</div><br>`;
    step.value++;
    let i = low - 1;

    for (let j = low; j < high; j++) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Compare ${arr[j]} and pivot ${pivot}<br>
            Check: ${arr[j]} <= ${pivot} ?</div>`;
        step.value++;
        await sleep(300);

        if (arr[j] <= pivot) {
            output.innerHTML += `<div class="step true">${arr[j]} <= ${pivot} → TRUE (Swap)</div>`;
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        } else {
            output.innerHTML += `<div class="step false">${arr[j]} <= ${pivot} → FALSE (No Swap)</div>`;
        }

        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        await sleep(300);
    }

    output.innerHTML += `<div class="step">Swap pivot ${arr[high]} with ${arr[i + 1]}</div>`;
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
    step.value++;
    await sleep(400);

    return i + 1;
}

// ================= MERGE SORT =================
async function mergeSortWrapper() {
    let arr = getArray();
    if (!arr) return;
    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = { value: 1 };
    await mergeSort(arr, 0, arr.length - 1, step);
    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n log n), Average: O(n log n), Worst: O(n log n)", "O(n)");
}

async function mergeSort(arr, l, r, step) {
    if (l < r) {
        let m = Math.floor((l + r) / 2);
        await mergeSort(arr, l, m, step);
        await mergeSort(arr, m + 1, r, step);
        await merge(arr, l, m, r, step);
    }
}

async function merge(arr, l, m, r, step) {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
        Merge left ${format(left)} and right ${format(right)}</div><br>`;
    step.value++;
    await sleep(300);

    while (i < left.length && j < right.length) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Compare ${left[i]} and ${right[j]}<br>
            Check: ${left[i]} <= ${right[j]} ?</div>`;
        step.value++;
        await sleep(300);

        if (left[i] <= right[j]) {
            output.innerHTML += `<div class="step true">${left[i]} <= ${right[j]} → TRUE</div>`;
            arr[k] = left[i];
            i++;
        } else {
            output.innerHTML += `<div class="step false">${left[i]} <= ${right[j]} → FALSE</div>`;
            arr[k] = right[j];
            j++;
        }

        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        k++;
        await sleep(300);
    }

    while (i < left.length) {
        arr[k] = left[i];
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Copy remaining left ${left[i]} → Result: ${format(arr)}</div><br>`;
        step.value++;
        i++; k++;
        await sleep(300);
    }

    while (j < right.length) {
        arr[k] = right[j];
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Copy remaining right ${right[j]} → Result: ${format(arr)}</div><br>`;
        step.value++;
        j++; k++;
        await sleep(300);
    }
}

// ================= HEAP SORT =================
async function heapSortWrapper() {
    let arr = getArray();
    if (!arr) return;
    output.innerHTML = `<div class="step">Initial Array: ${format(arr)}</div><br>`;
    let step = { value: 1 };
    let n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(arr, n, i, step);
    }

    for (let i = n - 1; i >= 0; i--) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Swap ${arr[0]} and ${arr[i]}</div>`;
        [arr[0], arr[i]] = [arr[i], arr[0]];
        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        step.value++;
        await heapify(arr, i, 0, step);
    }

    output.innerHTML += `<div class="final">Final Sorted Array: ${format(arr)}</div>`;
    showComplexity("Best: O(n log n), Average: O(n log n), Worst: O(n log n)", "O(1)");
}

async function heapify(arr, n, i, step) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Compare ${arr[l]} and ${arr[largest]}<br>
            Check: ${arr[l]} > ${arr[largest]} ?</div>`;
        step.value++;
        await sleep(300);
        if (arr[l] > arr[largest]) {
            output.innerHTML += `<div class="step true">${arr[l]} > ${arr[largest]} → TRUE</div>`;
            largest = l;
        } else {
            output.innerHTML += `<div class="step false">${arr[l]} > ${arr[largest]} → FALSE</div>`;
        }
        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
    }

    if (r < n) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Compare ${arr[r]} and ${arr[largest]}<br>
            Check: ${arr[r]} > ${arr[largest]} ?</div>`;
        step.value++;
        await sleep(300);
        if (arr[r] > arr[largest]) {
            output.innerHTML += `<div class="step true">${arr[r]} > ${arr[largest]} → TRUE</div>`;
            largest = r;
        } else {
            output.innerHTML += `<div class="step false">${arr[r]} > ${arr[largest]} → FALSE</div>`;
        }
        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
    }

    if (largest !== i) {
        output.innerHTML += `<div class="step"><b>Step ${step.value}</b><br>
            Swap ${arr[i]} and ${arr[largest]}</div>`;
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        output.innerHTML += `<div class="step">Result: ${format(arr)}</div><br>`;
        step.value++;
        await heapify(arr, n, largest, step);
    }
}
