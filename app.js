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

// ---------- COURSES AND QUIZ QUESTIONS ----------
const COURSES = [
    { id: "js", name: "JavaScript", lessons: LESSONS },
    { id: "py", name: "Python", soon: true },
    { id: "web", name: "HTML & CSS", soon: true },
];

// One quick question per lesson id. o = options, a = index of the right one, e = explanation.
const QUIZ = {
    1: { q: 'What does console.log("Hi") do?', o: ["Prints Hi to the output", "Saves Hi in a file", "Deletes Hi"], a: 0, e: "console.log prints whatever you give it." },
    2: { q: "After let n = 3; n = n + 2; what is n?", o: ["3", "5", "32"], a: 1, e: "n + 2 is 5, and that gets stored back in n." },
    3: { q: "If level is 3, what does `Level ${level}` give you?", o: ["Level level", "Level ${level}", "Level 3"], a: 2, e: "${ } is replaced by the variable's value." },
    4: { q: "What does return do in a function?", o: ["Sends a value back to the caller", "Prints to the screen", "Runs the function again"], a: 0, e: "return hands the result back to whoever called the function." },
    5: { q: "Which condition is true when score is exactly 50?", o: ["score > 50", "score >= 50", "score < 50"], a: 1, e: ">= includes the number itself." },
    6: { q: "How many times does the body of for (let i = 1; i <= 3; i++) run?", o: ["2", "3", "4"], a: 1, e: "i is 1, then 2, then 3. Then 4 fails i <= 3." },
};

state.xp = state.xp || 0;

// ---------- PAGE ----------
const $ = (id) => document.getElementById(id);

function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
}

function show(view) {
    $("home").hidden = view !== "home";
    $("player").hidden = view !== "player";
    window.scrollTo(0, 0);
}

function renderStats() {
    $("streak").textContent = "\u{1F525} " + getStreak();
    $("xp").textContent = "\u26A1 " + state.xp + " XP";
}

function renderHome() {
    $("courses").innerHTML = "";
    COURSES.forEach((c) => {
        const b = el("button", "chip" + (c.soon ? "" : " on"), c.name + (c.soon ? " (soon)" : ""));
        b.disabled = !!c.soon;
        $("courses").appendChild(b);
    });

    $("path").innerHTML = "";
    const next = LESSONS.findIndex((l) => !state.done[l.id]);
    LESSONS.forEach((l, i) => {
        const done = !!state.done[l.id];
        const b = el("button", "node " + (done ? "done" : i === next ? "now" : "locked"), done ? "\u2713" : String(l.id));
        b.disabled = !(done || i === next);
        b.setAttribute("aria-label", "Lesson " + l.id + ": " + l.title);
        b.addEventListener("click", () => start(i));
        const stop = el("div", "stop");
        stop.append(b, el("div", "stop-name", l.title));
        $("path").appendChild(stop);
    });
    renderStats();
    show("home");
}

// ---------- LESSON PLAYER: learn, then quick question, then code ----------
const STEPS = ["learn", "quiz", "code"];
let cur, step, earned, onAction;

function start(i) {
    cur = LESSONS[i];
    step = 0;
    earned = 0;
    show("player");
    renderStep();
}

function setAction(label, fn, disabled) {
    $("action").textContent = label;
    $("action").disabled = !!disabled;
    onAction = fn;
}

function feedback(kind, msg) {
    $("footer").className = "footer" + (kind ? " " + kind : "");
    $("feedback").textContent = msg || "";
}

function next() {
    step++;
    renderStep();
}

function renderStep() {
    const kind = STEPS[step];
    const st = $("stage");
    st.innerHTML = "";
    feedback("");
    $("fill").style.width = (step / STEPS.length) * 100 + "%";
    const parts = cur.body.split("<p><b>Task:</b>");

    if (kind === "learn") {
        st.appendChild(el("h2", "", cur.title));
        const d = el("div", "body");
        d.innerHTML = parts[0];
        st.appendChild(d);
        setAction("Continue", next);
    } else if (kind === "quiz") {
        const q = QUIZ[cur.id];
        let picked = null;
        let locked = false;
        st.append(el("h2", "", "Quick check"), el("p", "", q.q));
        const opts = q.o.map((t, i) => {
            const b = el("button", "opt", t);
            b.addEventListener("click", () => {
                if (locked) return;
                picked = i;
                opts.forEach((x, j) => x.classList.toggle("sel", j === i));
                $("action").disabled = false;
            });
            st.appendChild(b);
            return b;
        });
        setAction("Check", () => {
            locked = true;
            const ok = picked === q.a;
            opts[q.a].classList.add("right");
            if (!ok) opts[picked].classList.add("wrong");
            if (ok) earned += 10;
            feedback(ok ? "good" : "bad", (ok ? "Correct! " : "Not quite. ") + q.e);
            setAction("Continue", next);
        }, true);
    } else {
        const d = el("div", "body");
        d.innerHTML = "<p><b>Task:</b>" + parts[1];
        const ed = el("textarea");
        ed.value = cur.starter;
        ed.spellcheck = false;
        const run = el("button", "ghost", "Run");
        const hintBtn = el("button", "ghost", "Hint");
        const reset = el("button", "ghost", "Reset");
        const row = el("div", "row");
        row.append(run, hintBtn, reset);
        const hint = el("p", "hint", cur.hint);
        hint.hidden = true;
        const out = el("pre", "out", "Press Run to see your output.");
        st.append(el("h2", "", "Your turn"), d, ed, row, hint, out);

        const doRun = () => {
            const r = runCode(ed.value, cur.expose);
            out.textContent = (r.logs.length ? r.logs.join("\n") : "(nothing printed)") + (r.error ? "\n" + r.error : "");
            return r;
        };
        run.addEventListener("click", doRun);
        hintBtn.addEventListener("click", () => (hint.hidden = !hint.hidden));
        reset.addEventListener("click", () => (ed.value = cur.starter));
        ed.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                const s = ed.selectionStart;
                ed.value = ed.value.slice(0, s) + "  " + ed.value.slice(ed.selectionEnd);
                ed.selectionStart = ed.selectionEnd = s + 2;
            }
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                doRun();
            }
        });
        setAction("Check", () => {
            const r = doRun();
            const problem = r.error ? "Your code has an error: " + r.error : cur.test(r, ed.value);
            if (problem) return feedback("bad", problem);
            earned += 20;
            feedback("good", "Correct!");
            setAction("Finish", finish);
        });
    }
}

function finish() {
    if (!state.done[cur.id]) state.xp += earned;
    state.done[cur.id] = true;
    const today = dayString(new Date());
    if (!state.days.includes(today)) state.days.push(today);
    saveState();
    $("fill").style.width = "100%";
    $("stage").innerHTML = "";
    $("stage").append(el("h2", "", "Lesson complete"), el("p", "", "You earned " + earned + " XP. Streak: " + getStreak() + " days."));
    feedback("good", "Nice work.");
    setAction("Back to the path", renderHome);
    renderStats();
}

$("action").addEventListener("click", () => onAction());
$("quit").addEventListener("click", renderHome);
$("home-btn").addEventListener("click", renderHome);
renderHome();