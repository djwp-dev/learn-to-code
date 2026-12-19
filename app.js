// ---------- LESSONS ----------
// To add a lesson: copy one block below, change the id, and fill it in.
// "expose" = names from the learner's code that the test needs to read.
// "test" gets { logs, vars } and returns an error message, or null if it passes.

const LESSONS = [
    {
        id: 1,
        title: "Say hello",
        body:
            "<p><code>console.log()</code> prints a value to the output. It is the main way to see what your code is doing.</p>" +
            "<p>Text goes inside quotes, and a line of code ends with a semicolon.</p>" +
            "<p><b>Task:</b> print exactly <code>Hello, world</code>.</p>",
        starter: "// Print Hello, world below\n",
        hint: 'Try: console.log("Hello, world");',
        expose: [],
        test: (r) =>
            r.logs[0] === "Hello, world"
                ? null
                : "Your first printed line was " + JSON.stringify(r.logs[0]) + ". It needs to be exactly Hello, world",
    },
    {
        id: 2,
        title: "Variables",
        body:
            "<p>A variable is a labeled box that holds a value. <code>let</code> makes one that can change later.</p>" +
            "<p><code>score = score + 1</code> means: take what is in score, add 1, and store the result back in score.</p>" +
            "<p><b>Task:</b> make <code>score</code> end up as 15 by adding 5 to it.</p>",
        starter: "let score = 10;\n// add 5 to score here\n\nconsole.log(score);\n",
        hint: "Put score = score + 5; on the empty line.",
        expose: ["score"],
        test: (r) => (r.vars.score === 15 ? null : "score is " + r.vars.score + ", but it should be 15."),
    },
    {
        id: 3,
        title: "Strings and template literals",
        body:
            "<p>A template literal uses backticks (&#96;) instead of quotes. Anything inside <code>${ }</code> is replaced by its value.</p>" +
            "<p>Example: &#96;Level ${level}&#96; becomes <code>Level 3</code> when level is 3.</p>" +
            "<p><b>Task:</b> set <code>greeting</code> to <code>Welcome, Alex!</code> using the <code>name</code> variable inside a template literal.</p>",
        starter: 'const name = "Alex";\nlet greeting;\n// set greeting here\n\nconsole.log(greeting);\n',
        hint: "greeting = `Welcome, ${name}!`;",
        expose: ["greeting"],
        test: (r, code) => {
            if (!code.includes("`")) return "Use a template literal (backticks) to build the greeting.";
            return r.vars.greeting === "Welcome, Alex!"
                ? null
                : "greeting is " + JSON.stringify(r.vars.greeting) + ". It should be Welcome, Alex!";
        },
    },
    {
        id: 4,
        title: "Functions",
        body:
            "<p>A function is a reusable set of steps. It takes inputs (parameters) and gives back an output with <code>return</code>.</p>" +
            "<pre>function add(a, b) {\n  return a + b;\n}</pre>" +
            "<p><b>Task:</b> finish <code>doubleIt</code> so it returns its input times 2.</p>",
        starter: "function doubleIt(n) {\n  // return n times 2\n}\n\nconsole.log(doubleIt(4));\n",
        hint: "Inside the function: return n * 2;",
        expose: ["doubleIt"],
        test: (r) => {
            const f = r.vars.doubleIt;
            if (typeof f !== "function") return "doubleIt needs to be a function.";
            const cases = [[4, 8], [-3, -6], [0, 0]];
            for (const [input, want] of cases) {
                const got = f(input);
                if (got !== want) return "doubleIt(" + input + ") gave " + got + ", but should give " + want + ".";
            }
            return null;
        },
    },
    {
        id: 5,
        title: "Making decisions with if / else",
        body:
            "<p><code>if</code> runs code only when a condition is true. <code>else</code> runs when it is not.</p>" +
            "<p>Comparisons: <code>===</code> equal, <code>&gt;=</code> greater or equal, <code>&lt;</code> less than. Using a single <code>=</code> assigns instead of comparing.</p>" +
            '<p><b>Task:</b> make <code>grade(score)</code> return "pass" when score is 50 or more, otherwise "fail".</p>',
        starter: "function grade(score) {\n  // your if / else here\n}\n\nconsole.log(grade(80));\nconsole.log(grade(20));\n",
        hint: 'if (score >= 50) { return "pass"; } else { return "fail"; }',
        expose: ["grade"],
        test: (r) => {
            const f = r.vars.grade;
            if (typeof f !== "function") return "grade needs to be a function.";
            const cases = [[80, "pass"], [50, "pass"], [49, "fail"], [0, "fail"]];
            for (const [input, want] of cases) {
                const got = f(input);
                if (got !== want) return "grade(" + input + ") gave " + JSON.stringify(got) + ", but should give " + JSON.stringify(want) + ".";
            }
            return null;
        },
    },
    {
        id: 6,
        title: "Loops",
        body:
            "<p>A loop repeats code. A <code>for</code> loop has three parts: where to start, when to keep going, and how to step.</p>" +
            "<pre>for (let i = 1; i &lt;= 3; i++) {\n  console.log(i);\n}</pre>" +
            "<p>That prints 1, 2, 3. Careful: a loop that never ends will freeze the tab. If that happens, close and reopen the page.</p>" +
            "<p><b>Task:</b> finish <code>sumTo(n)</code> so it adds up every number from 1 to n. <code>sumTo(5)</code> is 15.</p>",
        starter: "function sumTo(n) {\n  let total = 0;\n  // loop from 1 to n and add each number to total\n  return total;\n}\n\nconsole.log(sumTo(5));\n",
        hint: "for (let i = 1; i <= n; i++) { total = total + i; }",
        expose: ["sumTo"],
        test: (r) => {
            const f = r.vars.sumTo;
            if (typeof f !== "function") return "sumTo needs to be a function.";
            const cases = [[1, 1], [5, 15], [100, 5050]];
            for (const [input, want] of cases) {
                const got = f(input);
                if (got !== want) return "sumTo(" + input + ") gave " + got + ", but should give " + want + ".";
            }
            return null;
        },
    },
];

// ---------- PROGRESS (saved in this browser) ----------
let state = loadState();

function loadState() {
    try {
        return JSON.parse(localStorage.getItem("daily-code-lab")) || { done: {}, days: [], current: 0 };
    } catch (e) {
        return { done: {}, days: [], current: 0 };
    }
}

function saveState() {
    try {
        localStorage.setItem("daily-code-lab", JSON.stringify(state));
    } catch (e) {
        /* storage unavailable: progress just won't persist */
    }
}

function dayString(d) {
    return d.toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
}

function getStreak() {
    const d = new Date();
    if (!state.days.includes(dayString(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (state.days.includes(dayString(d))) {
        n++;
        d.setDate(d.getDate() - 1);
    }
    return n;
}

// ---------- RUNNING CODE ----------
function runCode(code, expose) {
    const logs = [];
    const fakeConsole = {
        log: (...args) => logs.push(args.map((a) => (typeof a === "string" ? a : JSON.stringify(a))).join(" ")),
    };
    const tail =
        "\nreturn {" + expose.map((n) => n + ": typeof " + n + " === 'undefined' ? undefined : " + n).join(",") + "};";
    try {
        const vars = new Function("console", code + tail)(fakeConsole);
        return { logs, vars, error: null };
    } catch (e) {
        return { logs, vars: {}, error: e.name + ": " + e.message };
    }
}

// ---------- PAGE ----------
const $ = (id) => document.getElementById(id);
const editor = $("editor");

function lesson() {
    return LESSONS[state.current];
}

function renderNav() {
    $("nav").innerHTML = "";
    LESSONS.forEach((l, i) => {
        const b = document.createElement("button");
        b.textContent = l.id + ". " + l.title;
        if (i === state.current) b.classList.add("current");
        if (state.done[l.id]) b.classList.add("done");
        b.addEventListener("click", () => openLesson(i));
        $("nav").appendChild(b);
    });
}

function renderStats() {
    const s = getStreak();
    $("streak").textContent = s + "-day streak";
    $("progress").textContent = Object.keys(state.done).length + " of " + LESSONS.length + " done";
}

function showOutput(res) {
    const out = $("output");
    out.textContent = res.logs.length ? res.logs.join("\n") : "(nothing printed)";
    if (res.error) {
        const e = document.createElement("div");
        e.className = "err";
        e.textContent = res.error;
        out.appendChild(e);
    }
}

function openLesson(i) {
    state.current = i;
    saveState();
    const l = lesson();
    $("lesson-title").textContent = l.id + ". " + l.title;
    $("lesson-body").innerHTML = l.body;
    editor.value = l.starter;
    $("hint").hidden = true;
    $("hint-btn").textContent = "Show hint";
    $("output").textContent = "Press Run to see what your code prints.";
    $("result").hidden = true;
    $("next").hidden = true;
    renderNav();
    renderStats();
}

$("run").addEventListener("click", () => showOutput(runCode(editor.value, lesson().expose)));

$("check").addEventListener("click", () => {
    const l = lesson();
    const res = runCode(editor.value, l.expose);
    showOutput(res);
    const box = $("result");
    box.hidden = false;
    const problem = res.error ? "Your code has an error: " + res.error : l.test(res, editor.value);
    if (problem) {
        box.className = "result fail";
        box.textContent = problem;
        $("next").hidden = true;
        return;
    }
    box.className = "result pass";
    box.textContent = "Correct. Lesson " + l.id + " complete.";
    state.done[l.id] = true;
    const today = dayString(new Date());
    if (!state.days.includes(today)) state.days.push(today);
    saveState();
    renderNav();
    renderStats();
    $("next").hidden = state.current >= LESSONS.length - 1;
    if (state.current >= LESSONS.length - 1) box.textContent += " That was the last lesson for now.";
});

$("hint-btn").addEventListener("click", () => {
    const h = $("hint");
    h.hidden = !h.hidden;
    h.textContent = lesson().hint;
    $("hint-btn").textContent = h.hidden ? "Show hint" : "Hide hint";
});

$("reset").addEventListener("click", () => {
    editor.value = lesson().starter;
});

$("next").addEventListener("click", () => openLesson(state.current + 1));

editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
        e.preventDefault();
        const s = editor.selectionStart;
        editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(editor.selectionEnd);
        editor.selectionStart = editor.selectionEnd = s + 2;
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        $("run").click();
    }
});

openLesson(Math.min(state.current || 0, LESSONS.length - 1));