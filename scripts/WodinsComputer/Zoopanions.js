/*
Zoopanions
Zoopanion
Zoopanio
Zampanio

it all makes sense

*/
//IC has music here and lets me use it: https://orionsascendant.newgrounds.com/audio, rate them!
class ZoopanionsGame {
    //each zoopanion in this array is in your Inventory (and can die in there but not breed)
    zoopanions = [];
    //thanks ic
    bgMusic = new Audio("http://farragofiction.com/CatalystsBathroomSim/audio_utils/ICmusic/1342170_Yet-Deeper.mp3");
    titleSong = "http://farragofiction.com/CatalystsBathroomSim/audio_utils/ICmusic/1342170_Yet-Deeper.mp3";
    enclosureSong = "http://farragofiction.com/CatalystsBathroomSim/audio_utils/ICmusic/1341076_Track1---Sneaking.mp3";
    ominousDrone = ""; //for fridays and midnights
    startedPlayingTimeCode;
    container;
    lastPlayedTimeCode; //uses this to figure out what happened while you were gone
    constructor() {

    }
    //rabbit hole when render to body, wodins computer will render to internal window
    render = (ele) => {
        this.container = ele;
        this.renderTitleScreen();
        //lets it turn its audio off and clean anything else up needed on window close
        let actuallyRendering = this.container.isConnected;
        const observer = new MutationObserver(() => {
            console.log("JR NOTE: observation")
            if (this.container.isConnected) {
                actuallyRendering = true;
            } else if (actuallyRendering && !this.container.isConnected) {
                this.cleanup();
                observer.disconnect(); // Stop observing once removed
            }
        });

        observer.observe(document.body, { childList: true });

    }

    cleanup = () => {
        this.bgMusic.pause();
    }

    renderTitleScreen = () => {
        const imageEle = createElementWithClassAndParent("img", this.container, "hub-image");
        imageEle.src = "scripts/WodinsComputer/Zoopanions/hub_one_unlocked.png";

        const button = createElementWithClassAndParent("button", this.container, "enter-button");
        button.innerText = "ZOOPANIONS";
        imageEle.onclick = () => {
            this.renderHub();
        }
        button.onclick = () => {
            this.renderHub();
        }
    }

    playSong = (src) => {
        this.bgMusic.src = src;
        this.bgMusic.play();

    }

    //stylzed map of your zoo that lets you click on enclosures (to breed zoopanions or to unlock the enclosure), the office or the adoption center
    renderHub = () => {

        this.playSong(this.titleSong);
        this.container.innerHTML = "";
        /*
        this.renderOffice();
        this.renderEnclosure();
        this.renderAdoptionCenter();
        */
        //placeholder
        const office = createElementWithClassAndParent("a", this.container);
        office.innerText = "Office";
        office.onclick = () => this.renderOffice();
        const adoption = createElementWithClassAndParent("a", this.container);
        adoption.innerText = "Adoption";
        adoption.onclick = () => this.renderAdoptionCenter();
        const enclosure1 = createElementWithClassAndParent("a", this.container);
        enclosure1.innerText = "enclosure1";
        enclosure1.onclick = () => this.renderEnclosure();
        const enclosure2 = createElementWithClassAndParent("a", this.container);
        enclosure2.innerText = "enclosure2";
        enclosure2.onclick = () => this.renderEnclosure();
        const enclosure3 = createElementWithClassAndParent("a", this.container);
        enclosure3.innerText = "enclosure3";
        enclosure3.onclick = () => this.renderEnclosure();
        const enclosure4 = createElementWithClassAndParent("a", this.container);
        enclosure4.innerText = "enclosure4";
        enclosure4.onclick = () => this.renderEnclosure();

    }

    //renders each zoopanion like wigglersim, little file cards for each, no animations, thats only for enclosures
    renderOffice = () => {
        this.container.innerHTML = "";
        this.container.innerText = "OFFICE TODO"
    }

    renderEnclosure = () => {
        this.container.innerHTML = "";
        this.container.innerText = "enclosure TODO"
    }

    renderAdoptionCenter = () => {
        this.container.innerHTML = "";
        this.container.innerText = "ADOPTION TODO"
    }

    checkTime = () => {
        console.log("JR NOTE: todo")
    }
}

/*
jadedResearcher — 8:51 AM
can make zoopanions in layers 
hunt is eye shine
eye is nidhogh style
flesh covers up the eyes with weird mounds
etc
jadedResearcher — 9:05 AM
the rules a zoopanion has depends on their type
hunt aligned might eat their enclosure mates and take on one or more of their rules, for example
corruption gives their enclosure mates a random one of their rules
eye lets you see extra stuff for anyone else in the enclosure
whats important is don't code a type till i have a handful of art assets for them
(can take different angle shots to count as different creatures too)
jadedResearcher — 9:16 AM
hunt is easy tho so lets wire that up
as our default zoopanion
hmmm
class based i guess
~~~
(future jr immediately made it not class based, or type based, lol, no plan survives contact with me)
*/

const allZoopanions = () => {
    const types = [];
    //constructor(species_name, imageName, speciesDescription, theme, subtheme, jsonData) {

    types.push(new Zoopanion("Perfect Victim", "gutssheep", "The Perfect Victim smiles gently as you tear into its flesh and the juicy organs within spills out. The Perfect Victim does not blame you, or cry or do anything other than placidly allow you to do what you want, all while remaining beautiful.  Could this be a metaphor for something?", FLESH, HUNTING))
    types.push(new Zoopanion("Foul Bird", "blood_goose", "The Foul Bird is known for its mounds upon mounds of flesh. Parts can be carved off and consumed without permanent injury to the bird. Unfortunately, it does not taste very good and is mostly used in survival situations.", FLESH, FLESH))
    types.push(new Zoopanion("Sparkle Dog", "sparkledog", "The Sparkle Dog is an ancient automaton made entirely of gold. It is said that ancient kings would keep them as guardians.", TECHNOLOGY, ROYALTY))
    types.push(new Zoopanion("Flesh Snail", "weirdfriend", "The Flesh Snail builds its home out of scraps of meat it finds on its travels. As more flesh is added, deeper layers are consumed by its slightly acidic skin for food.", FLESH, BUGS))
    //    types.push(new Zoopanion,"name","image","speciesdescription",TWISTING,TWISTING)

    return types;
}

//todo add numberss station mp3 file
const randomZoopanion = (optionalRand) => {
    //for now only hunt exists
    if (!optionalRand) {
        optionalRand = new SeededRandom(performance.now());
    }


    const zoopanion = optionalRand.pickFrom(allZoopanions());
    //set name, set personal description etc
    zoopanion.randomize(optionalRand);
    return zoopanion;
}


//a little creature to be your friend, not a pet, a zoo companion
class Zoopanion {
    img_path = "scripts/WodinsComputer/Zoopanions/Regular";
    personal_name = "Default"
    species_name = "Default Species"
    theme = TWISTING; //some zampanio type key for getting procedural data
    subtheme = HUNTING; //parents contribute to subtype directly (could match regular type), but 
    //two images, identically named, one png, one gif (for midnight/friday)
    imageName = "";
    ageSinceHatched = 0;
    hueRotation = 0; //just a few degrees

    //"going to the Labyrinth" is the child friendly euphamism for death
    lifespanInMinutes = 24 * 60 * 7; //a week by default
    parent1 = undefined;
    parent2 = undefined;
    numberChildren = 0;

    //each rule is a function that checks game state (time, other Zoopanion, enclosure details, etc ) and returns odds of breeding
    rules = []
    speciesDescription = "Is a Zoopanion.";
    description = "Likes to run a lot."
    //noon and midnight, fridays (as a kid, Wodin would drop EVERYTHING to play Zoopanions on fridays to see all the special content, its why he refused to work fridays at the convinience store, or go to class on fridays. Its why Wanda shuts everything down on fridays)
    specialDescription = "Is looking at you."

    //personal stuff will be randomized (name, description, etc)
    constructor(species_name, imageName, speciesDescription, theme, subtheme, jsonData) {
        this.species_name = species_name;
        this.speciesDescription = speciesDescription;
        this.theme = theme;

        this.imageName = imageName;
        this.subtheme = subtheme;
        if (jsonData) {
            this.init(jsonData);
        } else {
            this.randomize(new SeededRandom(performance.now()));
        }
    }

    //grab all keys from json and put into self blindly
    //im sure its fiiiiiine
    //whats the worst that can happen
    //i say
    //knowing that wastes are ABSOLUTELY going to be hacking their save data
    //ah well, hoepfully they don't break anything
    init(jsonData) {
        for (const [key, value] of Object.entries(jsonData)) {
            this[key] = value;
        }
    }

    randomize(rand) {
        //does nothing by default.
        //titles_raw
        //baby_first_names
        //baby_last_names
        //theme person words
        //regular first/last names
        //baby stuff slightly more likely, but not all
        const first_theme = all_themes[this.theme];
        //if don't hae a secondary theme fall back to first
        const second_theme = this.second_theme ? all_themes[this.second_theme] : all_themes[this.theme];

        const possible_first_names = [`${rand.pickFrom(baby_first_names)}`, `${rand.pickFrom(first_names)}`, `${rand.pickFrom(baby_first_names)}`]

        const possible_last_names = [`${rand.pickFrom(baby_last_names)}`, `${rand.pickFrom(last_names)}`, `${rand.pickFrom(baby_last_names)}`]

        const possible_titles = [`${rand.pickFrom(titles)}`, `${rand.pickFrom(titles)}`, `${rand.pickFrom(first_theme.getPossibilitiesFor(PERSON))}`, `${rand.pickFrom(second_theme.getPossibilitiesFor(PERSON))}`]

        const possible_traits = ["ordinary", `${rand.pickFrom(first_theme.getPossibilitiesFor(INSULT))}`, `${rand.pickFrom(second_theme.getPossibilitiesFor(INSULT))}`, `${rand.pickFrom(first_theme.getPossibilitiesFor(ADJ))}`, `${rand.pickFrom(second_theme.getPossibilitiesFor(ADJ))}`, `${rand.pickFrom(first_theme.getPossibilitiesFor(COMPLIMENT))}`, `${rand.pickFrom(second_theme.getPossibilitiesFor(COMPLIMENT))}`];
        console.log("JR NOTE: possible traits are", possible_traits)
        const nameOptions = [`${rand.pickFrom(possible_last_names)}`, `${rand.pickFrom(possible_titles)}`, `${rand.pickFrom(possible_titles)} ${rand.pickFrom(possible_first_names)}`, `${rand.pickFrom(possible_titles)} ${rand.pickFrom(possible_last_names)}`, `${rand.pickFrom(possible_titles)} ${rand.pickFrom(possible_first_names)} ${rand.pickFrom(possible_last_names)}`, `${rand.pickFrom(possible_first_names)} ${rand.pickFrom(possible_last_names)}`, `${rand.pickFrom(possible_first_names)}`];
        this.personal_name = titleCase(rand.pickFrom(nameOptions));


        //trait should map to color 1:1
        const possibleHues = [];
        for (let i = 0; i < possible_traits.length; i++) {
            possibleHues.push((-20 * i) + possible_traits.length * 10);
        }
        console.log("JR NOTE: possible hues", possibleHues)

        const trait_index = rand.getRandomNumberBetween(0, possible_traits.length - 1);
        this.hueRotation = possibleHues[trait_index]

        const trait = possible_traits[trait_index];

        console.log("JR NOTE: chosen trait is", trait)
        //their color determines their description, just so theres a quick 'oh this is what they're like' if you need it
        this.description = `They seem ${rand.pickFrom(["very", "sort of", "kind of", "a little", "extremely", "very", ""])} ${trait}.`
        this.specialDescription = "[PERSON] spooky description."
        this.lifespanInMinutes = 10000; //TODO grab some of the multipliers or whatever from themes to figure this out
    }

    getGraphicWithHue = () => {
        const imageEle = document.createElement("img")
        imageEle.src = this.imagePath1();
        imageEle.style.filter = `hue-rotate(${this.hueRotation}deg)`;
        return imageEle;
    }

    renderForOffice = (ele) => {
        const container = createElementWithClassAndParent("div", ele, "office-zoopanion");
        const photoEle = createElementWithClassAndParent("figure", container, "photo");

        const imageEle = this.getGraphicWithHue();
        photoEle.append(imageEle)

        const nameEle = createElementWithClassAndParent("figcaption", photoEle);
        nameEle.innerHTML = `<span class='office-name'><b>${this.personal_name}</b></span> <div class='office-species'>the ${this.species_name}</div>`;

        const descEle = createElementWithClassAndParent("div", container, 'blurb');
        descEle.innerText = this.description;

        const descElePokedex = createElementWithClassAndParent("div", container, 'pokedex');
        descElePokedex.innerText = this.speciesDescription;

    }

    getImageArray = () => {
        [this.imagePath1(), this.imagePath2()]
    }

    imagePath1 = () => {
        return `${this.img_path}/${this.imageName}.png`;
    }

    //may not exist
    imagePath2 = () => {
        return `${this.img_path}/${this.imageName}.gif`;
    }
}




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