// // resize vh for mobile
// mobileResize();

// function mobileResize() {
//     let vh = window.innerHeight * 0.01;
//     document.documentElement.style.setProperty('--vh', `${vh}px`);
// }

// window.addEventListener('resize', () => {
//     mobileResize();
// });

// click to initiate sound

// let notes = Tone.Frequency("C3").harmonize([0, 4, 7, 12, 16, 19, 24]);
// let polySynth = new Tone.PolySynth(Tone.Synth).toDestination();

// document.body.addEventListener("click", () => {
//     Tone.start();
// });

// start counting

// let count = 0;

let proposals = [
    "Chance",
    "Certainty",
    "Futurity",
    "Speculations",
    "Stillness",
    "Uncertainty",
    "Subjectivity",
    "Power",
    "Lovers",
    "Friends",
    "Slowness",
    "Violence",
    "Lies",
    "Honesty",
    "Quickness",
    "Lightness",
    "Darkness",
    "Exactitude",
    "Visibility",
    "Multiplicity",
    "Singularity",
    "Remembering",
    "Mysticism",
    "Pauses",
    "Mystery",
    "Conspiracy",
    "Existence",
    "Sadness",
    "Happiness",
    "Life",
    "Death",
];

// function countTime() {
    let proposal = document.querySelector(".proposal");

    // const timer = setInterval(() => {
        let randomIndex = Math.floor(Math.random() * proposals.length);
        proposal.innerHTML = proposals[randomIndex];

        // if (Tone.context.state === "running") {
        //     let randomNote = notes[Math.floor(Math.random() * notes.length)];
        //     polySynth.triggerAttackRelease(randomNote, "1m");
        // }
        // console.log(count);
        // count++;

    //     if (count >= (proposals.length)) {
    //         count = 0;
    //     }
    // }, 1000);

// }

// countTime();