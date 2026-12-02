import readline from "node:readline/promises";

import { stdin as input, stdout as output } from "node:process";

function palindromi(sana) {
    let onPalindromi = true;
    for(let i=0; i<sana.length/2;i++)
    {
        if(sana[i] !== sana[sana.length-1-i])
        {
            onPalindromi = false;
            break;
        }
    }

    return onPalindromi;
}

    const rl = readline.createInterface({ input, output });

    const word = await rl.question("Anna sana: ");

    var pldrm = palindromi(word);

    if(pldrm)
    {
        console.log("Sana on palindromi");
    }
    else
    {
        console.log("Sana ei ole palindromi");
    }

    rl.close();
