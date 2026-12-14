/*
TLDR: 
The Boss of the mafia is waking up. He only vaguely is awake. He knows that the Harvest Fruit is something he does NOT want on the streets. He knows his mafia opposes it.

The cops were always already in the mafia's pocket. Now they arrive, en masse. 

This scenario is filled with copies of the main scenario, but any time anyone does anything other than quietly shopping or hydrating they get arrested and leave the mall.  

The mall is fine with this because shoplifters and criminals leave the mall. It makes sense.
Trigger: 

Any cultist dying for any reason or having anything stolen.

*/

//do not forget to add to index.html manually, or add to the list of files index.js will inject
class CopScenario extends Scenario {
    name = "Cops Arrive"

    constructor() {
        const introText = `Outside the mall, in the open air parking lot, red and blue lights begin to flash. 
        <br><Br>Someone has let the Westerville Police Department know that a crime has been commited in the mall. 
        <br><Br>Gossamer threads lead from the throat of each cop that enters the malls, leading them back outside. Whoever is controlling their leashes has no intention to lose them to the Mall.
        <br><Br>The Mall itself settles firmly in its foundations. This is right and proper, it remembers, as if from a story it heard long ago.
        <br><Br>
        Police sometimes come and take those who break the Rules away.
        <Br><Br>
        This is nothing to fear.
        `;
        super(introText, [], {})

        this.generalEvents = this.createGeneralEvents();

        //const te = { 'buried': parkerEncounter }
        //const theme_events = {}
    };

    triggered = () => {

        //1076 can be used to report a prowler
        return game.rand.initial_seed % 1076 === 0 && game.rand.nextDouble() > 0.95 && (game.theme_keys.includes(STEALING) || game.theme_keys.includes(KILLING));
    }


    createGeneralEvents = () => {
        const ret = [];




        //is there at least one person ready to escape?
        const arrestCriminalCheck = (game, location) => {
            console.log("JR NOTE: make arrest check more complex than this")
            if (location.livingPlayers().length > 0) {
                return game.rand.nextDouble() > 0.01;
            }
        }

        //fun fact
        //im deeply unsettled by mannequins
        //have been since i was a kid
        const arrestCriminalResult = (game, location, parent, me) => {
            const cont = createElementWithClassAndParent("div", parent, "sub-story-beat");

            const h3 = createElementWithClassAndParent("h3", cont);
            h3.innerText = "Important Event: " + me.name;

            const ele = createElementWithClassAndParent("div", cont, "sub-story-beat");
            const target = game.rand.pickFrom(location.livingPlayers());
            removeItemOnce(location.players, target);
            removeItemOnce(game.players, target);
            ele.innerHTML = `Two uniformed officers slam ${target.nameHTML()} to the ground, quickly handcuffing them. It does not take them long at all to remove them from the Westerville Mall entirely. Don't they know its a crime to be in a mall after hours???`;
        }

        const arrestCriminal = makeEventSubType("Criminal Arrested", arrestCriminalCheck, arrestCriminalResult);


        ret.push(arrestCriminal)

        return ret;
    }
}
