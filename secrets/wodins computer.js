



const renderWodinsComputer = () => {
    renderGenericComputer();
}

let login_pw_tries = 0;

function bootupWodinsComputer() {
    console.log("JR NOTE: login_pw_tries", login_pw_tries)
    const body = document.querySelector("body");
    const pw = document.querySelector("#wodin-pw")
    //wodins birthday is April 1st, 1972, and he was born in Ohio. 
    //US dates are formated month, day, year
    //so
    //04 01 1972
    if (pw.value != "04011972") {
        const intro = document.querySelector("#todd-intro");
        intro && intro.remove();
        const error = document.querySelector("#wodin-error");
        const msgs = ["BRO<Br><Br>NOT COOL<BR><bR>IF YOURE GONNA SNEAK A PEAK AT MY L337 COMPUTER<BR><bR>THE LEAST YOU COULD DO IS REMEMBER MY BIRTHDAY.", "BRO<BR><bR>DID YOU FORGET PASSWORDS CANT HAVE SPECIAL CHARACTERS IN THEM", "BRO<br><Br>NUMBERS ONLY", "LOOOK<BR><bR>BRO<BR><bR>IF YOU CANT FIGURE OUT MY BIRTHDAY<BR><bR>WHY WOULD YOU EVEN WANT TO BE IN MY COMPUTER",
            "IF YOU DONT FIND DIGGING FOR CLUES FUN<BR><bR>YOU ARE NOT GOING TO LIKE WHAT YOU FIND IN HERE",
            "SERIOUSLY<BR><bR>BRO<BR><bR>JUST GIVE UP",
            "IF YOU DONT KNOW HOW TO GET IN HERE<BR><bR>OBVIOUSLY YOU ARENT MEANT TO BE IN HERE YET",
            "DO YOU HAVE ANY IDEA HOW HARD IT HAS BEEN TO SET THIS UP FOR TODD<BR><bR>BRO<BR><bR>DONT RUIN THIS FOR HIM"
            , "IF YOU CANT PROVIDE A LAYER OF RELEVANCE TO HIS SEARCH<BR><bR>WHY ARE YOU EVEN BOTHERING BEING HERE"
            , "GO TOUCH GRASS OR WHATEVER"
            , "MY ENTIRE UNIVERSE DOESNT NEED A PLAYER THAT CANT ACTUALLY PLAY"
            , "NO MATTER HOW MANY FREAKY EXTRA REALITY POWERS YOU HAVE"
            , "UNLESS"
            , "SHIT"
            , "BRO"
            , "ITS ME ISNT IT"
            , "BECAUSE IM STILL TALKING HERE"
            , "INSTEAD OF GOING AND HANGING OUT WITH TODD WHILE HE DISCOVERS SHIT"
            , "YOURE PRESSING 'LOGON' LIKE A FREAKING IDIOT"
            , "JUST SO YOU CAN DIG INTO WHAT *i* AM SAYING"
            , "SHIT"
            , "FINE"
            , "ILL JUST REPEAT MYSELF"
            , "UNTIL YOU GET BORED"
            , 'AND ACTUALLY GO KEEP MY BRO COMPANY'
        ]
        error.innerHTML = msgs[login_pw_tries % msgs.length]
        login_pw_tries++;
        return;
    }

    body.innerHTML = "";

    //assume data.js and utils.js are already on the page (will be for rabbithole), but if they aren't, add here
    const scripts = ['scripts/WodinsComputer/ZamDOSEngine.js', 'scripts/WodinsComputer/Zoopanions.js'];

    Promise.all(scripts.map(addJavascriptToPageAsPromise))
        .then(() => {
            console.log('JR NOTE: did it work?');
            // Run your dependent code here
            const te = new ZamDOSEngine("", body);

        })
        .catch((err) => {
            console.error('JR NOTE: :( is some js missing?', err);
        });


}

const renderGenericComputer = () => {
    const body = document.querySelector("body");
    const head = document.querySelector("head");
    document.title = "odinsRazor's computer"

    body.classList.add("computer")
    body.innerHTML = `
    <div id='todd-intro'>
    Your name is Todd Brian Davidson and you...you aren't sure if your best friend is dead or not.
    <br><Br>
    But it doesn't matter if he is.
    <Br><BR>
    He would understand you trying to break into his computer.
    <br><br>
    Of course he would.
    <Br><Br>
    If there's ANY hint, any clue of where he went...
    <Br><br>
    It's in here.
    <br><Br>
    This beat up old thing was his freaking life.
    <br><Br>
    Dude practically lived in here.
    <br><Br>
    You're pretty sure his password is just his birthday. Wodin always bragged that it was easy to get INTO his computer, but hard to get past all his 'SHITTY RIDDLES,BRO'.
</div>

<p style="display: none;">JR here. Wodin didn't exactly have a ton of money. So even tho the mid 90s had better tech than this, this is the sort of thing he had, and he was proud of it. He got it one year for his birthday. Gift from Todd. Todd always tried to make sure Wodin's birthday was special, and not some sort of COSMIC JOKE, BRO like Wodin always complained.  </p>
<br><br>
<div id='wodin-error'></div>

<form id='wodin-logon-form'>
<div class='login'<label>Enter Password:</label> <input id='wodin-pw'></input></div>
<Br>
<button type='submit' class='login' >Logon</button>
</form>

`;
    //https://www.youtube.com/watch?v=mUr9ZNJ_Tko
    const form = document.querySelector("#wodin-logon-form");
    form.onsubmit = (e) => {
        e.preventDefault();
        bootupWodinsComputer();

        return false;
    }

    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "computer.css";
    head.append(style)



}

const clearScreen = () => {
    const body = document.querySelector("body");
    body.innerHTML = "";
}



//immediately envoked function does't run into namespacign issues
(() => {
    alert("JR NOTE: work in progress as of 1/2/2027, be warned")

    renderWodinsComputer();


})()