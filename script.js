// ==========================================
// LINUX DSA ACADEMY
// ==========================================

const topics = {
    intro: {
        title: "Introduction to Data Structures and Algorithms",
        icon: "◈",
        desc: "Understand how data is organized and how algorithms solve computational problems.",
        concepts: [
            ["Data Structure", "A method of organizing and storing data."],
            ["Algorithm", "A sequence of instructions used to solve a problem."],
            ["Linear Structure", "Data arranged in a sequence."],
            ["Nonlinear Structure", "Data arranged in a hierarchy or network."],
            ["Static Structure", "A structure with a fixed size."],
            ["Dynamic Structure", "A structure that can grow or shrink."],
            ["Time Complexity", "Measures how running time grows with input."],
            ["Space Complexity", "Measures memory requirements."],
            ["O(1)", "Constant time complexity."],
            ["O(n)", "Linear time complexity."],
            ["O(log n)", "Logarithmic time complexity."],
            ["O(n²)", "Quadratic time complexity."]
        ],
        example: "An array stores student grades, while a sorting algorithm arranges those grades from lowest to highest."
    },

    array: {
        title: "Array",
        icon: "▤",
        desc: "An array stores multiple elements using indexed positions.",
        concepts: [
            ["Traversal", "Visit each element."],
            ["Insertion", "Add an element."],
            ["Deletion", "Remove an element."],
            ["Searching", "Find an element."],
            ["Updating", "Change an existing value."],
            ["Multidimensional Array", "An array containing rows and columns."]
        ],
        example: "Student grades = [90, 85, 95, 88]. The value 90 is at index 0."
    },

    stack: {
        title: "Stack",
        icon: "▥",
        desc: "A stack follows LIFO: Last In, First Out.",
        concepts: [
            ["Push", "Add an element to the top."],
            ["Pop", "Remove the top element."],
            ["Peek", "View the top element."],
            ["isEmpty", "Check if the stack is empty."],
            ["isFull", "Check if a fixed stack is full."],
            ["Overflow", "Adding to a full fixed-size stack."],
            ["Underflow", "Removing from an empty stack."]
        ],
        example: "A stack of plates. The last plate placed on top is the first one removed."
    },

    queue: {
        title: "Queue",
        icon: "⇥",
        desc: "A queue follows FIFO: First In, First Out.",
        concepts: [
            ["Enqueue", "Add an element at the rear."],
            ["Dequeue", "Remove an element from the front."],
            ["Front", "The first element."],
            ["Rear", "The last element."],
            ["Circular Queue", "The end connects back to the beginning."],
            ["Priority Queue", "Elements are removed by priority."],
            ["Deque", "Insertion and removal at both ends."]
        ],
        example: "People waiting in line. The first person who arrives is served first."
    },

    linked: {
        title: "Linked List",
        icon: "⌁",
        desc: "A linked list is a collection of nodes connected through references.",
        concepts: [
            ["Node", "Contains data and a reference."],
            ["Head", "The first node."],
            ["Tail", "The last node."],
            ["Singly Linked List", "Each node points to the next."],
            ["Doubly Linked List", "Nodes point forward and backward."],
            ["Circular Linked List", "The last node points to the first."]
        ],
        example: "10 → 20 → 30 → NULL. Each node links to the next."
    },

    tree: {
        title: "Binary Tree",
        icon: "⌘",
        desc: "A binary tree is a hierarchical structure where each node has at most two children.",
        concepts: [
            ["Root", "The topmost node."],
            ["Parent", "A node with children."],
            ["Child", "A node connected below a parent."],
            ["Leaf", "A node without children."],
            ["Sibling", "Nodes sharing a parent."],
            ["Height", "The longest downward path from a node."],
            ["Full Binary Tree", "Each node has zero or two children."],
            ["Complete Binary Tree", "All levels are full except possibly the last."],
            ["Perfect Binary Tree", "All levels are completely filled."],
            ["Binary Search Tree", "Left values are smaller and right values are larger."]
        ],
        example: "A family tree is a useful way to understand hierarchical relationships."
    },

    graph: {
        title: "Graph",
        icon: "♧",
        desc: "A graph represents relationships using vertices and edges.",
        concepts: [
            ["Vertex", "A node in a graph."],
            ["Edge", "A connection between vertices."],
            ["Directed Graph", "Connections have direction."],
            ["Undirected Graph", "Connections have no direction."],
            ["Weighted Graph", "Edges have numerical costs."],
            ["BFS", "Breadth-First Search."],
            ["DFS", "Depth-First Search."],
            ["Adjacency Matrix", "A matrix representing connections."],
            ["Adjacency List", "A list of neighboring vertices."]
        ],
        example: "A road map can be represented as a graph of cities and connecting roads."
    },

    sorting: {
        title: "Sorting Algorithms",
        icon: "⇅",
        desc: "Sorting organizes data in ascending or descending order.",
        concepts: [
            ["Bubble Sort", "Repeatedly compare adjacent values."],
            ["Selection Sort", "Select the smallest remaining value."],
            ["Insertion Sort", "Insert values into the sorted portion."],
            ["Merge Sort", "Divide, sort, and merge."],
            ["Quick Sort", "Partition around a pivot."],
            ["Heap Sort", "Sort using a heap."],
            ["Counting Sort", "Count occurrences of values."],
            ["Radix Sort", "Sort digit by digit."]
        ],
        example: "[5, 3, 4, 1, 2] becomes [1, 2, 3, 4, 5]."
    },

    searching: {
        title: "Searching Algorithms",
        icon: "⌕",
        desc: "Searching algorithms find a specific value in a collection.",
        concepts: [
            ["Linear Search", "Check elements one by one."],
            ["Binary Search", "Repeatedly divide a sorted range in half."],
            ["Jump Search", "Skip blocks and search within a block."],
            ["Interpolation Search", "Estimate the target's position."],
            ["Exponential Search", "Expand a search range before binary search."]
        ],
        example: "Searching for 4 in [1, 2, 3, 4, 5] finds the value at index 3."
    },

    recursion: {
        title: "Recursion",
        icon: "↻",
        desc: "Recursion happens when a function calls itself.",
        concepts: [
            ["Base Case", "The condition that stops recursion."],
            ["Recursive Case", "The function calls itself."],
            ["Factorial", "The product of positive integers up to n."],
            ["Fibonacci", "Each number is the sum of the two previous numbers."],
            ["Call Stack", "Tracks active function calls."]
        ],
        example: "factorial(4) = 4 × 3 × 2 × 1 = 24."
    },

    hashing: {
        title: "Hashing",
        icon: "▦",
        desc: "Hashing uses a function to map keys to positions in a hash table.",
        concepts: [
            ["Hash Function", "Calculates a table index."],
            ["Hash Table", "Stores values using calculated indexes."],
            ["Collision", "Two keys map to the same index."],
            ["Chaining", "Stores colliding values in a list."],
            ["Linear Probing", "Searches for the next available position."],
            ["Quadratic Probing", "Uses squared offsets to find a position."]
        ],
        example: "Using key % 5, keys 22 and 32 both map to index 2."
    }
};

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let current = "dashboard";
let visited = new Set();

let stack = [];
let queue = [];
let array = [5, 3, 4, 1, 2];

let bst = null;

let graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A", "D"],
    D: ["B", "C"]
};

const $ = selector => document.querySelector(selector);

// ==========================================
// PROGRESS
// ==========================================

function progress() {
    let n = visited.size;
    let p = Math.round(n / 10 * 100);

    $("#progressNumber").textContent = p + "%";
    $("#progressFill").style.width = p + "%";
    $("#progressInfo").textContent = n + " of 10 topics explored";
}

// ==========================================
// NAVIGATION
// ==========================================

function navigate(page) {
    current = page;

    document.querySelectorAll(".nav").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    render();
}

$("#menu").addEventListener("click", event => {
    const button = event.target.closest("[data-page]");

    if (button) {
        navigate(button.dataset.page);
    }
});

// ==========================================
// RENDER PAGE
// ==========================================

function render() {
    if (current === "dashboard") {
        dashboard();
        return;
    }

    if (current === "quiz") {
        quiz();
        return;
    }

    let t = topics[current];

    if (!t) return;

    visited.add(current);
    progress();

    $("#pageTitle").textContent = t.title;

    $("#content").innerHTML = `
        <div class="lesson-top">
            <div class="topic-icon">${t.icon}</div>
            <div>
                <h2>${t.title}</h2>
                <p>${t.desc}</p>
            </div>
        </div>

        <div class="lesson-grid">

            <div class="card">
                <h3>Learning Concepts</h3>

                <div class="concept-list">
                    ${t.concepts.map(c => `
                        <div class="concept">
                            <b>${c[0]}</b>
                            <p>${c[1]}</p>
                        </div>
                    `).join("")}
                </div>
            </div>

            <div class="card">
                <h3>Real-Life Example</h3>

                <div class="example-box">
                    ${t.example}
                </div>

                <h3 style="margin-top:18px">
                    Learning Objectives
                </h3>

                <div class="example-box">
                    Understand the concept.<br>
                    Identify its operations.<br>
                    Observe the visualization.<br>
                    Edit and execute the sample code.
                </div>
            </div>

        </div>

        <div class="workspace">

            <div class="panel">

                <div class="panel-head">
                    <b>Interactive Visualizer</b>
                    <span class="status">LIVE</span>
                </div>

                <div class="panel-content">
                    <div class="stage" id="stage"></div>
                    <div class="controls" id="controls"></div>
                    <p class="hint" id="hint">
                        Explore the visualizer by selecting an operation.
                    </p>
                </div>

            </div>

            <div class="editor-panel panel">

                <div class="panel-head">
                    <b>Code Editor</b>
                    <button class="btn secondary" id="resetCode">
                        Reset
                    </button>
                </div>

                <textarea
                    class="editor"
                    id="editor"
                    spellcheck="false"
                >${escapeHTML(exampleCode(current))}</textarea>

                <div class="editor-buttons">
                    <button class="btn" id="run">▶ Run Code</button>
                    <button class="btn secondary" id="copy">Copy Code</button>
                </div>

                <div class="console-label">OUTPUT CONSOLE</div>
                <div class="console" id="output">
                    Ready. Edit your code and press Run Code.
                </div>

            </div>

        </div>
    `;

    setupVisualizer();

    $("#run").onclick = runCode;

    $("#resetCode").onclick = () => {
        $("#editor").value = exampleCode(current);
        $("#output").textContent = "Code restored.";
    };

    $("#copy").onclick = () => {
        navigator.clipboard.writeText($("#editor").value)
            .then(() => {
                $("#output").textContent = "Code copied successfully.";
            })
            .catch(() => {
                $("#output").textContent =
                    "Copy was not available. Select the code manually.";
            });
    };
}

// ==========================================
// DASHBOARD
// ==========================================

function dashboard() {
    $("#pageTitle").textContent = "Dashboard Overview";

    $("#content").innerHTML = `
        <div class="hero">

            <div>
                <small>WELCOME TO YOUR LEARNING SPACE</small>

                <h2>Master Data Structures & Algorithms</h2>

                <p>
                    Learn the concepts, visualize how algorithms work,
                    and practice by writing and executing code.
                </p>

                <button class="btn" id="start">
                    Explore Learning Modules →
                </button>
            </div>

            <div class="hero-art">⌘</div>

        </div>

        <div class="stats">

            <div class="stat">
                <div class="stat-icon">▤</div>
                <small>Learning Topics</small>
                <h2>10</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">✓</div>
                <small>Topics Explored</small>
                <h2>${visited.size}</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">⌨</div>
                <small>Code Playground</small>
                <h2>Active</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">◈</div>
                <small>Learning Progress</small>
                <h2>${visited.size * 10}%</h2>
            </div>

        </div>

        <div class="section-heading">
            <h2>Explore DSA Topics</h2>
            <span>Choose a topic to start learning</span>
        </div>

        <div class="topic-grid">

            ${Object.entries(topics).map(([key, t]) => `
                <div class="topic-card" data-topic="${key}">
                    <div class="topic-icon">${t.icon}</div>
                    <h3>${t.title}</h3>
                    <p>${t.desc}</p>
                    <span>EXPLORE LESSON →</span>
                </div>
            `).join("")}

            <div class="topic-card" data-topic="quiz">
                <div class="topic-icon">✓</div>
                <h3>Practice Quiz</h3>
                <p>Test your knowledge and check your answers.</p>
                <span>TAKE THE QUIZ →</span>
            </div>

        </div>

        <div class="section-heading">
            <h2>How to Learn with Linux</h2>
            <span>Understand • See • Practice</span>
        </div>

        <div class="stats">

            <div class="stat">
                <div class="stat-icon">01</div>
                <small>Read the meaning</small>
                <h2>Learn</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">02</div>
                <small>Review a real-life example</small>
                <h2>Understand</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">03</div>
                <small>Watch each step animate</small>
                <h2>Visualize</h2>
            </div>

            <div class="stat">
                <div class="stat-icon">04</div>
                <small>Edit and run the sample</small>
                <h2>Practice</h2>
            </div>

        </div>
    `;

    $("#start").onclick = () => {
        document.querySelector(".section-heading")
            .scrollIntoView({ behavior: "smooth" });
    };

    document.querySelectorAll("[data-topic]").forEach(card => {
        card.onclick = () => navigate(card.dataset.topic);
    });
}

// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(s) {
    return s
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

// ==========================================
// VISUALIZATION SETUP
// ==========================================

function setupVisualizer() {
    if (current === "array") arrayView();
    if (current === "stack") stackView();
    if (current === "queue") queueView();
    if (current === "sorting") sortingView();
    if (current === "searching") searchingView();
    if (current === "tree") treeView();
    if (current === "linked") linkedView();
    if (current === "graph") graphView();
    if (current === "recursion") recursionView();
    if (current === "hashing") hashView();
    if (current === "intro") introView();
}

function controls(html) {
    $("#controls").innerHTML = html;
}

function hint(message) {
    $("#hint").textContent = message;
}

function stage(html) {
    $("#stage").innerHTML = html;
}

function arrayCells(active = -1) {
    return array.map((v, i) => `
        <div class="array-cell ${i === active ? "active" : ""}">
            ${v}<small>${i}</small>
        </div>
    `).join("");
}

// ==========================================
// ARRAY
// ==========================================

function arrayView() {
    stage(arrayCells());

    controls(`
        <input class="field" id="value" placeholder="Number">

        <button class="btn" id="insert">Insert</button>
        <button class="btn secondary" id="delete">Delete Last</button>
        <button class="btn dark" id="reset">Reset</button>
    `);

    $("#insert").onclick = () => {
        let v = Number($("#value").value);

        if ($("#value").value.trim() === "" || !Number.isFinite(v)) {
            return hint("Enter a valid number.");
        }

        if (array.length >= 12) {
            return hint("Maximum 12 elements.");
        }

        array.push(v);
        stage(arrayCells());
        hint("Inserted " + v + " into the array.");
    };

    $("#delete").onclick = () => {
        let v = array.pop();

        stage(arrayCells());

        hint(
            v === undefined
                ? "Array is empty."
                : "Deleted " + v + "."
        );
    };

    $("#reset").onclick = () => {
        array = [5, 3, 4, 1, 2];
        stage(arrayCells());
        hint("Array restored.");
    };
}

// ==========================================
// STACK
// ==========================================

function stackView() {
    stage(`
        <div class="stack-container">
            ${
                stack.length
                    ? stack.map((v, i) => `
                        <div class="stack-cell">
                            ${v}${i === stack.length - 1 ? " ← TOP" : ""}
                        </div>
                    `).join("")
                    : "Stack is empty"
            }
        </div>
    `);

    controls(`
        <input class="field" id="value" placeholder="Value">
        <button class="btn" id="push">Push</button>
        <button class="btn secondary" id="pop">Pop</button>
        <button class="btn dark" id="peek">Peek</button>
        <button class="btn danger" id="clear">Clear</button>
    `);

    $("#push").onclick = () => {
        let v = $("#value").value.trim();

        if (!v) return hint("Enter a value.");

        if (stack.length >= 8) {
            return hint("Stack Overflow: maximum capacity reached.");
        }

        stack.push(v);
        stackView();
        hint("Push: " + v + " added to the top.");
    };

    $("#pop").onclick = () => {
        let v = stack.pop();

        stackView();

        hint(
            v === undefined
                ? "Stack Underflow: stack is empty."
                : "Pop: " + v + " removed."
        );
    };

    $("#peek").onclick = () => {
        hint(
            stack.length
                ? "Top element: " + stack.at(-1)
                : "Stack is empty."
        );
    };

    $("#clear").onclick = () => {
        stack = [];
        stackView();
        hint("Stack cleared.");
    };
}

// ==========================================
// QUEUE
// ==========================================

function queueView() {
    stage(`
        <b>FRONT →</b>
        ${
            queue.length
                ? queue.map(v => `<div class="queue-cell">${v}</div>`).join("")
                : "Queue is empty"
        }
        <b>← REAR</b>
    `);

    controls(`
        <input class="field" id="value" placeholder="Value">
        <button class="btn" id="enqueue">Enqueue</button>
        <button class="btn secondary" id="dequeue">Dequeue</button>
        <button class="btn danger" id="clear">Clear</button>
    `);

    $("#enqueue").onclick = () => {
        let v = $("#value").value.trim();

        if (!v) return hint("Enter a value.");

        if (queue.length >= 8) {
            return hint("Queue is full.");
        }

        queue.push(v);
        queueView();
        hint(v + " added at the rear.");
    };

    $("#dequeue").onclick = () => {
        let v = queue.shift();

        queueView();

        hint(
            v === undefined
                ? "Queue is empty."
                : "Removed from front: " + v
        );
    };

    $("#clear").onclick = () => {
        queue = [];
        queueView();
        hint("Queue cleared.");
    };
}

// ==========================================
// SORTING VISUALIZER
// ==========================================

function sortingView() {

    const algorithms = {
        "Bubble Sort": [
            "for (let i = 0; i < n - 1; i++) {",
            "  for (let j = 0; j < n - 1 - i; j++) {",
            "    if (a[j] > a[j + 1]) {",
            "      [a[j], a[j + 1]] = [a[j + 1], a[j]];",
            "    }",
            "  }",
            "}"
        ],

        "Selection Sort": [
            "for (let i = 0; i < n - 1; i++) {",
            "  let min = i;",
            "  for (let j = i + 1; j < n; j++) {",
            "    if (a[j] < a[min]) min = j;",
            "  }",
            "  swap(a[i], a[min]);",
            "}"
        ],

        "Insertion Sort": [
            "for (let i = 1; i < n; i++) {",
            "  let key = a[i];",
            "  let j = i - 1;",
            "  while (j >= 0 && a[j] > key) {",
            "    a[j + 1] = a[j];",
            "    j--;",
            "  }",
            "  a[j + 1] = key;",
            "}"
        ],

        "Merge Sort": [
            "function mergeSort(a) {",
            "  if (a.length <= 1) return a;",
            "  const mid = Math.floor(a.length / 2);",
            "  const left = mergeSort(a.slice(0, mid));",
            "  const right = mergeSort(a.slice(mid));",
            "  return merge(left, right);",
            "}"
        ],

        "Quick Sort": [
            "function quickSort(a, low, high) {",
            "  if (low >= high) return;",
            "  const pivot = a[high];",
            "  const p = partition(a, low, high);",
            "  quickSort(a, low, p - 1);",
            "  quickSort(a, p + 1, high);",
            "}"
        ]
    };

    let original = [...array];
    let data = [...original];
    let steps = [];
    let position = 0;
    let timer = null;

    stage(`
        <div style="width:100%">

            <div style="
                display:flex;
                justify-content:space-between;
                gap:10px;
                flex-wrap:wrap;
                margin-bottom:12px;
            ">
                <b style="color:#4ade80">SORTING PLAYGROUND</b>
                <span id="sortCounter" style="color:#93c5fd;font-size:12px">
                    Step 1
                </span>
            </div>

            <div class="bar-chart" id="bars"></div>
            <div class="sort-code" id="sortCode"></div>

        </div>
    `);

    controls(`
        <label style="font-size:12px;color:#9fb2c6">
            Algorithm
        </label>

        <select class="field" id="algorithm">
            ${Object.keys(algorithms).map(x => `
                <option>${x}</option>
            `).join("")}
        </select>

        <label style="font-size:12px;color:#9fb2c6">
            Values
        </label>

        <input
            class="field"
            id="sortValues"
            value="${original.join(",")}"
            style="width:145px"
            aria-label="Comma separated numbers"
        >

        <label class="speed-control">
            Speed ms
            <input
                class="field"
                id="speed"
                type="number"
                min="100"
                max="3000"
                step="100"
                value="650"
            >
        </label>

        <button class="btn" id="step">Next Step</button>
        <button class="btn secondary" id="auto">▶ Visualize</button>
        <button class="btn dark" id="reset">Reset</button>
    `);

    const safeSpeed = () => {
        return Math.max(
            100,
            Math.min(3000, Number($("#speed").value) || 650)
        );
    };

    function buildSteps(name) {
        let a = [...original];
        let out = [];

        const add = (line, active = [], message = "") => {
            out.push({
                a: [...a],
                line,
                active: [...active],
                message
            });
        };

        if (name === "Bubble Sort") {
            add(0, [], "Start Bubble Sort: compare adjacent values.");

            for (let i = 0; i < a.length - 1; i++) {
                for (let j = 0; j < a.length - 1 - i; j++) {
                    add(
                        1,
                        [j, j + 1],
                        `Compare ${a[j]} and ${a[j + 1]}.`
                    );

                    if (a[j] > a[j + 1]) {
                        [a[j], a[j + 1]] = [a[j + 1], a[j]];

                        add(
                            3,
                            [j, j + 1],
                            "Swap: the larger value moves right."
                        );
                    } else {
                        add(
                            2,
                            [j, j + 1],
                            "No swap needed; values are in order."
                        );
                    }
                }
            }

        } else if (name === "Selection Sort") {
            add(
                0,
                [],
                "Start Selection Sort: find the smallest remaining value."
            );

            for (let i = 0; i < a.length - 1; i++) {
                let min = i;

                add(1, [i], `Current minimum is ${a[min]}.`);

                for (let j = i + 1; j < a.length; j++) {
                    add(
                        2,
                        [min, j],
                        `Compare ${a[j]} with ${a[min]}.`
                    );

                    if (a[j] < a[min]) {
                        min = j;
                        add(3, [min], `New minimum is ${a[min]}.`);
                    }
                }

                [a[i], a[min]] = [a[min], a[i]];

                add(
                    5,
                    [i, min],
                    `Place ${a[i]} in position ${i}.`
                );
            }

        } else if (name === "Insertion Sort") {
            add(
                0,
                [],
                "Start Insertion Sort: build a sorted section on the left."
            );

            for (let i = 1; i < a.length; i++) {
                let key = a[i];
                let j = i - 1;

                add(1, [i], `Choose ${key} as the key.`);

                while (j >= 0 && a[j] > key) {
                    add(
                        3,
                        [j, i],
                        `${a[j]} is greater than ${key}; shift it right.`
                    );

                    a[j + 1] = a[j];

                    add(
                        4,
                        [j, j + 1],
                        "Move the larger value one position right."
                    );

                    j--;
                }

                a[j + 1] = key;

                add(
                    7,
                    [j + 1],
                    `Insert ${key} into its correct position.`
                );
            }

        } else if (name === "Merge Sort") {
            add(
                0,
                [],
                "Start Merge Sort: divide the array into smaller parts."
            );

            function mergeSort(lo, hi) {
                if (lo >= hi) return;

                let mid = Math.floor((lo + hi) / 2);

                add(
                    2,
                    Array.from({ length: hi - lo + 1 }, (_, k) => lo + k),
                    `Divide the range ${lo} to ${hi}.`
                );

                mergeSort(lo, mid);
                mergeSort(mid + 1, hi);

                let left = a.slice(lo, mid + 1);
                let right = a.slice(mid + 1, hi + 1);

                let i = 0;
                let j = 0;
                let k = lo;

                while (i < left.length && j < right.length) {
                    a[k] = left[i] <= right[j]
                        ? left[i++]
                        : right[j++];

                    add(
                        5,
                        [k],
                        "Merge the next smallest value into the array."
                    );

                    k++;
                }

                while (i < left.length) {
                    a[k] = left[i++];

                    add(5, [k], "Copy the remaining left value.");
                    k++;
                }

                while (j < right.length) {
                    a[k] = right[j++];

                    add(5, [k], "Copy the remaining right value.");
                    k++;
                }
            }

            mergeSort(0, a.length - 1);

        } else {
            add(
                0,
                [],
                "Start Quick Sort: choose a pivot and partition the array."
            );

            function quick(lo, hi) {
                if (lo >= hi) return;

                let pivot = a[hi];
                let i = lo;

                add(2, [hi], `Choose ${pivot} as the pivot.`);

                for (let j = lo; j < hi; j++) {
                    add(
                        3,
                        [j, hi],
                        `Compare ${a[j]} with pivot ${pivot}.`
                    );

                    if (a[j] < pivot) {
                        [a[i], a[j]] = [a[j], a[i]];

                        add(
                            3,
                            [i, j],
                            "Move smaller value to the left of the pivot."
                        );

                        i++;
                    }
                }

                [a[i], a[hi]] = [a[hi], a[i]];

                add(
                    3,
                    [i],
                    `Pivot ${pivot} is now in its correct position.`
                );

                quick(lo, i - 1);
                quick(i + 1, hi);
            }

            quick(0, a.length - 1);
        }

        add(
            name === "Bubble Sort" ? 6 :
            name === "Selection Sort" ? 6 :
            name === "Insertion Sort" ? 8 : 6,
            [],
            "Sorting complete! The array is now in ascending order."
        );

        return out;
    }

    function draw() {
        let s = steps[position];
        let max = Math.max(...data, 1);

        $("#bars").innerHTML = data.map((v, k) => `
            <div class="bar-wrap">
                <div
                    class="bar ${s.active.includes(k) ? "active" : ""}"
                    style="height:${Math.max(8, v / max * 165)}px"
                ></div>
                <small>${v}</small>
            </div>
        `).join("");

        let code = algorithms[$("#algorithm").value];

        $("#sortCode").innerHTML = code.map((line, i) => `
            <span class="sort-code-line ${s.line === i ? "current" : ""}">
                ${i + 1}. ${line
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")}
            </span>
        `).join("");

        $("#sortCounter").textContent =
            `Step ${position + 1} / ${steps.length}`;

        let active = $("#sortCode .current");

        if (active) {
            active.scrollIntoView({
                block: "nearest",
                behavior: "smooth"
            });
        }
    }

    function load() {
        clearInterval(timer);
        timer = null;

        let values = $("#sortValues").value
            .split(",")
            .map(x => Number(x.trim()));

        if (
            values.length < 2 ||
            values.length > 18 ||
            values.some(x => !Number.isFinite(x) || x < 1 || x > 999)
        ) {
            hint(
                "Enter 2–18 whole numbers between 1 and 999, separated by commas."
            );
            return;
        }

        original = values;
        data = [...original];
        position = 0;

        steps = buildSteps($("#algorithm").value);

        draw();

        $("#auto").textContent = "▶ Visualize";

        hint(
            "Ready. Press Visualize to animate the algorithm and follow the highlighted code line."
        );
    }

    function next() {
        if (position >= steps.length - 1) {
            clearInterval(timer);
            timer = null;
            $("#auto").textContent = "▶ Visualize";
            return;
        }

        position++;
        data = [...steps[position].a];

        draw();
        hint(steps[position].message);

        if (position === steps.length - 1) {
            clearInterval(timer);
            timer = null;
            $("#auto").textContent = "▶ Visualize";
        }
    }

    $("#algorithm").onchange = load;
    $("#sortValues").onchange = load;

    $("#step").onclick = () => {
        if (timer) {
            clearInterval(timer);
            timer = null;
            $("#auto").textContent = "▶ Visualize";
        }

        next();
    };

    $("#reset").onclick = load;

    $("#auto").onclick = () => {
        if (timer) {
            clearInterval(timer);
            timer = null;
            $("#auto").textContent = "▶ Visualize";
            hint("Animation paused.");
            return;
        }

        if (position >= steps.length - 1) {
            load();
        }

        $("#auto").textContent = "Ⅱ Pause";
        timer = setInterval(next, safeSpeed());
    };

    $("#speed").onchange = () => {
        let v = safeSpeed();
        $("#speed").value = v;

        if (timer) {
            clearInterval(timer);
            timer = setInterval(next, v);
        }
    };

    load();
}

// ==========================================
// SEARCHING
// ==========================================

function searchingView() {
    let data = [...array].sort((a, b) => a - b);

    let index = 0;
    let found = false;
    let target = null;

    function draw(active = -1) {
        stage(data.map((v, i) => `
            <div class="array-cell ${i === active ? "active" : ""}">
                ${v}<small>${i}</small>
            </div>
        `).join(""));
    }

    controls(`
        <select class="field" id="method">
            <option>Linear Search</option>
            <option>Binary Search</option>
        </select>

        <input class="field" id="value" placeholder="Target">

        <button class="btn" id="step">Next Step</button>
        <button class="btn secondary" id="reset">Reset</button>
    `);

    draw();

    $("#step").onclick = () => {
        if (target === null) {
            target = Number($("#value").value);

            if ($("#value").value.trim() === "") {
                target = null;
                return hint("Enter a target value.");
            }
        }

        if (found) return;

        if ($("#method").value === "Linear Search") {
            if (index >= data.length) {
                hint("Value not found.");
                found = true;
                return;
            }

            let v = data[index];

            draw(index);

            if (v === target) {
                hint("Found " + target + " at index " + index + ".");
                found = true;
            } else {
                hint(
                    "Checking index " + index + ": " +
                    v + " is not the target."
                );

                index++;
            }

        } else {
            let lo = 0;
            let hi = data.length - 1;

            if (index === 0) {
                window.searchBounds = [lo, hi];
            }

            [lo, hi] = window.searchBounds;

            if (lo > hi) {
                hint("Value not found.");
                found = true;
                return;
            }

            let mid = Math.floor((lo + hi) / 2);

            draw(mid);

            if (data[mid] === target) {
                hint("Found " + target + " at index " + mid + ".");
                found = true;
            } else {
                window.searchBounds = data[mid] < target
                    ? [mid + 1, hi]
                    : [lo, mid - 1];

                hint(
                    "Checked middle index " + mid +
                    ". Narrowing the search range."
                );
            }

            index++;
        }
    };

    $("#reset").onclick = () => {
        index = 0;
        found = false;
        target = null;
        window.searchBounds = null;

        draw();
        hint("Search reset.");
    };
}

// ==========================================
// BINARY SEARCH TREE
// ==========================================

function insertBST(node, value) {
    if (!node) {
        return {
            value,
            left: null,
            right: null
        };
    }

    if (value < node.value) {
        node.left = insertBST(node.left, value);
    } else if (value > node.value) {
        node.right = insertBST(node.right, value);
    }

    return node;
}

function traverse(node, order, result = []) {
    if (!node) return result;

    if (order === "Preorder") {
        result.push(node.value);
    }

    traverse(node.left, order, result);

    if (order === "Inorder") {
        result.push(node.value);
    }

    traverse(node.right, order, result);

    if (order === "Postorder") {
        result.push(node.value);
    }

    return result;
}

function treeView() {
    if (!bst) {
        [50, 30, 70, 20, 40, 60, 80].forEach(v => {
            bst = insertBST(bst, v);
        });
    }

    function renderTree() {
        let nodes = [];
        let edges = [];

        function visit(node, x, y, dx) {
            if (!node) return;

            nodes.push({
                v: node.value,
                x,
                y
            });

            if (node.left) {
                edges.push([x, y, x - dx, y + 65]);
                visit(node.left, x - dx, y + 65, dx / 2);
            }

            if (node.right) {
                edges.push([x, y, x + dx, y + 65]);
                visit(node.right, x + dx, y + 65, dx / 2);
            }
        }

        visit(bst, 240, 35, 110);

        stage(`
            <svg class="tree-svg" viewBox="0 0 480 280">

                ${edges.map(e => `
                    <line
                        class="tree-edge"
                        x1="${e[0]}"
                        y1="${e[1]}"
                        x2="${e[2]}"
                        y2="${e[3]}"
                    />
                `).join("")}

                ${nodes.map(n => `
                    <g class="tree-node">
                        <circle
                            class="tree-circle"
                            cx="${n.x}"
                            cy="${n.y}"
                            r="19"
                        />

                        <text
                            class="tree-text"
                            x="${n.x}"
                            y="${n.y}"
                        >${n.v}</text>
                    </g>
                `).join("")}

            </svg>
        `);
    }

    renderTree();

    controls(`
        <input class="field" id="value" type="number" placeholder="Number">

        <button class="btn" id="insert">Insert</button>
        <button class="btn secondary" id="inorder">Inorder</button>
        <button class="btn secondary" id="preorder">Preorder</button>
        <button class="btn secondary" id="postorder">Postorder</button>
        <button class="btn dark" id="reset">Reset</button>
    `);

    $("#insert").onclick = () => {
        let v = Number($("#value").value);

        if (
            $("#value").value.trim() === "" ||
            !Number.isFinite(v)
        ) {
            return hint("Enter a valid number.");
        }

        if (findBST(bst, v)) {
            return hint("Value already exists.");
        }

        bst = insertBST(bst, v);

        renderTree();
        hint("Inserted " + v + " into the Binary Search Tree.");
    };

    ["inorder", "preorder", "postorder"].forEach(id => {
        $("#" + id).onclick = () => {
            let order = id[0].toUpperCase() + id.slice(1);

            hint(
                order + " traversal: " +
                traverse(bst, order).join(" → ")
            );
        };
    });

    $("#reset").onclick = () => {
        bst = null;
        treeView();
        hint("Tree restored.");
    };
}

function findBST(n, v) {
    if (!n) return false;
    if (n.value === v) return true;

    return v < n.value
        ? findBST(n.left, v)
        : findBST(n.right, v);
}

// ==========================================
// LINKED LIST
// ==========================================

function linkedView() {
    let list = [10, 20, 30];

    function draw() {
        stage(`
            <b>HEAD →</b>

            ${list.map(v => `
                <div class="queue-cell">${v}</div>
                <b>→</b>
            `).join("")}

            <b>NULL</b>
        `);
    }

    controls(`
        <input class="field" id="value" placeholder="Value">

        <button class="btn" id="add">Insert End</button>
        <button class="btn secondary" id="remove">Delete End</button>
        <button class="btn dark" id="reset">Reset</button>
    `);

    draw();

    $("#add").onclick = () => {
        let v = $("#value").value.trim();

        if (!v) return hint("Enter a value.");

        list.push(v);
        draw();

        hint("New node added.");
    };

    $("#remove").onclick = () => {
        let v = list.pop();

        draw();

        hint(
            v === undefined
                ? "List is empty."
                : "Deleted node " + v
        );
    };

    $("#reset").onclick = () => {
        list = [10, 20, 30];
        draw();
        hint("List reset.");
    };
}

// ==========================================
// GRAPH
// ==========================================

function graphView() {
    let positions = {
        A: [100, 55],
        B: [300, 55],
        C: [100, 185],
        D: [300, 185]
    };

    let edges = [
        ["A", "B"],
        ["A", "C"],
        ["B", "D"],
        ["C", "D"]
    ];

    function draw() {
        stage(`
            <svg viewBox="0 0 400 250" style="width:100%;max-width:400px">

                ${edges.map(([a, b]) => `
                    <line
                        x1="${positions[a][0]}"
                        y1="${positions[a][1]}"
                        x2="${positions[b][0]}"
                        y2="${positions[b][1]}"
                        stroke="#9bb8e9"
                        stroke-width="3"
                    />
                `).join("")}

                ${Object.entries(positions).map(([v, p]) => `
                    <circle
                        cx="${p[0]}"
                        cy="${p[1]}"
                        r="24"
                        fill="#e6efff"
                        stroke="#3776df"
                        stroke-width="2"
                    />

                    <text
                        x="${p[0]}"
                        y="${p[1] + 5}"
                        fill="#174ca5"
                        font-weight="bold"
                        text-anchor="middle"
                    >${v}</text>
                `).join("")}

            </svg>
        `);
    }

    draw();

    controls(`
        <button class="btn" id="bfs">Run BFS</button>
        <button class="btn secondary" id="dfs">Run DFS</button>
    `);

    $("#bfs").onclick = () => {
        hint("BFS order: " + bfs("A").join(" → "));
    };

    $("#dfs").onclick = () => {
        hint("DFS order: " + dfs("A").join(" → "));
    };
}

function bfs(start) {
    let q = [start];
    let seen = new Set();
    let out = [];

    while (q.length) {
        let v = q.shift();

        if (seen.has(v)) continue;

        seen.add(v);
        out.push(v);

        graph[v].forEach(n => {
            if (!seen.has(n)) q.push(n);
        });
    }

    return out;
}

function dfs(start) {
    let seen = new Set();
    let out = [];

    function visit(v) {
        if (seen.has(v)) return;

        seen.add(v);
        out.push(v);

        graph[v].forEach(visit);
    }

    visit(start);

    return out;
}

// ==========================================
// RECURSION
// ==========================================

function recursionView() {
    stage(`
        <div style="text-align:center;line-height:2.3">

            <div class="concept">
                factorial(4) = 4 × factorial(3)
            </div>

            <div class="concept">
                factorial(3) = 3 × factorial(2)
            </div>

            <div class="concept">
                factorial(2) = 2 × factorial(1)
            </div>

            <div class="concept">
                factorial(1) = 1 (Base Case)
            </div>

            <h2 style="color:#2563eb;margin-top:12px">
                4! = 24
            </h2>

        </div>
    `);

    controls(`
        <input
            class="field"
            type="number"
            id="value"
            value="4"
            min="0"
            max="12"
        >

        <button class="btn" id="calculate">
            Calculate Factorial
        </button>
    `);

    $("#calculate").onclick = () => {
        let n = Number($("#value").value);

        if (!Number.isInteger(n) || n < 0 || n > 12) {
            return hint("Enter an integer from 0 to 12.");
        }

        let result = 1;

        for (let i = 2; i <= n; i++) {
            result *= i;
        }

        hint(n + "! = " + result);
    };
}

// ==========================================
// HASHING
// ==========================================

function hashView() {
    let table = [[], [], [], [], []];

    [22, 32, 14, 7].forEach(v => {
        table[v % 5].push(v);
    });

    function draw() {
        stage(
            table.map((items, i) => `
                <div
                    class="concept"
                    style="min-width:65px;text-align:center"
                >
                    <b>Index ${i}</b>
                    <p>${items.join(", ") || "Empty"}</p>
                </div>
            `).join("")
        );
    }

    controls(`
        <input class="field" id="value" type="number" placeholder="Key">

        <button class="btn" id="insert">Insert Key</button>
        <button class="btn dark" id="reset">Reset</button>
    `);

    draw();

    $("#insert").onclick = () => {
        let v = Number($("#value").value);

        if (
            $("#value").value.trim() === "" ||
            !Number.isInteger(v)
        ) {
            return hint("Enter an integer key.");
        }

        let index = ((v % 5) + 5) % 5;

        table[index].push(v);

        draw();

        hint("Key " + v + " mapped to index " + index + ".");
    };

    $("#reset").onclick = () => {
        table = [[], [], [], [], []];
        draw();
        hint("Hash table cleared.");
    };
}

// ==========================================
// INTRODUCTION VISUALIZER
// ==========================================

function introView() {
    stage(`
        <div style="text-align:center">

            <h3>Data → Algorithm → Result</h3>

            <div class="concept">
                Input: [5, 3, 4]
            </div>

            <div style="padding:10px">↓</div>

            <div class="concept">
                Algorithm: Sort the values
            </div>

            <div style="padding:10px">↓</div>

            <div class="concept">
                Output: [3, 4, 5]
            </div>

        </div>
    `);

    controls(`
        <button class="btn" id="demo">Show Example</button>
    `);

    $("#demo").onclick = () => {
        hint("An algorithm processes input data to produce a result.");
    };
}

// ==========================================
// SAMPLE CODE FOR EDITOR
// ==========================================

function exampleCode(p) {
    const code = {

        intro: `// Introduction to DSA
const numbers = [5, 3, 4];
numbers.sort((a,b)=>a-b);
console.log("Sorted result:",numbers);`,

        array: `// Array Operations
const numbers = [5, 3, 4, 1, 2];
numbers.push(9);
console.log("After insertion:",numbers);
numbers.pop();
console.log("After deletion:",numbers);
console.log("First value:",numbers[0]);`,

        stack: `// Stack - LIFO
const stack = [];
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Stack:",stack);
console.log("Pop:",stack.pop());
console.log("Top:",stack.at(-1));`,

        queue: `// Queue - FIFO
const queue = [];
queue.push(10,20,30);
console.log("Queue:",queue);
console.log("Dequeue:",queue.shift());
console.log("Front:",queue[0]);`,

        linked: `// Singly Linked List
class Node {
 constructor(data){this.data=data;this.next=null;}
}
const head=new Node(10);
head.next=new Node(20);
head.next.next=new Node(30);
let current=head;
while(current){
 console.log(current.data);
 current=current.next;
}`,

        tree: `// Binary Search Tree
class Node{
 constructor(v){this.v=v;this.left=null;this.right=null;}
}
function insert(n,v){
 if(!n)return new Node(v);
 if(v<n.v)n.left=insert(n.left,v);
 else if(v>n.v)n.right=insert(n.right,v);
 return n;
}
let root=null;
[50,30,70,20,40,60,80].forEach(v=>root=insert(root,v));
function inorder(n){
 if(!n)return;
 inorder(n.left);
 console.log(n.v);
 inorder(n.right);
}
inorder(root);`,

        graph: `// Graph BFS
const graph={
 A:["B","C"],
 B:["A","D"],
 C:["A","D"],
 D:["B","C"]
};
const queue=["A"],visited=[];
while(queue.length){
 const v=queue.shift();
 if(!visited.includes(v)){
  visited.push(v);
  queue.push(...graph[v]);
 }
}
console.log("BFS:",visited);`,

        sorting: `// Bubble Sort
const a=[5,3,4,1,2];
for(let i=0;i<a.length-1;i++){
 for(let j=0;j<a.length-1-i;j++){
  if(a[j]>a[j+1]){
   [a[j],a[j+1]]=[a[j+1],a[j]];
  }
 }
}
console.log("Sorted:",a);`,

        searching: `// Linear Search
const a=[5,3,4,1,2];
const target=4;
let found=-1;
for(let i=0;i<a.length;i++){
 if(a[i]===target){found=i;break;}
}
console.log("Found at index:",found);`,

        recursion: `// Factorial Recursion
function factorial(n){
 if(n<=1)return 1;
 return n*factorial(n-1);
}
console.log("4! =",factorial(4));`,

        hashing: `// Hashing
const size=5;
function hash(key){return key%size;}
[22,32,14].forEach(key=>{
 console.log(key,"Index:",hash(key));
});`
    };

    return code[p] || "console.log('Welcome to Linux DSA');";
}

// ==========================================
// CODE EXECUTION
// ==========================================

function runCode() {
    let logs = [];

    const logger = (...args) => {
        logs.push(
            args.map(x => {
                if (typeof x === "object") {
                    return JSON.stringify(x);
                }

                return String(x);
            }).join(" ")
        );
    };

    try {
        const fn = new Function("console", $("#editor").value);

        fn({
            log: logger,
            warn: logger,
            error: logger
        });

        $("#output").textContent =
            logs.join("\n") || "Program executed. No output.";

    } catch (e) {
        $("#output").textContent = "Error: " + e.message;
    }
}

// ==========================================
// PRACTICE QUIZ
// ==========================================

function quiz() {
    $("#pageTitle").textContent = "Practice Quiz";

    $("#content").innerHTML = `
        <div class="card">

            <h2 style="font-size:20px;margin-bottom:7px">
                Test Your DSA Knowledge
            </h2>

            <p style="color:var(--muted);font-size:12px;margin-bottom:20px">
                Select one correct answer for each question.
            </p>

            <form id="quizForm">

                ${[
                    ["Which principle does Stack follow?", ["FIFO", "LIFO", "FILO"], 1],
                    ["Which principle does Queue follow?", ["LIFO", "FIFO", "Random"], 1],
                    ["What is the first index of an array?", ["0", "1", "-1"], 0],
                    ["Which structure has a root node?", ["Queue", "Tree", "Stack"], 1],
                    ["Which algorithm repeatedly compares adjacent values?", ["Bubble Sort", "Binary Search", "DFS"], 0],
                    ["Which search requires sorted data?", ["Linear Search", "Binary Search", "BFS"], 1],
                    ["What is a node without children called?", ["Root", "Parent", "Leaf"], 2],
                    ["What is the stopping condition in recursion?", ["Base Case", "Loop", "Pointer"], 0]
                ].map((q, i) => `
                    <div class="quiz-question">

                        <p>${i + 1}. ${q[0]}</p>

                        ${q[1].map((option, j) => `
                            <label class="quiz-option">
                                <input
                                    type="radio"
                                    name="q${i}"
                                    value="${j}"
                                    required
                                >
                                ${option}
                            </label>
                        `).join("")}

                    </div>
                `).join("")}

                <button class="btn" type="submit">
                    Submit Answers
                </button>

            </form>

            <div class="quiz-result" id="result"></div>

        </div>
    `;

    $("#quizForm").onsubmit = e => {
        e.preventDefault();

        let score = 0;
        let answers = [1, 1, 0, 1, 0, 1, 2, 0];

        answers.forEach((a, i) => {
            if (
                Number(new FormData(e.target).get("q" + i)) === a
            ) {
                score++;
            }
        });

        $("#result").textContent = "Your Score: " + score + " / 8";
    };
}

// ==========================================
// SEARCH TOPICS
// ==========================================

$("#search").addEventListener("input", e => {
    let q = e.target.value.toLowerCase().trim();

    if (!q) return;

    let match = Object.entries(topics).find(([key, t]) =>
        t.title.toLowerCase().includes(q) ||
        t.concepts.some(c => c[0].toLowerCase().includes(q))
    );

    if (match) {
        navigate(match[0]);
    }
});

// ==========================================
// THEME BUTTON
// ==========================================

$("#theme").onclick = () => {
    document.body.classList.toggle("dark");
};

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

render();
progress();