/*
My two and a half year old black cat with gold eyes died while I was making the boss scenario.

It was both sudden and not sudden at all.

She lost more and more weight, we tried to help, we thought we were, and then suddenly it got worse and they found a tumor.

She was very friendly, loved sitting on belly's and chests (but not laps) and always wanted to be around at least one person.

She didn't like Hallow and Eve much.

I miss her.

So.

Her birthday, 4/20 (yes and also weed day, her name means 'High' and also was a pun on "all hallow's eve")
will let all of us remember her

i miss her.



*/

//do not forget to add to index.html manually, or add to the list of files index.js will inject
class AlyaScenario extends Scenario {
    name = "Alya Arrives"

    constructor() {
        const introText = `<img src='http://farragofiction.com/CatalystsBathroomSim/audio_utils/weird_sounds/weird_video/WeirdGifs/alya_shrine.gif'><br><Br>There is a small black cat, resting comfortably very high up. She looks well fed and happy. Today, the mall is hers.
        `;
        super(introText, [], {})

        this.generalEvents = this.createGeneralEvents();

        //const te = { 'buried': parkerEncounter }
        //const theme_events = {}
    };

    triggered = () => {

        return game.rand.initial_seed === 420;
    }

    createGeneralEvents = () => {
        const ret = [];




        const alyaCheck = (game, location) => {
            if (location.livingPlayers().length > 0) {
                return game.rand.nextDouble() > 0.01;
            }
        }


        const alyaResult = (game, location, parent, me) => {
            const cont = createElementWithClassAndParent("div", parent, "sub-story-beat");

            const h3 = createElementWithClassAndParent("h3", cont);
            h3.innerText = "Important Event: " + me.name;

            const ele = createElementWithClassAndParent("div", cont, "sub-story-beat");
            const target = game.rand.pickFrom(location.livingPlayers());
            const target_highest_stat = target.highestStat();

            if (target_highest_stat.key === MIND_METAL_STAT) {
                ele.innerHTML = `${target.nameHTML()} finds a small black cat, intently focused on getting up as high as possible. They watch, memorized, as she figures out a complex pathway simply to get on top of a pile of moldy boxes stacked near a beam that fell through a ceiling panel and sit smuggly inside the drop ceiling.`;
            } else if (target_highest_stat.key === EYES_METAL_STAT) {
                ele.innerHTML = `${target.nameHTML()} suddenly feels like they are being watched. Out of the shadow wide golden eyes are staring at them, and they realize they are coming closer. A small black cat trots out of the void, making unbroken eye contact, clearly making a beeline towards ${target.nameHTML()}. It is time for pettings.`;
            } else if (target_highest_stat.key === TONGUE_METAL_STAT) {
                ele.innerHTML = `${target.nameHTML()} hears a faint rumble and then feels something brush against their leg. Before they can scream, they realize its a small black cat, purring and rubbing up against them. She is very charming.`;
            } else if (target_highest_stat.key === ARMS_METAL_STAT) {
                ele.innerHTML = `${target.nameHTML()} is suddenly bowled over by a small black cat, taking matters into her own hands. She sits, purring, on their chest. Apparently the snugglest are mandatory.`;
            } else if (target_highest_stat.key === LEGS_METAL_STAT) {
                ele.innerHTML = `${target.nameHTML()} is about to open a door to move through the mall when a small black cat darts through their legs. As they move, the cat apparently has decided to make a game of any room ${target.nameHTML()} enters first, sprinting at the last moment each time.`;
            } else {
                ele.innerHTML = `${target.nameHTML()} is approached by a small black cat, purring and demanding pettings. This is correct, the Westerville Mall decides. Shopping can wait.`;

            }

        }
        //she was named because it meant 'high', sounded like 'all' and was also a char in miraculous lady bug
        const alyaScene = makeEventSubType("Alya Encounter", alyaCheck, alyaResult);


        ret.push(alyaScene)

        return ret;
    }
}
