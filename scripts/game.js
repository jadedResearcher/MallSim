const CORRIDOR_NAME = "Hall"
const BUNKER_NAME = "Bunker From Nothing At All Its Probably Fine It's Great In Here :)" //witherby tries not to feel jealous that HIS death does not make neville go into the bunker and end the world, and feels guilty that he fails...guilty for so many reasons (he's monstrous to be jealous of nevilles familial relationship, he's monstrous to wish an apocalypse upon the world he's monstrous to not be satisfied being alone alone alone alone alone alone alone alone alone)
/*
whats funny to me
is he's ALSO jealous
that neville cares so much as to end the world
and feels guilty he's "so cold" he'd never do that
ignoring the fact
that he LITERALY did that once
with ice

its not the same obviously
he did that for 

>checks notes

dispassionate reasons
he's not emotional
like he simultaneously is jealous of ria and neville for being "so warm"
and also certain he is "too emotional" and has to hide it all away to protect everyone including himself

*/
//row - 1
const getNorth = (map, row, col) => {
    if (!map[row]) {
        return;
    }
    if (row < 1) {
        return undefined;
    }
    return map[row - 1][col];
}

//col + 1
const getEast = (map, row, col) => {
    if (!map[row]) {
        return;
    }
    //console.log("JRNOTE: getEast", { map, row, col })
    return map[row][col + 1];
}

//col-1
const getWest = (map, row, col) => {
    if (!map[row]) {
        return;
    }
    return map[row][col - 1];
}

//row + 1
const getSouth = (map, row, col) => {
    if (!map[row]) {
        return;
    }
    //three elements, 0,1,2, if row is 3 its undefined
    if (row >= map.length - 1) {
        return undefined;
    }
    return map[row + 1][col];
}



class Game {
    corporateMandatedLove = false; //guess what day im writing this lol
    players = [];
    abMode = false;
    radioPlaying = false;
    kTooLittle = false;
    kTooBig = false;
    tick_funeral_began = undefined; //for camille and ria
    bunker_phase = 0; //is neville breaching x2 combo?
    hunting = false; //is one of the twins breaching?
    orchestra_name = "LeeHunter"
    pending_clone_players = [];//why do we need this? :) :) ;)
    //peewee devours any new looping players before they can reach the next universe (useful if you want AB's session to ACTUALLY be helpful instead of filled with fate breaking assholes)
    eatWastesAutomatically = false;
    summary;
    trickster_closer_eating_all_fruit = false; //come on did you REALLY think she's stay away from this?
    trickster_closer_repelled = false;
    fruitApocalypse = false; //srsly don't let her eat the fruit
    fireApocalypse = false; //poor ria
    current_tick = 0;
    initial_player_count = 0;
    finished = false;
    //list of special events, in order (not as detailed as AB will need, maybe,but a start)
    //the generic event handles adding this, custom events don't need to worry
    //but you can also add to this so ab shows thigns that aren't TECHNICALLY events , like getting stuck in the infinite parking lot
    event_list = []; //list of strings
    theme_keys = []; //collated from the players
    rand;//only thing storing it, pass it to anything that needs to use it
    //each row is a row in the map
    //each cell is either undefined or a room in the mall
    map = [];
    scenarios = [];
    constructor(rand, eatWastesAutomatically, abMode = false) {
        //because i was dumb enough to make general events a global variable it caused AB to be haunted by thousands of wailing ria's, certain that Camille was dead (when she just had died in a previous universe),and because it would be too hard to make it not global, just have every game reset it
        generalEvents = [...generalEventsOriginal];
        this.summary = new GameSummary();
        this.rand = rand;
        this.abMode = abMode;
        this.eatWastesAutomatically = eatWastesAutomatically;
        this.players = randomParty(rand);
        this.addLoopingPlayersIfAny();
        this.syncToPlayers();
        this.scenarios = [new CopScenario(), new AlyaScenario()]
    }

    syncToPlayers = () => {
        setSpritesForParty(this.rand, this.players);//game handles this because we don't want doubles
        this.initial_player_count = this.players.length;
        for (let player of this.players) {
            this.theme_keys = this.theme_keys.concat(player.theme_keys);
        }
        //resets them for this game, yeah im mixing an object and global variables
        //so sue me
        initThemeLocations(this.rand);
    }

    //not for looping
    exportPlayersForCustomization = () => {
        return JSON.stringify(this.players.map((i) => i.export()))
    }

    /*
    overrides the natives of this universe with whoever you want instead
    there are definitely no ethical considerations for doing this and there is no good reason why inhabitants of this universe
    are terrified of Observers like you :) :) ;)

    its a mystery for the ages

    anyways don't forget that themes and sprite stuff aren't strings, but indices

    theme_keys: this.theme_keys.map((t) => keys.indexOf(t)),
    sprite_aspect: Object.keys(aspect_mapping).indexOf(this.sprite_aspect),
    sprite_class: Object.keys(class_mapping).indexOf(this.sprite_class)
    */
    importPlayersFromJSON = (json_text) => {
        try {
            const json = JSON.parse(json_text);
            const players_to_add = [];
            for (let cultist of json) {

                const theme_keys = cultist.theme_keys.map((t) => keys[t])
                const np = new Entity(theme_keys, this.rand);
                np.name = cultist.name;
                np.title = cultist.title;
                np.wasted = cultist.wasted;
                np.musical = cultist.musical;
                np.corrupted = cultist.corrupted;
                all_entities[np.title] = np;
                np.relationships = {};
                for (let [key, value] of Object.entries(cultist.relationships)) {
                    np.relationships[key] = new Relationship(value.value, value.romantic, value.familial);
                }
                //new Relationship(value, romantic, familial)
                np.stats = {};
                for (let [key, value] of Object.entries(cultist.stats)) {
                    np.stats[key] = parseFloat(value);
                }
                if (cultist.sprite_aspect) {
                    np.sprite_aspect = Object.keys(aspect_mapping)[cultist.sprite_aspect];
                }
                if (cultist.sprite_class) {
                    np.sprite_class = Object.keys(class_mapping)[cultist.sprite_class];
                }
                np.fear = 13; //they can't quite explain why but they feel uneasy about....something
                players_to_add.push(np);
            }
            this.players = [...players_to_add]
            this.players[0].leader = true;

        } catch (e) {
            alert("JR NOTE: what are you trying to pull. this isn't valid json to grab players from...")
            console.error(e)
            console.error("JR NOTE: what are you trying to pull. this isn't valid json to grab players from...")
        }
    }

    /*if a 'canon' player shares the title of a looping player
    that looping player also spawns
    i don't care if your name is piper or camellia or the "Innocent"
    if your TITLE is the Eye Killer you are the alternate self of the Eye Killer, deal with it
    tbf tho those three actually are genetically identical
    and titles are so varied that its going to be unlikely that you spawn as the alternate self of someone who isn't extremely similar to you
    but this amuses me anyways
    NOTE: this does mean if you have a million billion looping cultists this call will be hella slow
    thats literally the cautionary tale of zampanio
    let peewee eat them. cultists fit perfectly  in peewee mouth etc
    https://www.tumblr.com/elodieunderglass/186312312148/luritto-cornerof5thandvermouth */
    addLoopingPlayersIfAny = () => {
        const players_to_add = [];
        for (let player of this.players) {

            for (let cultist of globalDataObject.loopingCultists) {
                if (player.title === cultist.title) {
                    const looping_player = new Entity(cultist.theme_keys, this.rand);
                    looping_player.name = "Lost To Zampanio";
                    looping_player.title = cultist.title;
                    //all_entities[np.title] = np; everyone knows them as the name of the version of them native to this session, 

                    looping_player.relationships = {};
                    for (let [key, value] of Object.entries(cultist.relationships)) {
                        looping_player.relationships[key] = new Relationship(value.value, value.romantic, value.familial);
                    }
                    //new Relationship(value, romantic, familial)
                    looping_player.stats = cultist.stats;
                    looping_player.wasted = true;
                    if (cultist.sprite_aspect) {
                        looping_player.sprite_aspect = cultist.sprite_aspect;
                    }
                    if (cultist.sprite_class) {
                        looping_player.sprite_class = cultist.sprite_class;
                    }
                    players_to_add.push(looping_player);
                    if (!cultist.times_looped) {
                        cultist.times_looped = 0;
                    }
                    //each time zampanio loops you you are sanded just a bit smoother
                    //until you become unrecognizable even to yourself
                    cultist.times_looped++;
                    looping_player.monster_rating = cultist.times_looped;
                }
            }
        }

        for (let p of players_to_add) {
            this.players.push(p);
        }
        //save all at once, not once per cultit.
        if (!this.eatWastesAutomatically) {
            save("incremented looping players monstrousness");
        }
    }

    removeGeneralEventToAllLocations = (event) => {
        for (let row of this.map) {
            for (let item of row) {
                if (item) { //its not empty space
                    item.removeEvent(event);
                }
            }
        }
    }

    addGeneralEventToAllLocations = (event) => {
        for (let row of this.map) {
            for (let item of row) {
                if (item) { //its not empty space
                    item.events.unshift(event)
                }
            }
        }
    }

    getLocations = () => {
        const ret = [];
        for (let row of this.map) {
            for (let item of row) {
                if (item) { //its not empty space
                    ret.push(item);
                }
            }
        }
        return ret;
    }

    isItEpilogueTime = () => {
        if (this.fruitApocalypse) {
            for (let player of this.players) {
                player.kill("crushed to a pulp under tons upon tons of fruit."); //thems the breaks
            }
            return true;
        }

        if (this.kTooLittle) {
            for (let player of this.players) {
                player.kill("HOW DARE YOU LOOK AT ANYONE BUT ME!"); //thems the breaks
            }
            return true;
        }


        if (this.fireApocalypse) {
            for (let player of this.players) {
                player.kill("burned away to ash in the wind"); //poor ria
            }
            return true;
        }

        if (this.snowQueenApocalypse) {
            for (let player of this.players) {
                player.kill("frozen into a glistening statue."); //thems the breaks
            }
            return true;
        }
        //everyone fled
        if (this.players.length === 0) {
            return true;
        }

        //if there is even one reason its not epilogue, its not epilogue
        let ret = true;

        for (let player of this.players) {
            //yeah i could do this as an if with or clauses but for some reason i'm feeling spicy and no one can stop me
            if (player.dead) {
                //we could end
            } else if (player.wasted) {
                //we could end
            } else if (player.corrupted) {
                // we could end.
            } else if (player.musical) {
                //we could end
            } else if (player.censored) {
                //we could end
            } else { //if even one person isn't dead or wasted or corrupted, its not over yet
                return false;
            }
        }

        return ret;
    }
    //https://www.youtube.com/shorts/IyUCKNAn7SA
    //https://www.youtube.com/watch?v=CITxQHkifMw fun audio log hack
    kTick = (parent) => {
        const tick_container = createElementWithClassAndParent("div", parent, "story-beat");
        const header = createElementWithClassAndParent("h2", tick_container, "story-title");
        header.innerText = `Everyone Loves Khana!!!!!!!!!!!!!!!!!`;
        const start_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
        //yeah, burrowing heaven is supposed to breach with too LITTLE attention, but the ego gear is reversed for schadenfreud so here we are
        const possibilitiesRaw = `K twirls his huge wrench for a while, throwing it up and down and catching it with a flourish. Everyone is impressed at how strong and skilled you'd have to be to do that.
        K tries on various outfits while everyone claps.
        K has red veins spread in every direction, eyes upon eyes upon eyes all with which to Gaze upon him.
        K dyes xer hair a new color and preens while everyone gazes upon it.
        K raids the various clothins stores of the mall and tries on every outfit.
        K eats tasty food while everyone watches, jealously.
        K edits wikipedia, making sure to dilligently erase all the boring facts and replace them with lies about xerself.
        K explains to Yongki that snails are the premium shit, they have little houses, unlike slugs, which are losers.
        K bullies a random mannequin and prooves how strong she is.
        K tries on a few new pronouns for size. He is so boring, right? Xer sounds fun! Ooo or what about fae?
        K calls a local politician and bullies them into setting up a new law just for him.
        K tries texting his ex, Alt, who is clearly too shy and embarassed to respond. He gets it, not everone knows how to handle a 10 out of 10 like himself, their single night of passionate love making must have been too much for her little brain to handle.`;

        const possibilities = possibilitiesRaw.split("\n")
        start_phrase.innerHTML = this.rand.pickFrom(possibilities);

    }

    printAchievements = (parent) => {
        const header = createElementWithClassAndParent("h2", parent);
        header.innerHTML = "Achievements Unlocked!"

        const container = createElementWithClassAndParent("div", parent, 'pill-container');

        for (let unique_event of uniq(this.event_list)) {
            const achievement = known_achievements[unique_event];



            if (!globalDataObject.passwordsDugInto) {
                globalDataObject.passwordsDugInto = [];
            }
            let isOld = (achievement && achievement.password) ? (globalDataObject.passwordsDugInto.includes(achievement.password)) : true;

            generateAchievementPill(unique_event, true, !isOld, container)
        }
    }

    processAchievements = () => {
        if (this.abMode) {
            return;//no using dear sweet precious AB as a subsitute for your own Eyes. Zampanio wants you to SEE. She is meant to FIND things for you, not replace you
        }
        if (!globalDataObject.achievementsUnlocked) {
            globalDataObject.achievementsUnlocked = [];
        }
        let tmp = [...globalDataObject.achievementsUnlocked];
        for (let unique_event of uniq(this.event_list)) {
            tmp.push(unique_event)
        }

        globalDataObject.achievementsUnlocked = uniq(tmp);
    }

    /*
        locations tick, not people (the mall is alive)
        each tick, look for locations that are awake (blood inside them)
    
        order of operations:
        decide if move
        check for events
        render mall
    
        "The twisted shops and forlorn geometry get worse the longer it suffers, he knows. It needs people. Like a body needs blood. Needs to have objects moved out of it, like blood cells moving oxygen. Helps it think better. Remember what it's supposed to be better."
    */
    tick = (parent) => {
        this.processAchievements();
        if (this.kTooBig) {
            return this.kTick(parent)
        }
        if (this.finished) {
            return;
        }

        //haha whoops now i'm doing it on purpose
        /*if (this.initial_player_count < this.players.length) {
            //jr note: its WAY too easy for this mall to get flooded with clones rip
            this.event_list.push("WARNING: IS THERE CLONING?")
        }*/
        if (this.isItEpilogueTime()) {
            this.finished = true;
            this.handleEpilogue(parent);
            return;
        }
        this.current_tick++;
        if (this.current_tick === 1) {
            // console.log("JR NOTE: removing arrow")
            const clickHere = document.querySelector(".click-here");
            if (clickHere) {
                clickHere.classList.remove("click-here")
            }
        }
        //https://www.tumblr.com/jadedresearcher/819630787484909568/gender-gauntlet-simulator?source=share
        //https://www.tumblr.com/jadedresearcher/819631086136180736/so-fun-fact-i-was-obsessed-with-stephen-king-as?source=share


        if (this.current_tick === 200 && !this.abMode) {
            save("it's been 200 ticks and i want achievements");
            this.printAchievements(parent);
        }

        const locations = this.getLocations();
        for (let player of this.players) {
            if (player.marked_for_cloning) {
                this.players.push(player.clone(this.rand));
            }
        }

        if (locations.length === 0) {
            this.handleSpawningMallEntrance(parent);
            return;
        }

        this.scenarioTick(parent);
        this.movementAndInterctionTick(parent)
        this.eventTick(parent);
        //once done ticking each location with blood in it, render the current state of the mall
    }

    handleBunker = (parent, location) => {
        this.bunker_phase++; //it starts at zero, we do not void out OURSELVEs....theres something kind of fun that witherby ends teh world in a steadily increasing blizzad, and neville ends it in concentric rings of nothingness
        const voidLocation = (l) => {
            if (l.longer_name === BUNKER_NAME) {
                //players keep worming their way into neville's safe space :( :( :(
                for (let player of location.players) {
                    removeItemOnce(game.players, player);
                }

                for (let player of location.pending_players) {
                    removeItemOnce(game.players, player);
                }
                l.players = [];
                l.pending_players = [];
                return; //neville i swear to fuck if you erase yourself again we are going to have Words. you're supposed to be chill and happy in your little bunker, not seeking self destruction (that's RIAS thing)
            }
            this.map[l.row][l.col] = undefined; //like you never existed
            //its not like the parking lot. being voided out by nevilles bunker doesn't make you nowhere (and thus recover you to the entrance), you simply are irrelevant, you no longer matter, your fate is unseen unheard unwitnessed, you are just *gone*
            for (let player of l.players) {
                removeItemOnce(game.players, player);
            }

            const explanation = createElementWithClassAndParent("p", parent, "sub-story-beat");
            explanation.innerHTML = `${l.longer_name} doesn't matter at [${l.row} ${l.col}]. Neville is safe in his bunker.`;


        }

        //this.bunker_phase
        for (let row = location.row - this.bunker_phase; row < location.row + this.bunker_phase; row++) {
            //neville, don't try to erase the void either please
            if (this.map[row]) {
                for (let col = location.col - this.bunker_phase; col < location.col + this.bunker_phase; col++) {
                    const target = this.map[row][col];
                    if (target) {
                        voidLocation(target);
                    }
                }
            }

        }




    }

    movementAndInterctionTick = (parent) => {
        if (this.finished) {
            return;
        }


        //console.log("JR NOTE: movement tick", this.current_tick)

        const tick_container = createElementWithClassAndParent("div", parent, "story-beat");
        const header = createElementWithClassAndParent("h2", tick_container, "story-title");
        header.innerText = `Movement ${this.current_tick}`;
        let players_moving = 0;





        //for each location
        //do interaction scene of everyone inside (if more than one)
        //and have players decide whether to move or not individually
        for (let row_index = 0; row_index < this.map.length; row_index++) {
            for (let col_index = 0; col_index < this.map[row_index].length; col_index++) {

                const location = this.map[row_index][col_index];
                if (!location) {
                    continue; //don't stop the for loop, move on, this isn't for us
                }

                if (location.longer_name === BUNKER_NAME) {
                    this.handleBunker(tick_container, location); //will slowly erase everything
                    continue; //don't jump out of the for loop, 
                }
                const north = getNorth(this.map, location.row, location.col)
                const south = getSouth(this.map, location.row, location.col)
                const east = getEast(this.map, location.row, location.col)
                const west = getWest(this.map, location.row, location.col)
                //only locations with players 
                const livingPlayers = location.livingPlayers();
                if (location.river) {
                    location.spreadRiver(this.rand, north, south, east, west);
                }


                if (livingPlayers.length > 0) {
                    /*
                    ah yes
                    those classic interactions between players
                    "disolve into goo, are you dead, interact"
                    past me sure did make a decision having river's check be there
                    she IS valentines colored
                    and there is a lot of her to love
                    */
                    const interaction_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
                    const player_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
                    for (let player of livingPlayers) {
                        if (location.river) {
                            //you will happy to know that river infecting the mall CHEWS through ram because, i presume, i made her little goo effect jiggly
                            interaction_phrase.innerHTML = `<img src='http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/weird_video/WeirdGifs/river.gif'>It's nothing personal as more and more pink goo floods into the ${location.longer_name}. It sizzles as it dissolves the ${player.corrupted ? player.mannequin_type : "flesh"} of ${player.nameHTML()}. There's no room for anything but her, here.`;
                            player.kill(`dissolved into ${player.corrupted ? player.mannequin_type : "bones"} and goo`)
                        } else {
                            if (player.dead) {
                                //please no more lively corpses;
                            } else {
                                players_moving++;
                                player.interactWithPlayer(this, this.rand, location.players, interaction_phrase);
                                player.decideWhereToGo(player_phrase, this.rand, location, north, south, east, west);
                            }
                        }

                    }

                }
            }
        }

        for (let player of this.players) {
            if (!player.current_location) {
                this.event_list.push("ERROR LOCATION")
                //just toss them in the first place we can find (proably the entrance)
                if (this.map[0][0]) {
                    this.map[0][0].movePlayerInto(player)
                } else {
                    this.event_list.push("VOIDED ENTRANCE")
                    const start_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");

                    start_phrase.innerHTML = `The mall is not the mall is not the mall is not the mall is not the mall is not the mall is not the mall is not the mall.`;
                    return;
                }
                //this happened as a bug during dev so of course i made an edge case for it, it was spooky how eventually alaya would always be alone (becaues she was less likely to go south)
                //and then of course the infinite parking garage does this to you on purpose if you die
                const start_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
                if (player.dead) {
                    start_phrase.innerHTML = `${player.nameHTML()} is nowhere and then they are somewhere... ${this.map[0][0].longer_name}. `;

                } else {
                    start_phrase.innerHTML = `${player.nameHTML()} is nowhere and they see nothing and hear nothing not even their own screams. Suddenly they are somewhere...the ${this.map[0][0].longer_name}? They are too rattled to care how this happened. `;

                }

            }
        }



        //clean up, move pending players into their locations
        //can't do sooner or they might double tick
        //note CAN not loop on location because this MODIFIES location (expanding food court)
        for (let row_index = 0; row_index < this.map.length; row_index++) {
            for (let col_index = 0; col_index < this.map[row_index].length; col_index++) {
                if (this.isItEpilogueTime()) {
                    break;
                }
                const location = this.map[row_index][col_index];
                if (location) {
                    if (location.movePlayersFromPendingToInternal()) {
                        if (location.isFoodCourt) {
                            //food related places have custom theme events, eventaully everything will
                            this.handleExpandingFoodCourt(location, tick_container);
                        } else {
                            //call add no matter what because it handles rng internally
                            this.handleAddingCorridorToEastOfLocation(location);
                            this.handleAddingShopToSouthOfLocation(location);
                        }

                    }
                }
            }
        }
        //if you weren't going to move, make sure you get rid of your pending location anyways
        for (let player of this.players) {
            player.pending_location = undefined;
        }

        //this only made sense before i made clones cannon
        /*if (this.initial_player_count < players_moving) {
            //jr note: its WAY too easy for this mall to get flooded with clones rip
            this.event_list.push("WARNING: ARE PLAYERS SIMULTANEOUSLY IN MULTIPLE LOCATIONS?")
            const errorEle = createElementWithClassAndParent("div", tick_container, "error");
            errorEle.innerHTML = "WARNING: ARE PLAYERS SIMULTANEOUSLY IN MULTIPLE LOCATIONS? " + players_moving;
        }*/
        this.renderMall(tick_container);

    }

    livingPlayers = () => {
        let ret = [];
        for (let player of this.players) {
            if (!player.dead) {
                ret.push(player)
            }
        }
        return ret;
    }

    //scenarios replace all events and have a custom intro text
    //kinda mini big bad engine from sburbsim
    scenarioTick = (parent) => {
        if (this.finished) {
            return;
        }

        //i recently learned you don't need to do let for for loops because its scoped, one per loop
        for (const s of this.scenarios) {
            if (s.triggered()) {
                //once its triggered thats done, this scenario has dibs (else it will keep triggering)
                this.scenarios = [];
                const tick_container = createElementWithClassAndParent("div", parent, "story-beat");
                const header = createElementWithClassAndParent("h2", tick_container, "story-title");
                header.innerText = `New Scenario:  ${s.name}`;
                const start_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
                start_phrase.innerHTML = s.introText;
                startNewScenario(s);

            }
        }
    }

    eventTick = (parent) => {
        if (this.finished) {
            return;
        }
        //console.log("JR NOTE: event tick", this.current_tick)
        const tick_container = createElementWithClassAndParent("div", parent, "story-beat");
        const header = createElementWithClassAndParent("h2", tick_container, "story-title");
        header.innerText = `Event ${this.current_tick}`;
        //for each location
        //check if any events happen. if not, do a little flavor text
        //if yes, stop checking events
        for (let row_index = 0; row_index < this.map.length; row_index++) {
            for (let col_index = 0; col_index < this.map[row_index].length; col_index++) {
                if (this.isItEpilogueTime()) {
                    break;
                }
                const location = this.map[row_index][col_index];            //only locations with players 
                if (!location) {
                    continue; //don't stop the for loop, move on, this isn't for us
                }
                const livingPlayers = location.livingPlayers()
                if (livingPlayers.length > 0) {
                    const start_phrase = createElementWithClassAndParent("div", tick_container, "sub-story-beat");
                    start_phrase.innerHTML = `${arrayToHumanSentence(livingPlayers.map((i) => i.nameHTML()))} ${livingPlayers.length > 1 ? "are" : "is"} poking around in the ${location.longer_name} at [${location.row},${location.col}].`;

                    const event_phrase = createElementWithClassAndParent("div", tick_container, "event-beat");

                    //console.log("JR NOTE: checking if location is awake: ", location.name)
                    let event_happened = location.checkEventsAndApplyNoMoreThanOne(this, event_phrase);

                    //console.warn("JR NOTE: todo, scan location for valid events")

                    if (!event_happened) {
                        event_phrase.remove();
                        const ele = createElementWithClassAndParent("div", tick_container, "sub-story-beat");

                        location.renderGenericBoringNonEvent(this, this.rand, ele);
                    }
                }
            }
        }


        tick_container.scrollIntoView();
        this.renderMall(tick_container);

    }

    longestRowLength = () => {
        let ret = 0;
        for (let row of this.map) {
            if (row.length > ret) {
                ret = row.length;
            }
        }
        return ret;
    }

    renderMall = (parent) => {
        //console.log("JR NOTE: rendering mall", this.map)
        const detailSection = createElementWithClassAndParent("div", parent, 'map-details');
        detailSection.innerText = "Click On Box For Details"


        const zoomBar = createElementWithClassAndParent("div", parent, "horizontal-bar");



        const mall_container = createElementWithClassAndParent("div", parent, "mall-render");
        let zoom_level = Math.min(1, 9 / this.longestRowLength());

        addMapControls(zoom_level, zoomBar, mall_container)


        for (let row of this.map) {
            const rowEle = createElementWithClassAndParent("div", mall_container, "maze-row");
            //console.log("JR NOTE: rendering map, row is ", row)

            for (let cell of row) {
                //console.log("JR NOTE: rendering map cell is ", cell)

                if (cell) {
                    const ele = createElementWithClassAndParent("div", rowEle, "maze-cell");
                    if (cell.river) {
                        ele.classList.add("river");
                    }
                    const cached_name = cell.longer_name;
                    const cached_inhabitants = cell.players.map((p) => `${p.nameHTML()}${p.fleeing ? "(Fleeing)" : ""}`).join(",");
                    const cached_corpses = cell.deadPlayers().map((p) => `${p.nameHTML()}(${p.state_of_corpse})`).join(",");

                    const cached_corruption = cell.corruption;
                    const cached_events = cell.events.map((e) => e.name).join(",");
                    ele.onclick = () => {
                        document.querySelectorAll(".selected").forEach((i) => i.classList.remove("selected"));
                        ele.classList.add("selected");
                        detailSection.innerHTML = `[${cell.row},${cell.col}]
                        <br>
                        <b>Name:</b> ${cached_name}
                        <br>
                        <b>Inhabitants:</b> ${cached_inhabitants}
                        <br>
                        <b>Corpses: </b> ${cached_corpses}
                        <br>
                        <b>Corruption Level:</b> ${cached_corruption}
                        <br>
                        <b>Possible Events:</b> ${cached_events}`;
                    }
                    ele.title = `${cell.longer_name}(${cell.corruption})`;
                    if (cell.name != CORRIDOR_NAME) {
                        ele.style.backgroundColor = cell.color;
                    } else {
                        ele.classList.add("corridor")
                    }
                    ele.innerHTML = cell.name + `<br>[${cell.row},${cell.col}]`;

                    if (cell.players.length === 0) {
                        ele.classList.add("fog-of-war")
                    } else {
                        const icon_holder = createElementWithClassAndParent("div", ele, "player-icon-holder");
                        //little black dots showing where players are
                        for (let player of cell.players) {
                            const icon = createElementWithClassAndParent("div", icon_holder, "player-icon");
                            icon.title = player.getName();
                            icon.alt = player.getName();
                            if (player.wasted) {
                                const sprite = renderSpriteForEntity(icon, player);
                                sprite.style.transform = "scale(0.2) translate(-200%,-200%)";
                            } else if (player.dead) {
                                const sprite = renderSpriteForEntity(icon, player);
                                sprite.style.transform = "scale(0.2) translate(-200%,-200%)";
                            } else if (player.corrupted) {
                                const sprite = renderSpriteForEntity(icon, player);
                                sprite.style.transform = "scale(0.2) translate(-200%,-200%)";
                            } else {
                                const sprite = renderSpriteForEntity(icon, player);
                                sprite.style.transform = "scale(0.2) translate(-200%,-200%)";
                            }
                        }
                    }


                } else {
                    const ele = createElementWithClassAndParent("div", rowEle, "maze-cell");
                    ele.classList.add("empty-cell");
                    ele.innerText = ".";
                }
            }
        }

    }

    start = (parent) => {
        this.handleIntro(parent);
    }



    handleSpawningMallEntrance = (parent) => {
        const tick_container = createElementWithClassAndParent("div", parent, "story-beat");

        const intro_container = createElementWithClassAndParent("div", tick_container);
        const general_intro = createElementWithClassAndParent("p", intro_container, "sub-story-beat");

        const mall_entrance = new Location("Entrance", "Mall Entrance", [QUESTING, GUIDING, LONELY, this.rand.pickFrom(this.theme_keys)], 0, 0, []);
        mall_entrance.players = [...this.players];
        mall_entrance.events.push(escapeMall.clone());

        for (let player of this.players) {
            player.current_location = mall_entrance; //so they aren't screaming they're in teh void
        }
        general_intro.innerHTML = `${arrayToHumanSentence(this.players.map((i) => i.nameHTML()))} enter the mall, nervous and excited about their impending adventure. <br><br>They are almost disappointed at how ... normal it seems.<br><br>Sure, it's abandoned, but other than the dust and gloom it seems like any other mall they've been to. <br><br>Surely deeper in is where the danger lurks...`;
        this.map.push([mall_entrance]);
        this.handleAddingCorridorToEastOfLocation(mall_entrance);

        this.renderMall(tick_container);

    }

    //a food court surrounds itself on all sides with food locations
    //that try to rewrite to everything they touch
    //it doesn't care what themes the parent location has, picks a single random food
    handleExpandingFoodCourt = (location, ele) => {
        const food_court_strength = 0.3; // what are the odds it overwrites a previous location?
        const handleEast = (theme_key) => {
            if (this.rand.nextDouble() > 0.75) {
                this.handleAddingCorridorToEastOfLocation(location);
                return;
            }
            let right_row = location.row;
            let right_col = location.col + 1;
            const templates = theme_locations[theme_key];
            if (!templates || templates.length === 0) {
                return;
            }
            const newLocation = this.rand.pickFrom(templates).cloneIntoLocation(right_row, right_col);
            newLocation.isFoodCourt = true;
            const existing = getEast(this.map, location.row, location.col);
            if (existing) {

                if (this.rand.nextDouble() > food_court_strength) {
                    return;
                }
                //console.log("JR NOTE: trying to spread the food court east into an existing location", { newName: newLocation.name, name: existing.name, existing })

                //its WRONG to twist space like this, the mall remembers
                newLocation.corruption += 13 + existing.corruption * 2;
                //instead of players being lost to the void they 
                //suddenly are in the new location
                newLocation.transferPlayersFrom(existing);
                if (this.rand.nextDouble() > 0.95) {
                    /*
                    this replicates, on purpose, with a little story blurb
                    a bug that has plagued me for WEEKS
                    sometimes, just occasionally, players were cloning themselves but also not really, from the food court
                    it turned out it was because of how i was keeping references to original locations in a list of locations
                    rather than the location the food court transformed it into
                    whoops
                    */
                    const doubledPlayer = this.rand.pickFrom(this.players);
                    doubledPlayer.fear += 13;
                    const general_intro = createElementWithClassAndParent("p", ele, "sub-story-beat");
                    this.event_list.push("Food Court Clone")
                    if (doubledPlayer.dead) {
                        general_intro.innerHTML = `${doubledPlayer.nameHTML()} sags slightly in the gloom of the Westerville mall. Quietly, with no fanfair, the space around it warps, and it is now in both the ${newLocation.longer_name} and the ${doubledPlayer.current_location.longer_name}.  `;

                    } else {
                        if (doubledPlayer.corrupted) {
                            general_intro.innerHTML = `${doubledPlayer.nameHTML()} is suddenly in more than one place at a time. The Westerville Mall is sure this is fine. Who can even tell if something is the same mannequin they saw before? Duplicates are fine.`

                        } else {
                            general_intro.innerHTML = `${doubledPlayer.nameHTML()} feels a swirl of vertigo as their world view shifts. Suddenly, their vision, their hearing, their experience, splits into a new shard. They can't tell whats real anymore. How did they get to ${newLocation.longer_name}? Actually no, they aren't there, they're still at the ${doubledPlayer.current_location.longer_name}...right?`

                        }

                    }

                    newLocation.players.push(doubledPlayer);
                }




                this.map[right_row][right_col] = newLocation;
            } else if (!this.map[right_row][right_col]) {
                //if right does not exist, check if its col index is the same or greater than the rows length
                //if so, need to add a new "undefined" cel to the end of every row in the maze
                //then, pick my index and make a new random room
                if (right_col < this.map[right_row].length) {
                    this.map[right_row][right_col] = newLocation;
                } else {
                    if (right_col == this.map[right_row].length) {
                        for (let row of this.map) {
                            row.push(undefined);
                        }
                        this.map[right_row][right_col] = newLocation;
                    }
                }
            }
        }

        //if the food court rewrites the ENTRANCE
        //fleeing is no longer possible
        const handleWest = (theme_key) => {
            let right_row = location.row;
            let right_col = location.col - 1;
            if (right_col < 0) {
                return;
            }

            const templates = theme_locations[theme_key];
            if (!templates || templates.length === 0) {
                return;
            }
            const newLocation = this.rand.pickFrom(templates).cloneIntoLocation(right_row, right_col);
            newLocation.isFoodCourt = true;
            const existing = getWest(this.map, location.row, location.col)
            if (existing) {

                if (this.rand.nextDouble() > food_court_strength) {
                    return;
                }
                //console.log("JR NOTE: trying to spread the food court west into an existing location", { newName: newLocation.name, name: existing.name, existing })

                //its WRONG to twist space like this, the mall remembers
                newLocation.corruption += 13 + existing.corruption * 2;
                //instead of players being lost to the void they 
                //suddenly are in the new location
                newLocation.transferPlayersFrom(existing);

                this.map[right_row][right_col] = newLocation;
            } else {
                this.map[right_row][right_col] = newLocation;
            }
        }

        const handleSouth = (theme_key) => {
            if (this.rand.nextDouble() > 0.75) {
                this.handleAddingShopToSouthOfLocation(location);
                return;
            }
            let right_row = location.row + 1;
            let right_col = location.col;
            const templates = theme_locations[theme_key];
            if (!templates || templates.length === 0) {
                return;
            }
            const newLocation = this.rand.pickFrom(templates).cloneIntoLocation(right_row, right_col);
            newLocation.isFoodCourt = true;
            const existing = getSouth(this.map, location.row, location.col)
            if (existing) {

                if (this.rand.nextDouble() > food_court_strength) {
                    return;
                }
                //console.log("JR NOTE: trying to spread the food court south into an existing location", { newName: newLocation.name, name: existing.name, existing })

                //its WRONG to twist space like this, the mall remembers
                newLocation.corruption += 13 + existing.corruption * 2;
                //instead of players being lost to the void they 
                //suddenly are in the new location
                newLocation.transferPlayersFrom(existing);


                this.map[right_row][right_col] = newLocation;
            } else if (this.map[right_row] && right_row < this.map.length) {
                this.map[right_row][right_col] = newLocation;
            } else {
                const new_row = [];
                for (let cel of this.map[0]) {
                    new_row.push(undefined);
                }
                this.map.push(new_row);
                this.map[right_row][right_col] = newLocation;
            }
        }

        //if the food court rewrites the ENTRANCE
        //fleeing is no longer possible
        const handleNorth = (theme_key) => {
            let right_row = location.row - 1;
            let right_col = location.col;
            if (right_row < 0) {
                return;
            }

            const templates = theme_locations[theme_key];
            if (!templates || templates.length === 0) {
                return;
            }
            const newLocation = this.rand.pickFrom(templates).cloneIntoLocation(right_row, right_col);
            newLocation.isFoodCourt = true;
            const existing = getNorth(this.map, location.row, location.col)
            if (existing) {

                if (this.rand.nextDouble() > food_court_strength) {
                    return;
                }
                //console.log("JR NOTE: trying to spread the food court west into an existing location", { newName: newLocation.name, name: existing.name, existing })

                //its WRONG to twist space like this, the mall remembers
                newLocation.corruption += 13 + existing.corruption * 2;
                //instead of players being lost to the void they 
                //suddenly are in the new location
                newLocation.transferPlayersFrom(existing);


                this.map[right_row][right_col] = newLocation;
            } else {
                this.map[right_row][right_col] = newLocation;
            }
        }

        handleNorth(this.rand.pickFrom(food_keys))
        handleSouth(this.rand.pickFrom(food_keys))
        handleEast(this.rand.pickFrom(food_keys))
        handleWest(this.rand.pickFrom(food_keys))


    }

    handleAddingShopToSouthOfLocation = (location, force = false) => {
        let right_row = location.row + 1;
        let right_col = location.col;
        if (this.map[right_row] && this.map[right_row][right_col]) {
            //there was a bug early on where it was spawning shops on top of each other and players were falling off the face of the map and it was scaring the shit out of me and i stayed up way too late trying to find them again
            return;
        }

        //don't have shops touching each other
        const east = getEast(this.map, right_row, right_col);
        const west = getWest(this.map, right_row, right_col);
        if ((east && east.name != CORRIDOR_NAME) || west && west.name != CORRIDOR_NAME) {
            //console.log("JR NOTE: handleAddingShopToSouthOfLocation would have a shop touching another shop", east, west)
            return;
        }

        const odds_empty = force ? 0 : 0.3;
        //console.log("JR NOTE: processing handleAddingShopToSouthOfLocation, force is", { force, odds_empty, right_col, right_row })
        //if the row doesn't even exist OR it does but theres nothing in the column
        //if down does not exist, check if its row index is the same or greater than how many rows there are
        //if so, add a new row of all undefineds to the maze
        //then, pick my index and make a new random room
        //console.warn("JR NOTE: todo pick from set of random shops with specific internalevents", location);
        const themes = [this.rand.pickFrom(location.theme_keys), this.rand.pickFrom(location.theme_keys), this.rand.pickFrom(this.theme_keys)];

        const random_shop = randomShop(this.rand, themes, right_row, right_col);

        if (this.map[right_row] && right_row < this.map.length && this.rand.nextDouble() > odds_empty) {
            // console.log("JR NOTE: handleAddingShopToSouthOfLocation adding a shop to an existing row")
            this.map[right_row][right_col] = random_shop;
        } else {
            if (this.rand.nextDouble() < odds_empty) {
                //console.log("JR NOTE: handleAddingShopToSouthOfLocation making a new row")
                const new_row = [];
                for (let cel of this.map[0]) {
                    new_row.push(undefined);
                }
                this.map.push(new_row);
                this.map[right_row][right_col] = random_shop;

            }
        }


    }


    //from truth sim, is called "processRight" there
    //if there is nothing to the east, make a coridor
    //always allow east movement (other directions will have rng if something is there)
    //never empty (its a mall and it goes forever)
    //stores might be up or down but right ALWAYS exists
    handleAddingCorridorToEastOfLocation = (location) => {
        let right_row = location.row;
        let right_col = location.col + 1;
        const corridor = new Location(CORRIDOR_NAME, "Mall Corridor", [this.rand.pickFrom(location.theme_keys), this.rand.pickFrom(location.theme_keys), this.rand.pickFrom(this.theme_keys)], right_row, right_col, []);

        if (!this.map[right_row][right_col]) {
            //if right does not exist, check if its col index is the same or greater than the rows length
            //if so, need to add a new "undefined" cel to the end of every row in the maze
            //then, pick my index and make a new random room
            if (right_col < this.map[right_row].length) {
                this.map[right_row][right_col] = corridor;
            } else {
                if (right_col == this.map[right_row].length) {
                    for (let row of this.map) {
                        row.push(undefined);
                    }
                    this.map[right_row][right_col] = corridor;
                }
            }
        }

    }

    everythingIsGoo = (parent) => {
        let ret = true;
        for (let row of this.map) {
            for (let item of row) {
                if (item) { //its not empty space
                    if (!item.river) {
                        return false;
                    }
                }
            }
        }
        return ret;
    }

    isInfiniteFoodCourt = (parent) => {
        let ret = true;
        for (let row of this.map) {
            for (let item of row) {
                if (item) { //its not empty space
                    if (!item.isFoodCourt) {
                        return false;
                    }
                }
            }
        }
        return ret;
    }

    handleEpilogue = (parent) => {

        this.summary.finalize(this);
        const intro_container = createElementWithClassAndParent("div", parent, "story-beat");
        const general_intro = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
        intro_container.scrollIntoView();

        if (!this.abMode) {
            save("its the epilogue");
            this.printAchievements(intro_container);
        }

        const mannequins = [];
        const corpses = [];
        const living = [];
        const wasted_corpses = [];
        const wastes = [];
        const censor_beasts = [];
        const orchestra = [];

        const poseAsTeam = createElementWithClassAndParent("div", intro_container, "pose-as-a-team");

        //no reason to check for the living, there should not be any tbh
        for (let player of this.players) {

            if (player.musical) {
                orchestra.push(player);
            }

            if (player.censored) {
                censor_beasts.push(player);
            }

            if (player.corrupted) {
                mannequins.push(player)
            }

            if (player.dead) {
                corpses.push(player);
            } else {
                living.push(player);
            }

            if (player.wasted) {
                wastes.push(player);
            }

            if (player.wasted && player.dead) {
                wasted_corpses.push(player);
            }
        }

        general_intro.innerHTML = `Mall Expedition: ${this.rand.initial_seed} has ended! Of ${this.initial_player_count} initial members, ${wastes.length} found Harvest Fruit and Joined The Loop!`;

        if (corpses.length > 0) {
            for (let corpse of corpses) {
                const detail2 = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
                detail2.innerHTML = `${corpse.nameHTML()} is ${corpse.state_of_corpse}`;
            }
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");

            if (corpses.length === this.players.length) {
                this.summary.setEnding("Death Ending", this.current_tick);
                detail.innerHTML = `There is no one left to bury the dead.`;

            } else if (mannequins.length === living.length) {
                detail.innerHTML = `Slowly, over time, while you're not watching, the mannequins of the Westerville Mall cover the dead with fine clothing, debris and shopping bags. Their impassive faces make it impossible to tell if they are grieving, but a burial has occured. The Westerville Mall is once again ready for shoppers.`;
                this.summary.setEnding("Mannequin Burial Ending", this.current_tick);

            } else {
                detail.innerHTML = `${arrayToHumanSentence(corpses.map((i) => i.getName()))} ${corpses.length > 1 ? "are" : "is"} placed in a very nice fine clothing display and covered in 1000 thread count linens as a proxy for being buried.`;
            }
        }

        if (mannequins.length > 0) {
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            for (let horror of mannequins) {
                if (horror.dead) {
                    const detail2 = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
                    detail2.innerHTML = `${horror.nameHTML()} still has a flicker of awareness in their ${horror.mannequin_type} body, mangled though it is.`;

                } else {
                    const detail2 = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
                    detail2.innerHTML = `${horror.nameHTML()} has gotten used to their new body of ${horror.mannequin_type}. They settle into their new, permanent, home.`;

                }
            }
        }

        if (wastes.length > 0 && mannequins.length > 0) {
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `${arrayToHumanSentence(mannequins.map((i) => i.getName()))} will wander the Westerville Mall for the rest of this loop.`;
        }

        if (this.initial_player_count > this.players.length) {
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `The Westerville Mall has already forgotten any who could not handle the devotion necessary to obtain Harvest Fruit and instead fled. Not a Shopper, not a Mannequin, but an irrelevant third thing.`;

        }

        if (wasted_corpses.length > 0) {
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Death is not the end for those in the Loop. When the next Universe is ready, there will be a copy of them eagerly awaiting adventures, with no knowledge of the pitiable corpse that lingers elsewhere.`;

        }

        if (this.players.length === wastes.length) {
            this.summary.setEnding("Loop Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Everyone has joined the Loop together! Their sanded smooth copies spiralling across eternity will not be alone!`;

        }

        if (this.players.length === mannequins.length) {
            this.summary.setEnding("Shambling Horror Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Everyone will remain in the mall together until The End, frozen into parodies of the human form. There is a sort of peace in their blank faces. They will be together and they will End.`;
        }

        if (this.players.length === orchestra.length) {

            //the greater westerville polycule might take over the world lol
            this.summary.setEnding("Orchestra Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Everyone loves their conductor and has no need to eat Harvest Fruit which would make their Conductor so very very sad :(. They play music and games and have fun all day long.`;
        }

        if (this.players.length === censor_beasts.length) {
            this.summary.setEnding("Censored Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `[CENSORED]`;
        }


        /*
the mall loves it when people come in, secure goods or services, and then leave safely
everything is working as intended
the mall is
in its own way
very much like camille
who was always the first inhabitant
the mall is SO SURE its a normal mall
its a little confused sometimes, sure
but
its so normal
        */

        if (this.players.length === 0) {
            this.summary.setEnding("Prudent Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Everything and nothing swirls in the sleeping mind of the Westerville Mall, endless possibilities left with no Truth to root to. With no Shoppers there is no Truth. They all died. They all ate Harvest Fruit. They all encountered any number of the monsterous residents of the Mall. The Mall has no way to know the Truth.<br><Br>But you and I? We know.  Everyone was way too prudent to stay in this fucked up horror maze. They left. And you can too. You can stop digging into Zampanio at any time, and your future self will thank  you for it.<br><br>[GOOD END] `;

        }

        if (this.fireApocalypse) {
            this.summary.setEnding("Flame Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Everything is burnt to ash. The haze of heat sings softly to itself. 'Let it fertilize the better universe that will surely take its place... It has to. It can't all be for nothing. It can't. It would be too cruel. Too cruel. Please. Bring her back. Bring her back. You promised. You have to. ...Camille... I did it all for you. Come back... '`;

        }

        if (this.fruitApocalypse) {
            this.summary.setEnding("Fruit Ending", this.current_tick);
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `The Wasted Trickster Lonesome Witch of Threaded Motivation has turned all oxygen into fruit. The entire party is crushed to death, slowly, under all that weight. They...really should not have let her eat the Harvest Fruit!`;

        }

        if (this.kTooLittle) {
            this.summary.setEnding("Give Me Your Gaze", this.current_tick);
            const images = ['http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png',
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/SchadenfreudeBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/BurrowingHeavenBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/BurrowingHeavenBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/BurrowingHeavenBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/BurrowingHeavenBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/BurrowingHeavenBreach.png'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/intermissionk.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/vriskakin.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/boredk.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/k_bywhichimean_alt.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/k_alsoomg.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/k_alsoomg.jpg'
                , 'http://farragofiction.com/TwoGayJokes/Stories/IllusionistArt-StridingFeather/k_alsoomg.jpg'
            ]
            const body = document.querySelector("body");

            const k_is_so_normal = async () => {
                //yes this means if you're not letting peewee eat wastes if you're in ab mode you'll get absolutely fucking SPAMMED with k's...that's your fate. peewee eats wastes and also excess k's, this is canon now
                if (this.eatWastesAutomatically) {
                    return;
                }
                const detail = createElementWithClassAndParent("p", body, "kBreach");

                detail.innerHTML = `<img style='width: ${game.rand.getRandomNumberBetween(10, 50)}%; left: ${game.rand.getRandomNumberBetween(150, -150)}%; top: ${game.rand.getRandomNumberBetween(-100, 100)}%;' src='${this.rand.pickFrom(images)}'>LOOK AT ME LOOK AT ME LOOK AT MELOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME LOOK AT ME`;
                await sleep(4000);
                detail.remove();
                await sleep(500);
                k_is_so_normal();
            }
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();
            k_is_so_normal();

        }

        if (this.snowQueenApocalypse) {
            //technically neville could still stop this. but. not relevant for the mall, everyone in the expedition is DEFINITELY dead before neville can
            this.summary.setEnding("Snow Grave", this.current_tick); //do you see what i did there?
            const detail = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            detail.innerHTML = `Somewhere, alone besides a glittering frozen statue, a well-dressed man is hyperventilating.
            <br><Br>
            Despite the frost around him, his breath is unseen. 
            <br><Br>As he takes in painful, deep gasps, wave after wave of guilt pulses away from his body, lowering the temperature of areas further and further away from him.
            
            <br><Br>Guilt settles into the heart of everyone affected by his chill. Every Sin they have ever commited, big or small, weighs into their heart as they realize that maybe... maybe they just...don't deserve to move. Don't deserve warmth. Love. Companionship. 
            
            <br><Br>Little by little the ice overtakes their heart, their body. <br><Br> The whole world, slowly but surely, freezes over.
            <br><br>
            <img src ='http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/weird_video/WeirdGifs/bathroom_blizzard.gif'>
            `;

        }

        if (this.isInfiniteFoodCourt()) {
            this.summary.setEnding("Infinite Food Court Ending", this.current_tick)
        }

        if (this.everythingIsGoo()) {
            this.summary.setEnding("Goo Mall Ending", this.current_tick)
        }

        if (this.getLocations().length === 0) {
            this.summary.setEnding("Bunker Ending", this.current_tick)

        }

        if (!this.summary.hasEnding()) {
            this.summary.setEnding("Balanced Ending", this.current_tick);
        }

        const final_mall = createElementWithClassAndParent("h2", intro_container, "sub-story-beat");
        final_mall.innerText = "Map Progression"
        const map_animation_button = createElementWithClassAndParent("button", intro_container);
        map_animation_button.innerText = `View Map Animation (Expedition: ${this.rand.initial_seed})?`
        const mall_container = createElementWithClassAndParent("div", intro_container, "mall-render");
        mall_container.style.height = "500px";
        map_animation_button.onclick = () => {
            mallRenderAnimation(mall_container)
        }




        const next_section_intro = createElementWithClassAndParent("h2", intro_container, "sub-story-beat");
        next_section_intro.innerText = "Final Stats:"

        const stat_groups = createElementWithClassAndParent("div", intro_container, "epilogue-stats");


        for (let player of this.players) {
            renderSpriteForEntity(poseAsTeam, player)
            const stat_intro = createElementWithClassAndParent("div", stat_groups, "player-epilogue-wrapper");

            const makePair = (left, right) => {
                const pair = createElementWithClassAndParent("div", stat_intro, "player-stat-pair");
                const leftEle = createElementWithClassAndParent("div", pair, "player-stat-left");
                leftEle.innerHTML = left;
                const rightEle = createElementWithClassAndParent("div", pair, "player-stat-right");
                if (player.censored) {
                    rightEle.classList.add("spoiler")
                }
                rightEle.innerHTML = right;
            }

            makePair("Name:", player.nameHTML())
            makePair("Title:", player.titleHTML())
            makePair("Dead:", player.dead)
            makePair("Corrupted:", player.corrupted ? player.corrupted + (player.mannequin_type) : player.corrupted)
            makePair("Corruption:", player.corruption)
            makePair("Fear:", player.fear)
            makePair("Wasted:", player.wasted)
            makePair("Musical:", player.musical)

            makePair("Censored:", player.censored)
            makePair("Prepared To Kill:", player.preparedToKill)

            makePair("Monstrous:", player.monster_rating)
            makePair("Stolen Name:", player.stolen_name)

            makePair("Themes:", player.theme_keys.join(","))

            for (let [key, value] of Object.entries(player.stats)) {
                makePair(key, value)
            }
            makePair("Inventory: ", player.inventory.map((i) => i.name).join(","));

        }

        this.summary.renderSelf(intro_container);





    }



    /*
    wanda heard ai art is unethical and thats why the mall twists everyone into fucked up mannequins
    that way instead of ai her weird infinite procedural stuff can just be photos
    */
    handleIntro = (parent) => {
        this.handleTickBar(parent);


        const intro_container = createElementWithClassAndParent("div", parent, "story-beat");
        if (game.custom) {
            const ele = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            ele.innerText = "Something horrible has happened here. The very flesh of reality cries out that an atrocity has occurred...but none can point where or how. The Universe was not meant to be this way."
            const a = createElementWithClassAndParent("a", ele,);
            a.href = `${window.location.pathname}?seed=${this.rand.initial_seed}`;
            a.innerText = " Restore The Universe?";
        }
        const instructions = createElementWithClassAndParent("p", intro_container, "instructions");
        instructions.innerHTML = `JR here! If you know what SBURBSim is, you might understand the point of this 'game'! If not... Try ticking for a hundred times or so and get to an ending. you can then look back up and try to figure out how everything spiralled out of control so fast, lol.  OOOOOORRR you can be boring and just tick one at a time and do things the LINEAR way. If you hate spoilers or something. lulz. <br><Br>Either way I really wanted to capture the unsettling vibes of the Westerville Mall in some of the accounts of Zampanio. <video style="margin-left: auto; margin-right: auto; display:block; margin-top: 31px;height:273px;" controls loop src ='http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/weird_video/mallsimbackrooms4.mp4'></video>`;

        const general_intro = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
        general_intro.innerHTML = `<h2>Mall Expedition: ${this.rand.initial_seed}</h2>${game.corporateMandatedLove ? "<h2>Love is in the air!</h2>" : ""}<br><br>${this.players.length} members of the Cult of the Harvest gather outside the Westerville Mall. Though it was many years ago each had given themself over to the faith, it is only today they partake in the most sacred ritual of the cult: Delving into the Blasphemous Mall and Reclaiming the Fruit of Wisdom hoarded by the monsters within.<br><br>Should they succeed, they will be granted eldritch knowledge of loops and spirals and endless ends. <br><br>Should they fail...one way or another, they will never leave this mall again.<br><br>They are prepared for their fate, ready to join the Inner Circle of the Cult at last.`;
        const mindPlayer = getPartyHighestMind(this.players);
        const eyesPlayer = getPartyHighestEyes(this.players);
        const tonguePlayer = getPartyHighestTongue(this.players);
        const armPlayer = getPartyHighestArms(this.players);
        const legPlayer = getPartyHighestLegs(this.players);
        const poseAsTeam = createElementWithClassAndParent("div", intro_container, "pose-as-a-team");
        for (let player of this.players) {
            const ele = createElementWithClassAndParent("p", intro_container, "sub-story-beat");
            let text = "";

            if (player.corrupted) {
                text = `For some reason a figure made entirely of ${player.mannequin_type} is here. ${player.nameHTML()}...somehow you think that as you gaze upon them.`;
            } else if (player.wasted && !player.isStartingToFeelMonstrous()) {
                text = `... ${player.nameHTML()} is here as well. They rave of loops and spirals and no longer have a name. Their lips are stained black with the Harvest Fruit they already partook of. They will not explain why they have joined this expedition but something about them is strangely familiar...`;
            } else if (player.wasted && player.isStartingToFeelMonstrous()) {
                text = `... ${player.nameHTML()} lurks in a corner. There is something inhuman about them that only comes out occasionally.`;
            } else if (player.leader) {
                text = `Leading the Faithful is ${player.nameHTML()}, or as they would soon come to be known, ${player.titleHTML()}.`
            } else {
                text = `There was also ${player.nameHTML()}, or as they would soon come to be known, ${player.titleHTML()}.`
            }

            if (!player.isStartingToFeelMonstrous()) {
                //interests
                const backstory = pickARandomThemeFromListAndGrabKey(this.rand, player.theme_keys, GENERALBACKSTORY, false);
                const compliemnt = pickARandomThemeFromListAndGrabKey(this.rand, player.theme_keys, COMPLIMENT, false);
                const insult = pickARandomThemeFromListAndGrabKey(this.rand, player.theme_keys, INSULT, false);
                text += ` ${titleCase(insult)} but ${compliemnt}, they ${backstory}.`

                const bestStatMap = {};
                //nothing too targeted, just a little line about where their current strength lies
                bestStatMap[MIND_METAL_STAT] = ["They love thinking through a good puzzle.", "They love reading books and learning all sorts of new things.", "They're often the first to figure out a riddle."]
                bestStatMap[EYES_METAL_STAT] = ["Their eyes never miss anything.", "They love taking in color and motion and the sounds of the world around them.", "They are always the first to compliment someones new hairstyle or outfit."]
                bestStatMap[TONGUE_METAL_STAT] = ["They love rambling and talking for hours on end.", "They are a really good listener, and always have something insightful to say in return.", "Somehow, they manage to convince people to go along with all their ideas."]
                bestStatMap[ARMS_METAL_STAT] = ["There just something that appeals to them about the thrill of violence.", "They think getting to build things with your hands is one of life's simple pleasures.", "They love figuring out how to repair things themselves instead of having someone else do it."]
                bestStatMap[LEGS_METAL_STAT] = ["They are quick on their feet.", "Somehow, they never stop moving.", "They love exploring new places."]

                text += ` ${this.rand.pickFrom(bestStatMap[player.highestStat().key])}`;


                const worstStatMap = {};
                //nothing too targeted, just a little line about where their current strength lies
                worstStatMap[MIND_METAL_STAT] = ["Also, puzzles just don't interest them.", "They also find books and movies to be incredibly boring.", "They also don't get why people keep trying to complicate things, the world should be very simple."]
                worstStatMap[EYES_METAL_STAT] = ["Loud sounds also don't bother them very much.", "They also often seem to be in their own little world.", "They also love just vibing with their own thoughts."]
                worstStatMap[TONGUE_METAL_STAT] = ["They also often stumble over their own words.", "They also have trouble speaking up in groups.", "They also feel a little awkward when its their turn to speak."]
                worstStatMap[ARMS_METAL_STAT] = ["They also prefer to just go with the flow.", "They also are a very peaceful person.", "Its also just easier for them to buy something premade versus learning how to make it themselves."]
                worstStatMap[LEGS_METAL_STAT] = ["They also tend to walk at a relaxed pace.", "They also seem no rush to get anywhere.", "They're also often late to appointments."]

                text += ` ${this.rand.pickFrom(worstStatMap[player.lowestStat().key])}`;


                const roles = [];
                if (mindPlayer === player) {
                    roles.push("smart")
                }

                if (eyesPlayer === player) {
                    roles.push("observant")
                }

                if (tonguePlayer === player) {
                    roles.push("charismatic")
                }

                if (armPlayer === player) {
                    roles.push("handy")
                }

                if (legPlayer === player) {
                    roles.push("fast")
                }

                if (roles.length === 0) {
                    roles.push("normal")
                }

                text += ` They are the ${arrayToHumanSentence(roles)} one.`;

            } else {
                const monster_desc = pickARandomThemeFromListAndGrabKey(this.rand, player.theme_keys, MONSTER_DESC, false);

                text += ` Somehow, you get the feeling that in their private moments, ${monster_desc}.`;
            }

            if (player.wasted) {
                const family = getFamilyOfEntity(player);
                //for some reason, rarely, a waste spawns with "undefined" for family.  and it crashes when they try to remember their name
                //its so rare i can't replicate it consistently, vik interferes
                //so at least it won't crash anymore?
                //some wastes just know they SHOULD have a family but aren't allowed to think about it too hard
                //its literally fine
                if (family && family.length > 0 && family[0]) {
                    text += ` They seem weirdly invested in the safety of ${family[0].nameHTML()}. `;

                }

                const romanticPartners = getRomanticPartnersOfEntity(player);
                if (romanticPartners && romanticPartners.length > 0 && romanticPartners[0]) {
                    text += ` They seem weirdly invested in the safety of ${romanticPartners[0].nameHTML()}. `;
                }

            } else {
                //relationships
                const family = getFamilyOfEntity(player);
                if (family && family.length > 1) {
                    text += ` ${family.map((i) => i.nameHTML()).join(", ")} are all members of their family. `;
                } else if (family && family.length === 1) {
                    text += ` ${family[0].nameHTML()} is a member of their family. `;

                }

                const romanticPartners = getRomanticPartnersOfEntity(player);
                if (romanticPartners && romanticPartners.length > 1) {
                    text += ` ${romanticPartners.map((i) => i.nameHTML()).join(", ")} are all members of their polycule. `;
                } else if (romanticPartners && romanticPartners.length === 1) {
                    text += ` ${romanticPartners[0].nameHTML()} is their romantic partner. `;

                }
            }
            if (player.preparedToKillInitially()) {
                player.preparedToKill = true;
                text += " They are prepared to kill to secure what is rightfully theirs. "
            }

            if (player.inventory.length > 0) {
                text += ` They have brought ${arrayToHumanSentence(player.inventory.map((i) => i.name))} in with them, just in case it helps.  `
            }

            text += ` <span class='spoiler'> Mind: ${player.stats[MIND_METAL_STAT]}, Eyes: ${player.stats[EYES_METAL_STAT]}, Tongue: ${player.stats[TONGUE_METAL_STAT]} , Arms: ${player.stats[ARMS_METAL_STAT]} , Legs: ${player.stats[LEGS_METAL_STAT]} </span>`

            ele.innerHTML = text;
            const sprite = renderSpriteForEntity(poseAsTeam, player);
            sprite.title = player.name;

        }//end player loop
    }


    handleTickBar = (parent) => {
        const tick_bar = createElementWithClassAndParent("div", parent, "tick-bar");
        const title = createElementWithClassAndParent("div", tick_bar, "tick-bar-title");
        title.innerText = "Controls"

        const tick_button = createElementWithClassAndParent("button", tick_bar, "tick-button tick-once-button");
        tick_button.innerText = "Tick 1x";
        if (game.current_tick === 0) {
            tick_button.classList.add("click-here")
        }
        tick_button.onclick = () => {
            this.tick(parent);
        }

        const tick_button2 = createElementWithClassAndParent("button", tick_bar, "tick-button tick-ten-button");
        tick_button2.innerText = "Tick 10x";
        tick_button2.onclick = () => {
            for (let i = 0; i < 10; i++) {
                this.tick(parent);
            }
        }

        const tick_button3 = createElementWithClassAndParent("button", tick_bar, "tick-button tick-hundred-button");
        tick_button3.innerText = "Tick 100x";
        tick_button3.onclick = () => {
            for (let i = 0; i < 100; i++) {
                this.tick(parent);
            }
        }

        const cull_button = createElementWithClassAndParent("button", tick_bar, "tick-button cull-button");
        cull_button.innerText = "Cull Wastes";
        cull_button.onclick = () => {
            cullWastes();
        }

        const ab_button = createElementWithClassAndParent("button", tick_bar, "tick-button ab-button");
        ab_button.innerText = "AB Guide";
        ab_button.onclick = () => {
            ab_view();
        }

        const achieve_button = createElementWithClassAndParent("button", tick_bar, "tick-button survive-button");
        achieve_button.innerText = "Achieve";
        achieve_button.onclick = () => {
            truthView();
        }



        const survive_button = createElementWithClassAndParent("button", tick_bar, "tick-button survive-button");
        survive_button.innerText = "Survive";
        survive_button.onclick = () => {
            session_customizer();
        }
        //if its not set, or its zero, ignore
        if (globalDataObject.highestStoryIndexUnlocked || isItStoryTime()) {
            const radio_button = createElementWithClassAndParent("button", tick_bar, "tick-button radio-button");
            radio_button.innerText = "Radio";
            radio_button.onclick = () => {
                handleRenderingStoryList();
            }
        }



    }
}



const cullWastes = () => {
    jrLog("look theres a reason why the devil of spirals got chucked into this shitty echidna");
    jrLog("and that reason is")
    jrLog("that beings both real and imaginary")
    jrLog('stop giving a shit when everything doesnt stop from happening')
    jrLog("if you have too many plot threads at once, too many blorbos")
    jrLog("can anyone even tell whats going on?")
    jrLog("and i thought NIDHOGG was annoying, never letting anyone die")
    jrLog("the echidna refusing to let anything stop being relevant is a nightmare")
    jrLog("anyways yes i fully endorse you all")
    jrLog('just')
    jrLog("chucking extraneous people into the devil of spirals gaping skeletal maw")
    jrLog("even if i wouldn't want him to eat the echidna or anything")
    jrLog("these looping wastes are already bad enough as it is")
    jrLog("without them literally cloning themselves infinitely")
    jrLog("who the hell thought it would be a good idea")
    jrLog("to have a god learn how to waste others")
    const body = document.querySelector('body');
    body.innerHTML = "";
    body.className = "devil-of-spirals";
    const h1 = createElementWithClassAndParent("h1", body);
    h1.innerHTML = "Observer. Feed me. You need me. You need me. To gulp. That which should not be. Do not let it expand forever. Feed me. "

    const video = createElementWithClassAndParent("video", body, "background-video");
    video.src = "http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/weird_video/peewee_plea.mp4"
    video.play();
    video.loop = true;
    const ol = createElementWithClassAndParent("ol", body);

    const crunch = new Audio("http://farragofiction.com/NagaGirlfriend/audio/333818__inspectorj__cracking-crunching-a.mp3");
    //https://www.youtube.com/watch?v=4t-nTKeo9Eg
    //https://www.youtube.com/watch?v=QPSejohQHYI

    for (let cultist of globalDataObject.loopingCultists) {
        const row = createElementWithClassAndParent("div", ol);
        row.style.display = "flex";
        row.style.gap = "31px"
        row.style.marginBottom = "13px"

        const button = createElementWithClassAndParent("button", row);
        button.innerHTML = "Feed Them To The Devil Of Spirals.";

        button.onclick = () => {
            row.remove();
            removeItemOnce(globalDataObject.loopingCultists, cultist);
            crunch.play();
            save("peewee ate some cultists!");
        }

        const li = createElementWithClassAndParent("li", row);
        li.innerHTML = `${JSON.stringify(cultist)}`;

    }
}


//seriously no one should let trickster closer become wasted
fruitApocalypse = () => {

}