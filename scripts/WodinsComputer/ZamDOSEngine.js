

const defaultSpeed = 66;

const createElementWithIdAndParent = (eleName, parent, id, className) => {
    const ele = createElementWithId(eleName, id, className);
    parent.append(ele);
    return ele;
}

const createElementWithId = (eleName, id, className) => {
    const ele = document.createElement(eleName);
    if (id) {
        ele.id = id;
    }
    if (className) {
        ele.className = className;
    }
    return ele;

}

class ZamDOSEngine {
    typing = false;

    speed = defaultSpeed;
    clickAudio = new Audio("audio/web_SoundFX_254286__jagadamba__mechanical-switch.mp3");
    text = "";
    parent;
    form;
    clickyNoises;
    constructor(text, parent) {
        this.parent = parent;
        this.text = text;
        this.init();
        this.clickyNoises = new KeyboardClickyNoises();
        document.addEventListener('keydown', (event) => {
            // Ignore held-down keys firing repeatedly
            if (event.repeat) return;

            this.clickyNoises.click();
        });
        document.addEventListener('keyup', (event) => {
            // Ignore held-down keys firing repeatedly
            if (event.repeat) return;

            this.clickyNoises.click();
        });
    }

    ls = () => {
        const filesRaw = `zoopanio.exe
        shitty-riddles.txt
        README.txt
        cool-jams.mp3`;
        const files = filesRaw.trim().split("\n");
        let ret = "<div class='ls-block'>";
        for (const file of files) {
            ret += `<span class='ls-item'>${file}</span>`
        }
        return ret + "</div>";


    }

    //if no value, provide generic help, should explain all other commands
    //wodin customized all this help files
    help = (value) => {
        console.log("JR NOTE: value is ", value)
        if (value.trim() === "") {
            return `BRO, DID YOU KNOW YOU CAN CUSTOMIZE THE HELP TEXT?
            <bR>
            ANYWAYS, FUTURE ME, YOU GET THE DRILL.
            <BR><br>
            ls TO LIST OUT STUFF ON THE COMPUTER
            <bR>
            run TO ACTUALLY RUN A COMMAND
            <bR><bR>
            RUN zoopanio.exe
            <br><Br>
            OR WHATEVER
            <br><Br>
            AND help YOU CAN TYPE TO GET INFO ON SPECIFIC THINGS
            <br><br>
            help ls
            <br>
            AND IF ITS not FUTURE ME
            <bR><BR>
            TODD, BRO
            <bR>
            I TOLD YOU YOURE NEVER GONNA GET PAST MY SICK RIDDLES
            <bR>
            JUST GIVE UP

            `
        }
        if (value.toLowerCase().includes("ls")) {
            return `ls STANDS FOR LIKE
            <BR>
            LIST
            <BR>
            IT LETS YOU SEE EVERYTHING THE COMPUTER HAS WHERE YOU ARE
            <bR>
            I DISABLED DIRECTORIES
            <bR>
            WHATS THE POINT OF not HAVING EVERYTHING IN A BIG PILE
            <bR>
            SO YOU CAN SEE EVERYTHING ON MY MACHINE JUST BY TYPING LS`;
        }

        if (value.toLowerCase().includes("help")) {
            return `help IS...THIS
            <BR>
            SERIOUSLY
            <BR>
            BRO
            <bR>
            WHY DO YOU NEED HELP WITH HELP
            <bR>
            WERE YOU HOPING IT WAS A SECRET OR SOMETHING
            <bR>
            TODD, DO YOU REALLY THINK MY RIDDLES ARE that SHITTY`;
        }

        if (value.toLowerCase().includes("run")) {
            return `run RUNS A PROGRAM
            <BR>
            BOGGLE VACANTLY AT MY L337 HAX0R POWERS BRO
            <br><Br>
            I MADE IT SO IT AUTOMATICALLY FIGURES OUT WHAT PROGRAM TO USE TO RUN SOMETHING
            <BR>
            SO TEXT FILES OPEN UP IN THE READER
            <BR>
            AUDIO PLAYS IN THE MUSIC PLAYER
            <BR>GAMES OPEN UP NORMAL STYLE
            <BR>
            SO NOW I DON'T GOTTA FIGURE OUT MORE THAN ONE RUN COMMAND
            <BR>
            SMART RIGHT`;
        }

        if (value.toLowerCase().includes("me")) {
            return `BRO
            <bR>
            I CANT actually HELP YOU
            <BR>
            IM JUST SOME WORDS I WROTE LIKE
            <BR>
            IN 1993
            <Br>
            GOING TO COLLEGE SOON BRO
            <bR>
            MAYBE I'LL LEARN EVEN MORE L337 HAXOR THINGS
            <bR>
            BUT I BET I STILL WONT BE ABLE TO MAKE A PROGRAM THAT CAN HELP YOU LIKE HOWEVER YOU MEANT`;
        }
        return "BRO<BR>I HAVE no IDEA WHAT YOU NEED HELP WITH"

    }

    run = (value) => {
        return "TODO: run "

    }

    enter = () => {
        const value = this.input.value;
        console.log("JR NOTE: hit enter with value", value)
        this.terminal_content.innerHTML += "<br><br>$ " + value;
        this.input.value = "";
        let ret = "UNKNOWN COMMAND: " + value;
        if (value.toUpperCase().startsWith("RUN")) {
            ret = this.run(value.toLowerCase().replace("run", ""));
        }

        if (value.toUpperCase().startsWith("HELP")) {
            ret = this.help(value.toLowerCase().replace("help", ""));
        }

        if (value.toUpperCase().startsWith("LS")) {
            ret = this.ls();
        }

        this.terminal_content.innerHTML += "<br>" + ret;
        this.input.scrollIntoView();

    }

    init = () => {
        if (!this.parent) {
            return;
        }
        window.onmousedown = () => {
            this.speed = 0;
        }
        window.onmouseup = () => {
            this.speed = defaultSpeed;
        }

        window.ontouchstart = () => {
            this.speed = 0;
        }
        window.ontouchend = () => {
            this.speed = defaultSpeed;
        }
        this.parent.style.cssText =
            `font-family: gamer;
        color: #00ff00;
        font-size: 18px;
        background:black;`;

        const crt = createElementWithId("div", "crt")
        const scanline = createElementWithIdAndParent("div", crt, undefined, "scanline")
        const lines = createElementWithIdAndParent("div", crt, undefined, "lines")
        const terminal = createElementWithIdAndParent("div", crt, "terminal")

        //first is text, then is input section
        this.terminal_content = createElementWithClassAndParent("div", terminal);
        this.terminal_content.innerText = this.text;
        const form = createElementWithClassAndParent("form", terminal);

        this.input = createElementWithIdAndParent("input", form, "terminal-input");
        this.input.placeholder = "Type commands here..."
        this.input.value = "help"
        const button = createElementWithClassAndParent("button", form)
        button.type = "submit"
        button.alt = "Yes yes, I know that REAL DOS/Unix oses didn't have submit buttons but..."
        button.title = "being extra careful to be mobile friendly"
        button.innerText = "Submit Command"
        form.onsubmit = (e) => {
            e.preventDefault();
            this.enter();

            return false;
        }

        this.parent.append(crt);
        this.input.focus();
        this.enter()

    }


    play = () => {
        this.transcript(this.text);
    }

    transcript = async (linesUnedited) => {


        const lines = linesUnedited.split("\n");

        const terminal = this.terminal_content;
        if (!terminal) {
            return;
        }
        terminal.innerHTML = "";

        const element = document.createElement("div");
        terminal.append(element);
        element.innerHTML = "$ ls"
        this.clickAudio.play();
        for (let line of lines) {
            if (line.trim() !== "") {
                const element = document.createElement("span");
                terminal.append(element);
                element.innerHTML = line;
                this.clickAudio.play();

                await sleep(this.speed * 10);
            }

        }
    }


    //this version of typeWrite skips certain tags but does them all at once
    //(necessary to capture html)
    //v1 just skips lines that start with [
    //and v2 doesn't play a sound or sleep between [ and ] tags
    //but neither is sufficient to handle html, so v3 is born
    //i will, of course, forget where v3 is.
    //v2, btw, is in SecurityLog
    //and v1 is in ATranscript and ASecondTranscript
    //because YES the code is intentionally a shitty maze for my future self
    //and i guess any future Heirs
    typeWrite = async (scroll_element, element, text) => {
        this.typing = true;
        let skipping = false;
        for (let i = 0; i < text.length; i++) {
            if (text.charAt(i) === "[" || text.charAt(i) === "<") {
                skipping = true;
                i = this.doChunkAllAtOnce(element, i, text);
            }
            if (!skipping) {
                await sleep(this.speed);

                this.clickAudio.play();
                element.innerHTML += text.charAt(i);
            }
            scroll_element.scrollTop = scroll_element.scrollHeight;
            skipping = false;
            if (!this.typing) {
                break;
            }
        }
    }

    doChunkAllAtOnce = (ele, start_index, text) => {
        const offset = 0;
        //look for ending offset
        //create new span element
        //have its inner html be the chunk
        //return the new stop index
        //ignore any tag stuff before this point (it was already processed)
        const subtext = text.substring(start_index)
        const starting_char = text[start_index];
        let charsTillEnd = 0;
        if (starting_char === "<") {
            charsTillEnd = subtext.indexOf(">") + 1
        } else if (starting_char === "[") {
            charsTillEnd = subtext.indexOf("]") + 1
        }

        ele.innerHTML = text.substring(0, start_index + charsTillEnd);
        return start_index + charsTillEnd;
    }
}

//using the audio context (like i did for corn maze)
//cuz the House in lavinraca this year taught me that 
//<audio>tags start chewing thru memory if you use too many
//whoops
//plus internet says this should be better for rapid clicky clicks
class KeyboardClickyNoises {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    clickBuffer = null;
    //https://github.com/joshwcomeau/button-sounds/blob/main/docs/raw-audio-files.md
    //the git hub lists out that all audio samples start 1 second in, last exactly 200ms and the next starts at the next second mark
    //start, duration pairs, in ms
    noiseTimecodes = [
        [1000, 200],
        [2000, 200],
        [3000, 200],
        [4000, 200],
        [5000, 200],
        [6000, 200],
        [7000, 200],
        [8000, 200],


    ]
    constructor() {
        //can't do it locally cuz CORS issue, so annoying
        //YES i could wire up a node server (or even have vs code play the part)
        //but damn it i like the way completely vanilla javascript as a file on my computer fEELS
        fetch('http://farragofiction.com/MallSim/audio/asus-kbd-soft.mp3')
            .then(res => res.arrayBuffer())
            .then(data => this.audioCtx.decodeAudioData(data))
            .then(buffer => { this.clickBuffer = buffer; });
    }

    //plays a random click
    click = () => {
        if (!this.clickBuffer) return;

        //neat, i don't need to just guess if i'm allowed to play audio like with <audio> tags
        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        const chosen = pickFrom(this.noiseTimecodes);
        //stored in ms (its what the github source uses), convert to seconds
        const start = chosen[0] / 1000
        const duration = chosen[1] / 1000;



        const source = this.audioCtx.createBufferSource();
        source.buffer = this.clickBuffer;

        //tiny bit of variation maybe
        source.playbackRate.value = 0.95 + Math.random() * 0.1;

        source.connect(this.audioCtx.destination);
        source.start(0, start, duration);
    }

}

