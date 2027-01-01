
//immediately envoked function does't run into namespacign issues
(() => {

    /*

    WODIN'S COMPUTER WILL CALL ZOOPANIO BUT ALSO WANT IT TO BE STANDALONE FOR TESTING

    ZOOPANIO SHOULD HAVE SEVERAL CORE FEATURES

    style it like old 90s game, 'main menu' looks like a map of a zoo

    adoption center lets you get new animal eggs (each animal type has its own egg but can also have eggs with two types, can be either type of egg)

    you can go to the Office to check your Animal Inventory (wigglersim style list of animals and stats etc)

    you can click an Enclosure (and unlock more over time) to put up to two animals in there to see if they breed you new eggs

    a Zoopanio creature has rules horror for breeding.

zoopanio should have rules horror breeding 

and the rules combine like coinsim in children
animal 1
hates even numbers (wont breed on even days or hours)
do not look after the middle (if you look when its pm your time, it dies)
loves easily (twice as likely to breed)

animal two 
hates odd numbers
do not look before the middle
hates easily


might end up with a child that never breeds  or you can never look at

or one thats super easy to breed


    wigglersim style list of current animals (click an animal to check its rules)
if you want them to breed, place in "enclosure" together, (diorama or crunched photo bg)  simple animations (that  can be weird)
real time (eggs hatching, animals "leaving for the maze", etc)
you get paid once every 12 hours based on your current animal inventory
use money to buy new animals, buy upgrades (how many animals you can have at once) or buy new enclosures.

only two animals per enclosure. can take them out whenever but it might take days to breed

pulsing icon on enclosure button if an egg arrived, have to click it on enclosure to collect

if an animal is ready to leave for the maze it automatically leaves its enclosure. all you can do is "wave goodbye", nothing else

    */
    const src = `notes: zoo animals are called ZooPanions: Zoo Companions

    the game is called Zoopanio because of the ZooPanions

    wodin thinks zampanio is called that because its a refernce to this obscure game

    this is me testing the stuff.
    
    `

    const script = document.createElement("script");
    script.src = "scripts/WodinsComputer/Zoopanions.js";
    const body = document.querySelector("body")
    const head = document.querySelector("head");

    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "computer.css";
    head.append(style)
    body.append(script);
    script.onload = async () => {
        if (Object.values(all_themes).length === 0) {
            await initThemes();
        }
        console.log("JR NOTE: ", src)
        body.innerHTML = `<h1>Zoopanio render test</h1>`;
        const zoopanions = allZoopanions();
        for (let i = 0; i < 13; i++) {
            zoopanions.push(randomZoopanion());
        }
        const container = createElementWithClassAndParent("div", body, "office-zoopanions");

        for (const z of zoopanions) {
            z.renderForOffice(container);
        }

    }


})()

