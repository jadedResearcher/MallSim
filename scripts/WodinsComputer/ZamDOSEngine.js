
//needs zoopanio to work
/*

    const script = document.createElement("script");
    script.src = "scripts/WodinsComputer/Zoopanions.js";
    const body = document.querySelector("body")
    body.append(script);
*/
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
    //files are at very bottom so they can see functions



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

    renderZoopanio = (src) => {
        const ele = document.createElement("div");
        ele.className = "zoopanio"
        const zoo = new ZoopanionsGame();
        zoo.render(ele);

        return ele;
    }

    renderHTML = (ramble) => {
        const ele = document.createElement("div");
        ele.className = "html-window"
        ele.innerHTML = `${ramble}`;
        return ele;
    }

    renderImage = (src) => {
        const ele = document.createElement("div");
        ele.className = "photo"
        ele.innerHTML = `<img src ='${src}'>`;
        return ele;
    }

    pending = () => {
        const ele = document.createElement("div");
        ele.className = "notepad"
        ele.innerHTML = `hello world, jr hasn't gotten to this <b>yet</b> lulz<Br><Br>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed facilisis felis a libero elementum, sit amet maximus mi facilisis. Aliquam rhoncus, lectus in egestas laoreet, elit purus laoreet mauris, eget faucibus eros lectus id nulla. Nulla eu dolor et velit pharetra fringilla eu eu tortor. Fusce magna neque, euismod et dictum ac, vulputate eget sapien. Nam mollis justo nibh, ut feugiat urna tempor ut. Nam rhoncus urna sit amet convallis condimentum. Proin vitae finibus est, eu pellentesque enim. Duis tortor tellus, aliquam eget pretium ut, interdum nec nisi. Aliquam erat volutpat. Curabitur metus mi, laoreet et auctor et, pulvinar sit amet velit.
<Br><Br>
Morbi varius condimentum ipsum luctus consectetur. Nam eu massa malesuada lorem condimentum interdum. Donec scelerisque eget mauris et sodales. Aliquam varius eros interdum massa sollicitudin, at consequat mi volutpat. Fusce tortor sem, interdum sed nisi eget, blandit suscipit enim. Duis ullamcorper neque et dolor elementum molestie. Duis eu erat non nulla porta aliquam.
<Br><Br>
In hac habitasse platea dictumst. Morbi elementum gravida scelerisque. Nulla facilisi. Sed at risus sed dui eleifend tincidunt id a dui. Integer finibus leo et felis consequat, in lobortis dui gravida. Proin venenatis volutpat sem eget convallis. Fusce volutpat nulla sem. In ullamcorper vel orci ac hendrerit.
<Br><Br>
Pellentesque at justo hendrerit, vulputate tortor tincidunt, cursus purus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Nunc purus ligula, tincidunt quis commodo quis, maximus ac ex. Vivamus eget justo aliquet, dictum dolor sed, euismod neque. Mauris id sem sapien. Sed nec dui eu tortor mollis interdum euismod vitae ipsum. Nulla eu lorem at turpis porta congue vel lobortis magna. In varius dolor nec metus porta laoreet.
<Br><Br>
Vivamus vitae lectus quis purus mollis facilisis. Vivamus vel lacus quis turpis pellentesque vulputate. Sed orci est, varius at lobortis vitae, volutpat ac turpis. Nullam auctor purus eget elit imperdiet porta. Aliquam feugiat dapibus lectus id iaculis. Fusce ut dui ut orci luctus scelerisque in pretium neque. Sed mollis interdum libero, non tempus eros ornare a. Suspendisse varius risus libero, sit amet viverra risus tempus vel. Mauris luctus maximus orci, ac bibendum ex semper sit amet. Ut aliquam laoreet ligula interdum venenatis. Donec commodo, mi nec feugiat sollicitudin, magna mi aliquet augue, non pretium ipsum ex id tortor. Duis molestie ante non velit vulputate, a mollis sapien posuere.`
        return ele;

    }

    ls = () => {
        const fileNames = Object.keys(this.files)
        let ret = "<div class='ls-block'>";
        for (const file of fileNames) {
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
        const choice = this.files[value.trim()];
        this.choice = value;
        if (choice) {
            //whether password protected or not, choice should be an already created dom element that is not yet attached to the actual document object model
            this.renderWindow(choice);
            return "Displaying Window for: " + value;
        }
        return "BRO<BR>ARE YOU SURE THATS A FILE YOU CAN RUN: " + value

    }


    unlockedFile = (contentEle) => {
        const window = this.makeNewWindowWithContentEle(contentEle);
        const title = window.querySelector(".window-title");
        title.innerText = this.choice;
        return window;
    }


    //if you get the password correct, the contentEle will render
    //fun fact i've confused myself while writing this and the other window thing
    //think i changed my mind three times while doing it and now i'm not quite sure what does or does not need to be wrapped in a makeNewWindowWithContentEle
    //ah well, making mazes is kinda my thing, its fine
    passwordProtectedFile = (password, hint, contentEle) => {
        const ele = document.createElement("div");
        ele.className = "passwordWindow"
        ele.innerHTML = `<form>
<div class='login'<div>HINT: ${hint}</div><br><Br><label>Enter Password:</label> <Br><input class='file-pw'></input></div>
<Br>
<button type='submit' class='login' >Submit</button>
</form>`
        const form = ele.querySelector("form");

        form.onsubmit = (e) => {
            const input = ele.querySelector("input")

            e.preventDefault();
            if (input.value === password) {
                ele.parentElement.remove();
                new Audio("http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/correct.mp3").play();
                const window = this.makeNewWindowWithContentEle(contentEle);
                this.renderWindow(window);
                const title = window.querySelector(".window-title");
                title.innerText = this.choice;

            } else {
                input.value = "";
                const no = createElementWithClassAndParent("div", form);
                no.innerText = "WRONG PASSWORD, BRO"
                new Audio("http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/nope.mp3").play();
            }

            return false;
        }
        const ret = this.makeNewWindowWithContentEle(ele, "Password Required To Access File!")
        return ret;
    }



    renderWindow = (window) => {
        const body = document.querySelector("body");
        const title = window.querySelector(".window-title");
        title.innerText = this.choice;
        body.append(window);

    }

    makeNewWindowWithContentEle = (contentEle, title) => {
        const window = document.createElement("div");
        window.className = "window"

        window.focus();
        const titleSection = createElementWithClassAndParent("div", window, "window-title-container");
        const titleEle = createElementWithClassAndParent("div", titleSection, "window-title");
        titleEle.innerText = title;

        const closeButton = createElementWithClassAndParent("button", titleSection, "window-button");
        closeButton.innerText = "X";

        const popupbody = createElementWithClassAndParent("div", window, "window-body");
        popupbody.append(contentEle);

        closeButton.onclick = () => {
            window.remove();
            //just in case somehow theres multiple
            document.querySelectorAll(".window").forEach((x) => x.remove());
        }
        return window;

    }

    /*
password for laptop itself (just wodins bday: 04011972 (give hint)
email
encrypted folders with images
encrypted folders with downloaded website backups (including the Twins pirate media site. downloads no longer work but ppls comments are still there)
a diary with an actually good password
maybe zoopanio is in there??? like a petscop type game wodin played password riddles could be references to that
    */

    enter = () => {
        const value = this.input.value;
        this.terminal_content.innerHTML += "<br><br>$ " + value;
        this.input.value = "";
        let ret = "UNKNOWN COMMAND: " + value;
        if (value.toUpperCase().startsWith("RUN")) {
            ret = this.run(value.replace(/run/gi, ""));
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


    oneCharacterAtATime = () => {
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


    files = {
        "zoopanio.exe": this.unlockedFile(this.renderZoopanio()),
        "bts.jpg": this.unlockedFile(this.renderImage("scripts/WodinsComputer/behind_the_scenes.png")),
        "what-is-zampanio.html": this.passwordProtectedFile("shambling horror", "A you that is not you.", this.renderHTML(whatIsZampanio)),
        "shitty-riddles.txt": this.passwordProtectedFile("test", "test", this.pending()),
        "hello-world.txt": this.unlockedFile(this.pending()),
        "README.txt": this.unlockedFile(this.pending()),
        "cool-jams.mp3": this.passwordProtectedFile("test", "test", this.pending()),
        "cool_video.mp4": this.passwordProtectedFile("test", "test", this.pending()),
    }
}



const whatIsZampanio = `BRO
<bR><bR>
I SAW THIS PIC ON A FORUM THE OTHER DAY.
<BR><bR>
LIKE A FAKE AD THING?
<img src ='scripts/WodinsComputer/BRO_IJUSTSAWTHISAD_WHATS____ZAMPANIO_ISITRELATEDTO_ZOOPANIONS.png'>
<BR><bR>
AND I WAS ALL 'WHAT IS ZAMPANIO BRO'
<bR><bR>
AND THEN I REMEMBERED THAT OLD KINDA SCARY GAME TODD GOT ME WHEN WE WERE KIDS
<BR><bR>
ZOOPANIONS!
<bR><BR>
PROBABLY NOT RELATED?
<bR><bR>
BUT BRO
<bR><bR>
YOU KNOW I HAD TO BUST OUT MY L337 INTERNET SEARCHING SKILLZ TO CHECK IT OUT
<bR><bR>
TURNS OUT IT MIGHT BE
<BR><bR>
DROP THE N TO GET ZOOPANIO
<BR><bR>
DROP THE ANIMAL REFERENCE TO MAKE IT A LITTLE HARDER TO TELL THEY'RE TOTALLY STEALING THE NAME
<BR><bR>
NOT SURE WHAT A 'ZAM' IS
<bR><bR>
BUT STILL
<bR><bR>
APPARENTLY THERES WHOLE FLAMEWARS ON THE INTERWEBS ABOUT WHETHER OR NOT ZAMPANIO IS REAL OR NOT
<BR><bR>
AND IF IT is REAL
<bR><bR>
IF ITS A REFERENCE TO ZOOPANIONS OR IF ZOOPANIONS WAS A REFERENCE TO IT
<BR><BR>
REALLY FUN STUFF
<bR><bR>
MIGHT NEED TO DIVE MORE INTO THIS RABBIT HOLE, LULZ

`;
//https://www.reddit.com/r/internetcollection/comments/kn7hsf/the_longest_text_ever_i_think/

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

