import readline from "node:readline/promises";

import { stdin as input, stdout as output } from "node:process";

function vertaile(num1, num2) {
    if (num1 > num2) {
        return "Ensimmäinen on isompi.";
    } else if (num2 > num1) {
        return "Toinen on isompi.";
    } else {
        return "Molemmat yhtä suuret.";
    }
}

    const rl = readline.createInterface({ input, output });

    const num1 = Number(await rl.question("Anna ensimmäinen luku: "));
    const num2 = Number(await rl.question("Anna toinen luku: "));

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
        console.log("Jompi kumpi tai kumpikaan ei ollut numero.");
    } else {
        console.log(vertaile(num1, num2));
    }

    rl.close();
